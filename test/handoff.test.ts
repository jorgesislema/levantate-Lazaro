import { describe, expect, it } from "vitest";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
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
    const out = await chat([dir, "s", "3", "7", "s", "s", "6"], {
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
    await chat([dir, "s", "3", "7", "s", "n", "6"], {
      kiro: { find: () => "kiro-cli", launch: (p, root) => { calls.push(root); return 0; } },
    });
    expect(calls).toEqual([]);
  }, 60000);

  it("explains how to install kiro-cli when it is missing", async () => {
    const dir = fixture();
    const out = await chat([dir, "s", "3", "7", "6"], { kiro: { find: () => null, launch: () => 0 } });
    expect(out).toContain("No encuentro 'kiro-cli'");
  }, 60000);
});
