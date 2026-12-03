import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { delimiter, join } from "node:path";

export interface FindEnv { PATH?: string; Path?: string; LOCALAPPDATA?: string; HOME?: string }

/** Where kiro-cli may live. The Windows installer puts it under LOCALAPPDATA even when it says Program Files. */
export function findKiroCli(
  env: FindEnv = process.env,
  platform: string = process.platform,
  exists: (p: string) => boolean = existsSync,
): string | null {
  const names = platform === "win32" ? ["kiro-cli.exe"] : ["kiro-cli"];
  const dirs = (env.PATH ?? env.Path ?? "").split(delimiter).filter(Boolean);
  if (platform === "win32" && env.LOCALAPPDATA) dirs.push(join(env.LOCALAPPDATA, "Kiro-Cli"));
  if (platform !== "win32" && env.HOME) dirs.push(join(env.HOME, ".local", "bin"));
  for (const d of dirs) for (const n of names) {
    const p = join(d, n);
    if (exists(p)) return p;
  }
  return null;
}

/** Open the lazaro agent in this same terminal, inside the project folder. Returns the exit code. */
export function launchKiro(kiroPath: string, root: string, brief?: string): number {
  const args = ["chat", "--agent", "lazaro", ...(brief ? [brief] : [])];
  const r = spawnSync(kiroPath, args, { cwd: root, stdio: "inherit" });
  if (r.error) throw r.error;
  return r.status ?? 1;
}
