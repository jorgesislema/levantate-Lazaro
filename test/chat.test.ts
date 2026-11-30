import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { parseRepoUrl, runChat, type ChatDeps, type ChatOptions } from "../src/chat.js";
import { declaredNodeMajor } from "../src/analysis.js";

const CLOCK = new Date("2026-11-20T00:00:00Z");
const MAKE = join(process.cwd(), "scripts", "make-fixtures.mjs");
const tmp = () => mkdtempSync(join(tmpdir(), "lz-c-"));

function fixture(into = join(tmp(), "gastos-app")): string {
  execFileSync(process.execPath, [MAKE, into], { stdio: "pipe" });
  return into;
}

/** Scripted terminal. Answers are used in order; running out is the same as closing the terminal. */
async function chat(answers: (string | null)[], opts: ChatOptions = {}, deps: ChatDeps = {}): Promise<string> {
  const out: string[] = [];
  let i = 0;
  await runChat(
    { say: (s) => out.push(s), ask: async (q) => { out.push("? " + q); return i < answers.length ? answers[i++]! : null; } },
    { lang: "es", clock: CLOCK, cacheDir: tmp(), ...opts },
    { nodeMajor: 24, home: tmp(), ...deps },
  );
  return out.join("\n");
}

describe("repo links", () => {
  it("accepts https links to the three known hosts and normalizes them", () => {
    expect(parseRepoUrl("https://github.com/acme/app")?.url).toBe("https://github.com/acme/app");
    expect(parseRepoUrl("github.com/acme/app.git")?.url).toBe("https://github.com/acme/app");
    expect(parseRepoUrl("https://github.com/acme/app/tree/main")?.repo).toBe("app");
    expect(parseRepoUrl("https://GitLab.com/acme/app/")?.url).toBe("https://gitlab.com/acme/app");
  });

  it("refuses other hosts, plain http, ssh, credentials and odd names", () => {
    for (const bad of [
      "https://evil.example/a/b", "http://github.com/a/b", "git@github.com:a/b.git", "ssh://github.com/a/b",
      "file:///etc/passwd", "https://user:pw@github.com/a/b", "https://github.com/a", "https://github.com/../b", "C:\\proyectos\\app",
    ]) expect(parseRepoUrl(bad), bad).toBeNull();
  });
});

describe("declared Node range", () => {
  it("reads closed ranges and ignores open ones", () => {
    expect(declaredNodeMajor("node 12.x")).toBe(12);
    expect(declaredNodeMajor("node ^14 || ^16")).toBe(16);
    expect(declaredNodeMajor("node >=12")).toBeNull();
    expect(declaredNodeMajor(null)).toBeNull();
  });
});

describe("conversation", () => {
  it("asks for the project, runs a deeper analysis, then writes the report", async () => {
    const dir = fixture();
    const out = await chat([dir, "1", "s", "2", "3", "6"]);
    expect(out).toContain("¿Dónde está el proyecto?");
    expect(out).toContain("hace 982 días");
    expect(out).toContain("Node 12 y aquí tienes Node 24");
    expect(out).toContain("feature/pdf-export");
    expect(out).toContain("src/legacy-entry.js:8");
    expect(out).toContain(".env.example:1");
    expect(out).toContain("pistas, no veredictos");
    expect(out).toContain("Informe listo");
    expect(readFileSync(join(dir, ".lazarus", "report.html"), "utf8")).toContain("gastos-app");
    expect(existsSync(join(dir, ".lazarus", "casefile.json"))).toBe(true);
    expect(out).toContain("Hasta luego");
  }, 60000);

  it("records what the owner remembers as memory, with the mode they chose", async () => {
    const dir = fixture();
    const out = await chat([
      dir, "1", "s", "1", "Registro de gastos", "Guarda montos en centavos", "Node 12 quedó viejo", "Que el total salga bien", "3", "6",
    ]);
    const saved = JSON.parse(readFileSync(join(dir, ".lazarus", "interview.json"), "utf8"));
    expect(saved.mode).toBe("resurrection");
    expect(saved.answers[2]).toContain("Node 12");
    expect(saved.kind).toContain("not a verified fact");
    expect(out).toContain("no como un hecho");
  }, 60000);

  it("lets the owner skip every question", async () => {
    const dir = fixture();
    const out = await chat([dir, "1", "s", "1", "saltar", "saltar", "saltar", "saltar", "saltar", "6"]);
    expect(out).toContain("Sin problema");
    expect(existsSync(join(dir, ".lazarus", "interview.json"))).toBe(false);
  }, 60000);

  it("saves nothing when the owner says no, and asks again before any later write", async () => {
    const dir = fixture();
    const out = await chat([dir, "1", "n", "3", "3", "n", "6"]);
    expect(existsSync(join(dir, ".lazarus"))).toBe(false);
    expect(out.match(/no guardo nada/g)?.length).toBe(2);
    expect(out).toContain("Para esto necesito guardar");
  }, 60000);

  it("offers the repo root when the folder is inside a project", async () => {
    const dir = fixture();
    const out = await chat([join(dir, "src"), "s", "1", "n", "3", "6"]);
    expect(out).toContain("dentro del proyecto");
    expect(out).toContain("hace 982 días");
  }, 60000);

  it("uses the folder of a file", async () => {
    const dir = fixture();
    const out = await chat([join(dir, "README.md"), "1", "n", "3", "6"]);
    expect(out).toContain("Me diste un archivo");
    expect(out).toContain("hace 982 días");
  }, 60000);

  it("installs the Kiro kit only after permission", async () => {
    const dir = fixture();
    const out = await chat([dir, "1", "n", "3", "4", "s", "6"]);
    expect(existsSync(join(dir, ".kiro", "agents", "lazaro.json"))).toBe(true);
    expect(out).toContain("habla con el agente 'lazaro'");
    const dir2 = fixture();
    await chat([dir2, "1", "n", "3", "4", "n", "6"]);
    expect(existsSync(join(dir2, ".kiro"))).toBe(false);
  }, 90000);

  it("can move on to another project", async () => {
    const a = fixture(), b = fixture();
    const out = await chat([a, "1", "n", "3", "5", b, "1", "n", "3", "6"]);
    expect(out.match(/Esto vi:/g)?.length).toBe(2);
  }, 90000);

  it("refuses the home folder and folders without Git", async () => {
    const dir = fixture();
    const home = await chat([dir, "salir"], {}, { home: dir });
    expect(home).toContain("carpeta personal");

    // A folder without Git of its own, inside a home folder that is itself a repo.
    const inside = await chat([join(dir, "src"), "salir"], {}, { home: dir });
    expect(inside).toContain("no tiene su propio historial de Git");
    expect(inside).not.toContain("Esa es tu carpeta personal");

    const empty = join(tmp(), "vacia");
    mkdirSync(empty);
    const saved = process.env.GIT_CEILING_DIRECTORIES;
    process.env.GIT_CEILING_DIRECTORIES = dirname(empty);
    try {
      expect(await chat([empty, "salir"])).toContain("no tiene historial de Git");
    } finally {
      if (saved === undefined) delete process.env.GIT_CEILING_DIRECTORIES;
      else process.env.GIT_CEILING_DIRECTORIES = saved;
    }
    expect(await chat(["Z:\\no\\existe\\nunca", "salir"])).toContain("No encuentro esto");
  }, 60000);

  it("rejects links it cannot trust", async () => {
    const out = await chat(["http://evil.example/a/b", "git@github.com:a/b.git", "salir"]);
    expect(out.match(/Ese enlace no me sirve/g)?.length).toBe(2);
  });

  it("downloads only after permission, keeps one copy, and reuses it next time", async () => {
    const cache = tmp();
    const calls: string[] = [];
    const clone = (url: string, dest: string) => {
      calls.push(url);
      fixture(dest);
      execFileSync("git", ["remote", "add", "origin", url], { cwd: dest });
    };
    const no = await chat(["https://github.com/acme/gastos-app", "n", "salir"], { cacheDir: cache }, { clone });
    expect(no).toContain("¿Lo descargo?");
    expect(calls.length).toBe(0);

    const yes = await chat(["https://github.com/acme/gastos-app", "s", "1", "n", "3", "6"], { cacheDir: cache }, { clone });
    expect(calls).toEqual(["https://github.com/acme/gastos-app"]);
    expect(yes).toContain("hace 982 días");

    const again = await chat(["github.com/acme/gastos-app", "1", "n", "3", "6"], { cacheDir: cache }, { clone });
    expect(again).toContain("Ya lo había descargado");
    expect(calls.length).toBe(1);
  }, 90000);

  it("reports a failed download without crashing", async () => {
    const clone = () => { throw new Error("fatal: repository not found"); };
    const out = await chat(["https://github.com/acme/nada", "s", "salir"], {}, { clone });
    expect(out).toContain("No pude descargarlo: fatal: repository not found");
  });

  it("ends quietly when the terminal closes", async () => {
    expect(await chat([])).toContain("Hasta luego");
  });

  it("asks for the language when none is given, and speaks English", async () => {
    const out = await chat(["2", "exit"], { lang: undefined });
    expect(out).toContain("Idioma / Language");
    expect(out).toContain("Hi, I'm Lázaro");
    expect(out).toContain("See you");
  });
});
