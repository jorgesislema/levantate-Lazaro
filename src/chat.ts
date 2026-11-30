import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, realpathSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { analyze } from "./analysis.js";
import { writeAtomic, type Casefile } from "./casefile.js";
import { tryGit } from "./git.js";
import { init } from "./init.js";
import { findKiroCli, launchKiro } from "./kiro-handoff.js";
import { buildBrief, writeSession, type HandoffKind } from "./session.js";
import { tr, type Key, type Lang } from "./i18n.js";
import { branches } from "./mcp-tools.js";
import { parseInterview, type Interview } from "./profiles.js";
import { renderReport } from "./report.js";
import { scan } from "./scan.js";
import { score } from "./score.js";
import { toScoreInput } from "./diagnosis.js";
import { shareable } from "./text.js";
import { playSplash } from "./splash.js";

export type { Lang } from "./i18n.js";

export interface Io {
  /** Show a prompt and return the typed line, or null when input has ended. */
  ask(prompt: string): Promise<string | null>;
  say(text: string): void;
}
export interface ChatOptions { lang?: Lang; cacheDir?: string; clock?: Date }
export interface ChatDeps {
  clone?: (url: string, dest: string) => void;
  home?: string;
  nodeMajor?: number;
  /** Opens the lazaro agent and returns Kiro's exit code. Tests replace it. */
  kiro?: { find: () => string | null; launch: (kiroPath: string, root: string, brief?: string) => number };
}

class Quit extends Error {}
const QUIT = new Set(["salir", "exit", "quit"]);
const SKIP = /^(saltar|skip)$/i;

export interface RepoUrl { url: string; owner: string; repo: string }

/** Accept only https links to three known hosts. Anything else is refused. */
export function parseRepoUrl(input: string): RepoUrl | null {
  const m = /^(?:https:\/\/)?(?:www\.)?(github\.com|gitlab\.com|bitbucket\.org)\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?(?:[/?#].*)?$/i.exec(input.trim());
  if (!m) return null;
  const [, host, owner, repo] = m as unknown as [string, string, string, string];
  if (/^\.+$/.test(owner) || /^\.+$/.test(repo)) return null;
  return { url: `https://${host.toLowerCase()}/${owner}/${repo}`, owner, repo };
}

const looksLikeUrl = (s: string) =>
  /^[a-z][a-z0-9+.-]*:\/\//i.test(s) || /^git@/i.test(s) || /^(www\.)?(github|gitlab|bitbucket)\.(com|org)\b/i.test(s);

function cleanPath(raw: string, home: string): string {
  let s = raw.trim().replace(/^["']|["']$/g, "");
  if (s === "~" || s.startsWith("~/") || s.startsWith("~\\")) s = join(home, s.slice(1));
  return resolve(s);
}

const norm = (p: string) => (process.platform === "win32" ? resolve(p).toLowerCase() : resolve(p));
const samePath = (a: string, b: string) => norm(a) === norm(b);

function defaultClone(url: string, dest: string): void {
  mkdirSync(dirname(dest), { recursive: true });
  execFileSync(
    "git",
    ["-c", "protocol.allow=never", "-c", "protocol.https.allow=always", "-c", "core.symlinks=false", "clone", "--quiet", "--", url, dest],
    { stdio: "pipe", timeout: 300_000, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } },
  );
}

const errText = (e: unknown) => shareable(String((e as Error).message ?? e).split("\n")[0] ?? "", 200);

type Action = "again" | "stay";

export async function runChat(io: Io, opts: ChatOptions = {}, deps: ChatDeps = {}): Promise<void> {
  const clock = opts.clock ?? new Date();
  const home = deps.home ?? homedir();
  const nodeMajor = deps.nodeMajor ?? Number(process.versions.node.split(".")[0]);
  const cache = opts.cacheDir ?? join(home, ".levantate", "repos");
  const clone = deps.clone ?? defaultClone;
  const kiro = deps.kiro ?? { find: () => findKiroCli(), launch: launchKiro };
  let lang: Lang = opts.lang ?? "es";

  const say = (k: Key, v?: Record<string, string | number>) => io.say(tr(lang, k, v));
  const prompt = async (): Promise<string> => {
    const a = await io.ask(">");
    if (a === null) throw new Quit();
    const s = a.trim();
    if (QUIT.has(s.toLowerCase())) throw new Quit();
    return s;
  };
  /** Ask a yes/no question. Anything unclear twice counts as the default. */
  const yn = async (k: Key, v: Record<string, string | number>, def: boolean): Promise<boolean> => {
    say(k, v);
    for (let i = 0; i < 2; i++) {
      const a = (await prompt()).toLowerCase();
      if (a === "") return def;
      if (/^(s|si|sí|y|yes)$/.test(a)) return true;
      if (/^(n|no)$/.test(a)) return false;
      say("invalid");
    }
    return def;
  };
  const choice = async (valid: string[]): Promise<string> => {
    for (;;) {
      const a = await prompt();
      if (valid.includes(a)) return a;
      say("invalid");
    }
  };

  async function fromUrl(r: RepoUrl): Promise<string | null> {
    const dest = join(cache, `${r.owner}__${r.repo}`);
    if (existsSync(dest)) {
      const top = tryGit(dest, ["rev-parse", "--show-toplevel"]);
      const origin = tryGit(dest, ["remote", "get-url", "origin"])?.trim().toLowerCase().replace(/\.git$/, "");
      if (top && samePath(realpathSync(top.trim()), realpathSync(dest)) && origin === r.url.toLowerCase()) {
        say("reuse");
        return realpathSync(dest);
      }
      say("destBusy", { dest });
      return null;
    }
    if (!(await yn("cloneAsk", { dest }, false))) return null;
    say("cloning");
    try {
      clone(r.url, dest);
    } catch (e) {
      say("cloneFail", { err: errText(e) });
      return null;
    }
    return realpathSync(dest);
  }

  async function fromPath(raw: string): Promise<string | null> {
    let p = cleanPath(raw, home);
    if (!existsSync(p)) { say("notFound", { p }); return null; }
    if (statSync(p).isFile()) { p = dirname(p); say("fileGiven", { dir: p }); }
    const top = tryGit(p, ["rev-parse", "--show-toplevel"]);
    if (top === null) { say("notGit"); return null; }
    const root = realpathSync(top.trim());
    if (samePath(root, home)) {
      // Git found the home folder as the root: either the user gave the home folder itself,
      // or the project has no Git of its own and sits inside a repo that covers the whole home.
      say(samePath(realpathSync(p), home) ? "isHome" : "noOwnGit");
      return null;
    }
    if (!samePath(root, realpathSync(p)) && !(await yn("useRoot", { root }, true))) return null;
    return root;
  }

  async function askRepo(): Promise<string> {
    for (;;) {
      say("askWhere");
      const raw = await prompt();
      if (!raw) continue;
      const u = parseRepoUrl(raw);
      let root: string | null;
      if (u) root = await fromUrl(u);
      else if (looksLikeUrl(raw)) { say("badUrl"); root = null; }
      else root = await fromPath(raw);
      if (root) return root;
    }
  }

  async function session(root: string): Promise<Action> {
    const notes = join(root, ".lazarus");
    say("modeAsk");
    const how = (await choice(["", "1", "2"])) === "2" ? "deep" : "basic";
    // The deep path goes straight to Kiro, so it does not stop to ask about notes first.
    let canWrite = how === "deep" ? false : await yn("writeAsk", { dir: notes }, false);
    if (!canWrite && how === "basic") say("noWrite");
    const ensureWrite = async () => {
      if (!canWrite) {
        canWrite = await yn("writeAskAgain", { dir: notes }, false);
        if (!canWrite) say("noWrite");
      }
      return canWrite;
    };

    say("scanning");
    let cf: Casefile;
    try {
      cf = scan({ dir: root, clock });
    } catch (e) {
      say("scanFail", { err: errText(e) });
      return "again";
    }
    if (canWrite) writeAtomic(join(notes, "casefile.json"), JSON.stringify(cf, null, 2) + "\n");

    const showHeader = () => {
      say("s_header");
      if (cf.activity.lastCommit && cf.activity.daysInactive !== null)
        say("s_last", { date: cf.activity.lastCommit.slice(0, 10), days: cf.activity.daysInactive });
      else say("s_nohist");
      say("s_files", { n: cf.coverage.scannedFiles, total: cf.coverage.trackedPaths, commits: cf.coverage.commits });
      if (cf.promises.length) say("s_promises", { n: cf.promises.length });
    };
    if (how === "basic") showHeader();

    let interview: Interview | null = null;

    const remember = async () => {
      say("remIntro");
      const keys = ["q1", "q2", "q3", "q4", "q5"] as const;
      const answers: string[] = [];
      for (const k of keys) {
        say(k);
        let a = await prompt();
        if (SKIP.test(a)) a = "";
        if (k === "q5") a = ({ "1": "checklist", "2": "guided practice", "3": "approved repair" } as Record<string, string>)[a] ?? a;
        answers.push(a);
      }
      interview = parseInterview({ answers, skip: answers.every((x) => x === "") });
      if (interview.skipped) { say("remSkipped"); return; }
      say("remThanks", { mode: tr(lang, `mode_${interview.mode}` as Key) });
      if (await ensureWrite())
        writeAtomic(
          join(notes, "interview.json"),
          JSON.stringify({ schemaVersion: 1, kind: "owner recollection, not a verified fact", recordedAt: clock.toISOString(), ...interview }, null, 2) + "\n",
        );
    };

    const deep = () => {
      say("deepIntro");
      if (interview?.answers[0]) say("youSaid", { purpose: shareable(interview.answers[0], 120) });
      const found = analyze(cf, branches(root), nodeMajor);
      if (!found.length) say("nothing");
      for (const f of found.slice(0, 8)) say(`f_${f.id}` as Key, f.vars);
      say("health", { base: score(toScoreInput(cf)).base });
      say("caveat");
    };

    const report = async () => {
      if (!(await ensureWrite())) return;
      writeAtomic(join(notes, "casefile.json"), JSON.stringify(cf, null, 2) + "\n");
      const path = join(notes, "report.html");
      writeAtomic(path, renderReport({ label: basename(root), casefile: cf }));
      say("reportSaved", { path });
    };

    const kit = async (quiet = false) => {
      if (!(await yn("initAsk", { root }, false))) return;
      const r = init(root);
      say("initDone", { made: r.created.length, skipped: r.skipped.length });
      if (!quiet) say("initNext", { root });
    };

    /** Open the lazaro agent here, with what is already known so it asks nothing twice. Returns true if Kiro ran. */
    const handoff = async (kind: HandoffKind): Promise<boolean> => {
      const kiroPath = kiro.find();
      if (!kiroPath) { say("handoffNoCli"); return false; }
      const agent = join(root, ".kiro", "agents", "lazaro.json");
      if (!existsSync(agent)) await kit(true);
      if (!existsSync(agent)) return false;
      if (!(await yn("handoffAsk", { root }, false))) return false;
      const lines: string[] = [];
      let base: number | undefined;
      if (kind === "continue") {
        for (const f of analyze(cf, branches(root), nodeMajor).slice(0, 8)) lines.push(tr(lang, `f_${f.id}` as Key, f.vars));
        base = score(toScoreInput(cf)).base;
      }
      if (canWrite && kind === "continue") writeSession(notes, { lang, recordedAt: clock.toISOString(), interview, clues: lines });
      const brief = buildBrief({
        lang, root, kind,
        scan: { lastCommit: cf.activity.lastCommit, daysInactive: cf.activity.daysInactive, scanned: cf.coverage.scannedFiles, total: cf.coverage.trackedPaths, commits: cf.coverage.commits },
        clues: lines, health: base, interview,
      });
      try {
        say("handoffBack", { code: kiro.launch(kiroPath, root, brief) });
        return true;
      } catch (e) {
        say("handoffFail", { err: errText(e) });
        return false;
      }
    };

    // Deep path: Kiro starts first and does the interview. If it cannot start, fall back to the basic path.
    let launched = false;
    if (how === "deep") {
      launched = await handoff("deep");
      if (!launched) showHeader();
    }
    if (!launched) {
      say("askRemember");
      const first = await choice(["1", "2", "3"]);
      if (first === "1") await remember();
      else if (first === "2") deep();
    }

    for (;;) {
      say("menu");
      const c = await choice(["1", "2", "3", "4", "5", "6", "7"]);
      if (c === "1") deep();
      else if (c === "2") await remember();
      else if (c === "3") await report();
      else if (c === "4") await kit();
      else if (c === "5") return "again";
      else if (c === "7") await handoff("continue");
      else throw new Quit();
    }
  }

  try {
    if (!opts.lang) {
      io.say(tr("es", "langAsk"));
      const a = (await prompt()).toLowerCase();
      lang = a === "2" || a.startsWith("en") ? "en" : "es";
    }
    say("hello");
    for (;;) await session(await askRepo());
  } catch (e) {
    if (!(e instanceof Quit)) throw e;
  }
  io.say(tr(lang, "bye"));
}

/** Real terminal input. Lines are queued so piped input and Enter-only answers both work. */
export function stdioIo(): Io & { close(): void } {
  const rl = createInterface({ input: process.stdin });
  const queue: string[] = [];
  let waiter: ((s: string | null) => void) | null = null;
  let closed = false;
  rl.on("line", (l) => {
    if (waiter) { const w = waiter; waiter = null; w(l); } else queue.push(l);
  });
  rl.on("close", () => {
    closed = true;
    if (waiter) { const w = waiter; waiter = null; w(null); }
  });
  return {
    say: (s) => process.stdout.write(s + "\n"),
    ask: (q) =>
      new Promise((res) => {
        process.stdout.write(q + " ");
        if (queue.length) return res(queue.shift()!);
        if (closed) return res(null);
        waiter = res;
      }),
    close: () => rl.close(),
  };
}

export async function startChat(opts: { lang?: string; cache?: string; art?: boolean } = {}): Promise<void> {
  const lang = opts.lang === "es" || opts.lang === "en" ? opts.lang : undefined;
  if (opts.art !== false) await playSplash();
  const io = stdioIo();
  try {
    await runChat(io, { lang, cacheDir: opts.cache });
  } finally {
    io.close();
  }
}
