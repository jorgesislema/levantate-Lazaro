import { describe, expect, it } from "vitest";
import { artEnabled, frame, playSplash, STEPS } from "../src/splash.js";

describe("splash art", () => {
  const frames = STEPS.map((s) => frame(s));

  it("keeps every frame the same height so the cursor can redraw in place", () => {
    expect(new Set(frames.map((f) => f.length)).size).toBe(1);
  });

  it("is plain ASCII and fits a small terminal", () => {
    for (const f of frames) for (const l of f) {
      expect(l.length).toBeLessThanOrEqual(40);
      expect([...l].every((c) => c.charCodeAt(0) < 128)).toBe(true);
    }
    expect(frames[0]!.length).toBeLessThanOrEqual(22);
  });

  it("starts with a closed coffin and no ghost", () => {
    expect(frames[0]!.join("\n")).not.toContain("#");
    expect(frames[0]!.join("\n")).toContain("++");
  });

  it("opens the coffin, then the ghost rises until its face shows", () => {
    expect(frames[1]!.join("\n")).toContain(":::");
    const count = (f: string[]) => f.join("\n").split("#").length - 1;
    expect(count(frames[2]!)).toBeLessThan(count(frames[3]!));
    expect(count(frames[3]!)).toBeLessThan(count(frames[4]!));
    expect(frames[4]!.join("\n")).toContain("o");
    expect(frames[4]!.join("\n")).toContain("Levantate, Lazaro");
  });

  it("colors only when asked", () => {
    expect(frame(STEPS[4]!, false).join("")).not.toContain("\x1b");
    expect(frame(STEPS[4]!, true).join("")).toContain("\x1b[32m");
  });
});

describe("playSplash", () => {
  const tty = () => {
    const w: string[] = [];
    return { w, out: { isTTY: true, write: (s: string) => { w.push(s); return true; } } };
  };

  it("skips when output is not a terminal, in CI, or when turned off", async () => {
    const t = tty();
    expect(await playSplash({ isTTY: false, write: () => true }, { delayMs: 0, env: {} })).toBe(false);
    expect(await playSplash(t.out, { delayMs: 0, env: { CI: "1" } })).toBe(false);
    expect(await playSplash(t.out, { delayMs: 0, env: { LEVANTATE_NO_ART: "1" } })).toBe(false);
    expect(await playSplash(t.out, { delayMs: 0, env: { TERM: "dumb" } })).toBe(false);
    expect(t.w.length).toBe(0);
    expect(artEnabled({ isTTY: true }, {})).toBe(true);
  });

  it("in a short terminal it prints only the final picture, with no cursor moves", async () => {
    const w: string[] = [];
    const out = { isTTY: true, rows: 12, write: (s: string) => { w.push(s); return true; } };
    expect(await playSplash(out, { delayMs: 0, env: { NO_COLOR: "1" } })).toBe(true);
    const all = w.join("");
    expect(all).not.toMatch(/\x1b\[\d+A/);
    expect(all).toContain("Levantate, Lazaro");
    expect(all.split("Levantate, Lazaro").length - 1).toBe(1);
  });

  it("in a tall terminal it animates", async () => {
    const w: string[] = [];
    const out = { isTTY: true, rows: 40, write: (s: string) => { w.push(s); return true; } };
    await playSplash(out, { delayMs: 0, env: { NO_COLOR: "1" } });
    expect(w.join("")).toMatch(/\x1b\[\d+A/);
  });

  it("redraws in place and ends on the final frame", async () => {
    const t = tty();
    expect(await playSplash(t.out, { delayMs: 0, env: { NO_COLOR: "1" } })).toBe(true);
    const all = t.w.join("");
    const height = frame(STEPS[0]!).length;
    expect(all.split(`\x1b[${height}A`).length - 1).toBe(STEPS.length - 1);
    expect(all.endsWith("Levantate, Lazaro\n")).toBe(true);
    expect(all).not.toContain("\x1b[32m");
  });
});
