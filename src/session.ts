import { join } from "node:path";
import { writeAtomic } from "./casefile.js";
import type { Interview } from "./profiles.js";
import { shareable } from "./text.js";
import type { Lang } from "./i18n.js";

export type HandoffKind = "deep" | "continue";

export interface BriefInput {
  lang: Lang;
  root: string;
  kind: HandoffKind;
  /** Facts from the local scan. Absent when the owner went straight to Kiro. */
  scan?: { lastCommit: string | null; daysInactive: number | null; scanned: number; total: number; commits: number };
  /** Clues already shown to the owner, as plain text lines. */
  clues?: string[];
  health?: number;
  interview?: Interview | null;
}

const LABELS = ["purpose", "how it worked", "why it was left", "what done means"] as const;
const clean = (s: string) => shareable(s, 200);

/** First message for the lazaro agent. It carries what the owner already said, so Kiro never asks again. */
export function buildBrief(b: BriefInput): string {
  const L: string[] = [
    `Lazaro handoff. Reply in ${b.lang === "es" ? "Spanish" : "English"}. Project folder: ${clean(b.root)}.`,
    "The owner already talked to the local Lazaro chat. Do not ask for the language or the folder again, and do not repeat any question answered below.",
    b.kind === "deep"
      ? "The owner chose the deep analysis with the Kiro agents from the start."
      : "The owner finished the basic analysis and now wants to continue with the Kiro agents.",
  ];
  if (b.scan) {
    L.push(
      `Local scan: last change ${b.scan.lastCommit ? b.scan.lastCommit.slice(0, 10) : "unknown"}` +
        `${b.scan.daysInactive !== null ? ` (${b.scan.daysInactive} days ago)` : ""}; read ${b.scan.scanned} of ${b.scan.total} files; ${b.scan.commits} commits.`,
    );
  }
  if (b.clues?.length) L.push("Clues from simple local rules (clues, not verdicts):", ...b.clues.slice(0, 8).map((c) => `- ${clean(c)}`));
  if (b.health !== undefined) L.push(`Provisional health: ${b.health} of 75.`);
  const iv = b.interview;
  if (iv && !iv.skipped) {
    L.push("Owner recollection (their memory, not verified fact):");
    LABELS.forEach((label, i) => { if (iv.answers[i]) L.push(`- ${label}: ${clean(iv.answers[i])}`); });
    L.push(`- chosen mode: ${iv.mode}; scope: ${iv.scope}`);
  } else {
    L.push("The owner has not answered the interview yet. Ask it as a conversation: ONE question per turn, wait for the answer, react in a few words, then ask the next. Never paste a list. Five questions at most.");
  }
  L.push(
    "Now: say where we are, then start the autopsy with forense. Ask only what is still missing, one question per turn. Ask permission before any edit.",
    "After your summary, ask whether the owner wants the list of prompts needed to make the program work. If yes, arquitecto writes .lazarus/prompts.md. The owner reads and approves them. Do not offer another AI; the work is done with Kiro and its agents.",
    "Ending, one question per turn: (1) right after the prompt list, ask if the owner wants an easy plain-words summary of each prompt, and if yes give it; (2) ask 'Shall I start working on your project?' and wait; (3) obrero does one approved prompt at a time, verificador checks each; (4) when done, ask whether to scan again and summarize what was done; (5) if yes, scan, summarize with evidence, show the happy 'Lazaro is alive' drawing from the lazaro-voice steering, and say goodbye. If the session ends with prompts still pending or failed, show the 'Almost alive' drawing instead, with the counts. Write drawing captions in the owner's language.",
  );
  return L.join("\n");
}

export interface SessionState {
  schemaVersion: 1;
  kind: "owner session, recollection is not fact";
  lang: Lang;
  recordedAt: string;
  interview: Interview | null;
  clues: string[];
}

/** The shared memory for the chat and for Kiro. Written only when the owner allowed notes. */
export function writeSession(notesDir: string, s: Omit<SessionState, "schemaVersion" | "kind">): void {
  const body: SessionState = { schemaVersion: 1, kind: "owner session, recollection is not fact", ...s };
  writeAtomic(join(notesDir, "session.json"), JSON.stringify(body, null, 2) + "\n");
}
