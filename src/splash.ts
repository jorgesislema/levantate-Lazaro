/**
 * Opening animation: a coffin opens and a ghost rises out of it.
 * The art is original and plain ASCII, so it works in any terminal and uses no dependency.
 */

const GHOST = [
  "    .=====.    ",
  "  .=#######=.  ",
  " =###########= ",
  "=#############=",
  "=###  ###  ###=",
  "=###  ###  ###=",
  "=#############=",
  "=######o######=",
  "=#############=",
  "=#############=",
  "=#/\\##/\\##/\\##=",
];

const COFFIN_CLOSED = [
  "        .------.",
  "       /        \\",
  "      /    ++    \\",
  "     |   ++++++   |",
  "     |     ++     |",
  "      \\    ++    /",
  "       \\        /",
  "        '------'",
];

const COFFIN_OPEN = [
  "        .------.",
  "       /::::::::\\",
  "      /::::::::::\\",
  "     |::::::::::::|",
  "     |::::::::::::|",
  "      \\::::::::::/",
  "       \\::::::::/",
  "        '------'",
];

const GHOST_PAD = 4;
const TITLE = "      Levantate, Lazaro";

/** How the ghost looks in each step: rows of the ghost above the rim, and whether the coffin is open. */
export const STEPS: { rows: number; open: boolean; title: boolean }[] = [
  { rows: 0, open: false, title: false },
  { rows: 0, open: true, title: false },
  { rows: 3, open: true, title: false },
  { rows: 6, open: true, title: false },
  { rows: GHOST.length, open: true, title: true },
];

const GREEN = "\x1b[32m";
const GRAY = "\x1b[90m";
const RESET = "\x1b[0m";

/** One frame as a list of lines. Every frame has the same height. */
export function frame(step: { rows: number; open: boolean; title: boolean }, color = false): string[] {
  const paint = (s: string, c: string) => (color && s.trim() ? c + s + RESET : s);
  const zone: string[] = Array.from({ length: GHOST.length }, () => "");
  const k = Math.min(step.rows, GHOST.length);
  for (let i = 0; i < k; i++) zone[GHOST.length - k + i] = " ".repeat(GHOST_PAD) + GHOST[i]!;
  const coffin = step.open ? COFFIN_OPEN : COFFIN_CLOSED;
  return [
    ...zone.map((l) => paint(l, GREEN)),
    ...coffin.map((l) => paint(l, GRAY)),
    step.title ? paint(TITLE, GREEN) : "",
  ];
}

export function artEnabled(
  out: { isTTY?: boolean },
  env: Record<string, string | undefined> = process.env,
): boolean {
  return Boolean(out.isTTY) && env.TERM !== "dumb" && !env.CI && !env.LEVANTATE_NO_ART;
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Play the animation in place by moving the cursor up. Returns false when it was skipped. */
export async function playSplash(
  out: { isTTY?: boolean; write(s: string): unknown } = process.stdout,
  opts: { delayMs?: number; env?: Record<string, string | undefined> } = {},
): Promise<boolean> {
  const env = opts.env ?? process.env;
  if (!artEnabled(out, env)) return false;
  const color = !env.NO_COLOR;
  const delay = opts.delayMs ?? 320;
  // The cursor cannot move above the visible window. In a short terminal, redrawing in place
  // would stack the frames, so show only the final picture instead.
  const rows = (out as { rows?: number }).rows;
  const height = frame(STEPS[0]!).length;
  if (rows !== undefined && rows < height + 4) {
    out.write(frame(STEPS[STEPS.length - 1]!, color).map((l) => l + "\n").join(""));
    return true;
  }
  for (let i = 0; i < STEPS.length; i++) {
    const lines = frame(STEPS[i]!, color);
    if (i > 0) out.write(`\x1b[${lines.length}A`);
    out.write(lines.map((l) => `\x1b[2K${l}\n`).join(""));
    await sleep(delay);
  }
  return true;
}
