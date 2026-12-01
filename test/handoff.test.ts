import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { runChat, type ChatDeps } from "../src/chat.js";
import { findKiroCli } from "../src/kiro-handoff.js";

const CLOCK = new Date("2026-11-20T00:00:00Z");
const MAKE = join(process.cwd(), "scripts", "make-fixtures.mjs");
const tmp = () => mkdtempSync(join(tmpdir(), "lz-h-"));

function fixture(): string {
  const into = join(tmp(), "gastos-app");
  execFileSync(process.execPath, [MAKE, into], { stdio: "pipe" });
  return into;
}

async function chat(answers: string[], deps: ChatDeps): Promise<string> {
  const out: string[] = [];
  let i = 0;
  await runChat(
    { say: (s) => out.push(s), ask: async () => (i < answers.length ? answers[i++]! : null) },
    { lang: "es", clock: CLOCK, cacheDir: tmp() },
    { nodeMajor: 24, home: tmp(), ...deps },
  );
  return out.join("\n");
}

describe("finding kiro-cli", () => {
  it("finds it in the Windows install folder even when PATH is stale", () => {
    const want = join("C:\\L", "Kiro-Cli", "kiro-cli.exe");
    expect(findKiroCli({ PATH: "" , LOCALAPPDATA: "C:\\L" }, "win32", (p) => p === want)).toBe(want);
  });
  it("returns null when it is nowhere", () => {
    expect(findKiroCli({ PATH: "", LOCALAPPDATA: "C:\\L" }, "win32", () => false)).toBeNull();
  });
});

describe("option 7: continue with Lázaro here", () => {
  it("asks permission, then opens the agent inside the project", async () => {
    const dir = fixture();
    const calls: string[] = [];
    const out = await chat([dir, "1", "s", "3", "7", "s", "s", "6"], {
      kiro: { find: () => "kiro-cli", launch: (p, root) => { calls.push(root); return 0; } },
    });
    expect(out).toContain("gasta créditos");
    expect(calls).toEqual([dir]);
    expect(existsSync(join(dir, ".kiro", "agents", "lazaro.json"))).toBe(true);
    expect(out).toContain("Volviste de Kiro (código 0)");
  }, 60000);

  it("does not open Kiro when the owner says no", async () => {
    const dir = fixture();
    const calls: string[] = [];
    await chat([dir, "1", "s", "3", "7", "s", "n", "6"], {
      kiro: { find: () => "kiro-cli", launch: (p, root) => { calls.push(root); return 0; } },
    });
    expect(calls).toEqual([]);
  }, 60000);

  it("explains how to install kiro-cli when it is missing", async () => {
    const dir = fixture();
    const out = await chat([dir, "1", "s", "3", "7", "6"], { kiro: { find: () => null, launch: () => 0 } });
    expect(out).toContain("No encuentro 'kiro-cli'");
  }, 60000);
});

describe("kit rules for the conversation", () => {
  const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
  it("asks one question per turn and keeps the owner in charge of the prompt list", () => {
    const voice = read("kit", ".kiro", "steering", "lazaro-voice.md");
    expect(voice).toContain("ONE question per turn");
    expect(voice).not.toContain("Ask all questions in one turn");
    expect(voice).toContain("Never mark a prompt approved yourself");
  });
  it("lets arquitecto write only specs and the prompt list", () => {
    const a = JSON.parse(read("kit", ".kiro", "agents", "arquitecto.json")) as { prompt: string; toolsSettings: { fs_write: { allowedPaths: string[] } } };
    expect(a.toolsSettings.fs_write.allowedPaths).toEqual([".kiro/specs/**", ".lazarus/prompts.md"]);
    expect(a.prompt).toContain("only the owner approves");
  });
});

describe("hybrid flow: basic here, deep with Kiro", () => {
  const spy = () => {
    const briefs: string[] = [];
    return { briefs, kiro: { find: () => "kiro-cli", launch: (_p: string, _r: string, brief?: string) => { briefs.push(brief ?? ""); return 0; } } };
  };

  it("goes straight to Kiro on the deep choice, with no local questions first", async () => {
    const dir = fixture();
    const s = spy();
    const out = await chat([dir, "2", "s", "s", "6"], { kiro: s.kiro });
    expect(s.briefs).toHaveLength(1);
    expect(s.briefs[0]).toContain("deep analysis");
    expect(s.briefs[0]).toContain("Reply in Spanish");
    expect(s.briefs[0]).toContain("has not answered the interview yet");
    expect(s.briefs[0]).toContain("ONE question per turn");
    expect(s.briefs[0]).toContain(".lazarus/prompts.md");
    expect(s.briefs[0]).toContain("Shall I start working on your project?");
    expect(s.briefs[0]).toContain("scan again");
    expect(s.briefs[0]).toContain("Almost alive");
    expect(s.briefs[0]).not.toContain("uses another AI");
    expect(out).not.toContain("Esto vi");
    expect(out).not.toContain("Te hago 5 preguntas");
  }, 60000);

  it("passes the owner's answers, marked as memory, when moving to Kiro later", async () => {
    const dir = fixture();
    const s = spy();
    await chat([dir, "1", "s", "1", "Registro de gastos", "Guarda montos", "Node 12 quedo viejo", "Que el total salga bien", "3", "7", "s", "s", "6"], { kiro: s.kiro });
    expect(s.briefs[0]).toContain("Registro de gastos");
    expect(s.briefs[0]).toContain("not verified fact");
    expect(s.briefs[0]).toContain("do not repeat any question");
    expect(s.briefs[0]).not.toContain("has not answered");
    expect(existsSync(join(dir, ".lazarus", "session.json"))).toBe(true);
  }, 60000);

  it("falls back to the basic analysis when Kiro cannot start", async () => {
    const dir = fixture();
    const out = await chat([dir, "2", "3", "6"], { kiro: { find: () => null, launch: () => 0 } });
    expect(out).toContain("No encuentro 'kiro-cli'");
    expect(out).toContain("Esto vi");
  }, 60000);

  it("treats Enter as the free basic analysis", async () => {
    const dir = fixture();
    const s = spy();
    const out = await chat([dir, "", "n", "3", "6"], { kiro: s.kiro });
    expect(s.briefs).toHaveLength(0);
    expect(out).toContain("Esto vi");
  }, 60000);
});
