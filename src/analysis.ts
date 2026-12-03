import type { Casefile } from "./casefile.js";
import type { BranchRow } from "./mcp-tools.js";

export type FindingId =
  | "runtime" | "inactive" | "branches" | "todos" | "secret" | "unpinned"
  | "nolock" | "notests" | "noci" | "readme" | "license" | "promises";

export interface Finding { id: FindingId; vars: Record<string, string | number> }

/** Highest Node major the project asks for, or null when the range is open-ended (">=12"). */
export function declaredNodeMajor(runtime: string | null): number | null {
  if (!runtime) return null;
  const spec = runtime.replace(/^node\s+/i, "").trim();
  const majors: number[] = [];
  for (const alt of spec.split("||")) {
    const a = alt.trim();
    if (a.startsWith(">")) return null;
    const m = /(\d+)/.exec(a);
    if (m) majors.push(Number(m[1]));
  }
  return majors.length ? Math.max(...majors) : null;
}

function where(cf: Casefile, label: "todo" | "secret-lead", max = 3): string {
  return cf.evidence
    .filter((e) => e.kind === "file" && e.label === label)
    .slice(0, max)
    .map((e) => (e.kind === "file" ? `${e.path}:${e.startLine}` : ""))
    .join(", ");
}

function list(items: string[], max: number): string {
  const shown = items.slice(0, max).join(", ");
  return items.length > max ? `${shown} +${items.length - max}` : shown;
}

/**
 * Clues from the casefile and the branch list. Pure and deterministic.
 * Every item is a lead to check, never a verdict about what happened.
 */
export function analyze(cf: Casefile, branches: BranchRow[], nodeMajor: number): Finding[] {
  const out: Finding[] = [];
  const declared = declaredNodeMajor(cf.deps.runtime);
  if (declared !== null && declared < nodeMajor - 2) out.push({ id: "runtime", vars: { declared, mine: nodeMajor } });

  const days = cf.activity.daysInactive;
  if (days !== null && days > 180) out.push({ id: "inactive", vars: { days } });

  const open = branches.filter((b) => b.ahead > 0).map((b) => b.name);
  if (open.length) out.push({ id: "branches", vars: { list: list(open, 3) } });

  if (cf.integrity.todoMarkers > 0)
    out.push({ id: "todos", vars: { n: cf.integrity.todoMarkers, where: where(cf, "todo") } });
  if (cf.integrity.secretLeads > 0)
    out.push({ id: "secret", vars: { n: cf.integrity.secretLeads, where: where(cf, "secret-lead") } });
  if (cf.deps.unpinned.length) out.push({ id: "unpinned", vars: { list: list(cf.deps.unpinned, 4) } });
  if (!cf.deps.lockfile && cf.deps.direct > 0) out.push({ id: "nolock", vars: {} });
  if (cf.integrity.testFiles === 0) out.push({ id: "notests", vars: {} });
  if (!cf.integrity.ci) out.push({ id: "noci", vars: {} });
  if (!cf.clarity.readme || cf.clarity.readmeChars < 200) out.push({ id: "readme", vars: {} });
  if (!cf.clarity.license) out.push({ id: "license", vars: {} });
  if (cf.promises.length)
    out.push({ id: "promises", vars: { list: list(cf.promises.map((p) => p.text.slice(0, 60)), 3) } });
  return out;
}
