# How we used Kiro

Every line below is backed by something observed. A bracket [ ] means "not measured yet": fill it or delete the line before submitting.

## Kiro IDE, CLI, Web, Crew: how they differed

| Surface | What we did there | Observed |
| --- | --- | --- |
| Kiro CLI 3.7.1 | Installed with the official script. The `lazaro` agent chats in the terminal (`kiro-cli chat --agent lazaro`). Menu option 7 of `levantate chat` opens it in the same window. | Version printed `kiro-cli 3.7.1`. The status bar shows the agent `lazaro` and model `auto`. After one Lazaro turn it printed `Credits: turn 0.13, session 7.81`. |
| Kiro Crew (dashboard) | Built and reviewed this repo in a Crew session: code, tests, audits, scripts. | Branches `t1` to `t17` in Git history. |
| Kiro IDE | [confirm: opened the project and talked to `lazaro`? yes/no] | [screenshot] |
| Kiro Web | Not used. | |

Difference we felt: the CLI is the best place for Lazaro's one-question-at-a-time chat, because it lives in the same terminal as the offline commands. Crew is the best place for long build work with many files.

## Custom agents
Five agents in `.kiro/agents/`: lazaro (guide, cannot edit), forense (reads history, no shell), arquitecto (writes specs and `.lazarus/prompts.md` only), obrero (edits only approved paths), verificador (runs the agreed check).
Impact: the agent that edits is never the agent that verifies. Real run on a real abandoned 2024 repo (a Docker usage guide the owner never finished): Arquitecto wrote 9 prompts and the owner approved them. All 9 prompts were completed and each one passed its own check (owner's report). The repo's Docker commands are written examples, so the owner told the agents not to create containers, and the checks read the text instead of starting anything. At one mid-run screenshot, prompt 5 was still pending and the agent said so instead of claiming success.

## Agent hooks
`typecheck-on-edit` and `lazarus-verify-after-task` are in `.kiro/hooks/`. Format-tested only. Trigger observed inside Kiro: [yes/no].

## Spec-driven development (vs vibe coding)
Specs live in `.kiro/specs/revival-kit/` (requirements, design, tasks T1 to T7). Each task became one Git branch and one reviewable change. Measured difference against a direct prompt: [not measured; compare with `docs/GUIA-CORRIDA-REAL.md` step "Kiro alone"].

## Steering docs
`lazarus-voice.md` (always on: one question per turn, ask before any edit, redact secrets, never claim "alive" without a passing check) plus `lazarus.md` and five phase files used on demand. The voice file changed the chat the most: it turned a five-question form into a conversation.

## MCP
`lazarus-git` is a read-only stdio server with four tools: `git_history`, `branches`, `last_activity`, `dependency_health`. It takes no path argument, so Forense can read only the repo it started in. Tested with a real MCP client (7 tests). Running inside a Kiro agent: [observed? yes/no].

## Property-based testing
Seven score properties (P1 to P7) and a seeded fixture property (`reverse-preserves-total`, seed 42, 200 runs, PASS in the demo). Bugs they found: [list or "none"].

## Kiro powers
Not used so far.

## Real run header

| Field | Value |
| --- | --- |
| Date | [date of the recorded run] |
| Kiro surface | CLI 3.7.1 (plus Crew for the build) |
| Kiro version | kiro-cli 3.7.1 |
| Model shown by Kiro | Auto |
| Credits shown before starting | 2458.91 |
| Credits shown after finishing | [number] |

## Measured usage (credits, passes, context bytes)

| Date | Task | Tool | Result |
| --- | --- | --- | --- |
| 2026-11-20 | T4 context pack for diagnosis | levantate context | 907 bytes, 3 files, 1 pass (measured) |
| 2026-11-20 | T5 to T7 build | Kiro (Crew) | Hooks written and format-tested. Trigger in Kiro not observed. |
| 2026-11-20 | MCP server lazarus-git | Kiro (Crew) | 4 read-only tools, tested with a real MCP client. |
| 2026-11-29 | Terminal conversation (`levantate chat`) | Kiro (Crew) | Clues come from code rules, not a model. |
| [date] | Real run on a real abandoned 2024 repo (Docker usage guide, never finished) | kiro-cli 3.7.1, agent lazaro, Auto | Credits at the last turn shown: turn 0.13, session 7.81. 9 prompts approved, 9 completed, each with a passing check (owner's report; no containers created, by owner choice). [credits after finishing, minutes] |
| 2026-12-02 | Full test suite | vitest | 158 of 158 pass (measured). |

## Sources of assistance
Code, tests, audits and scripts were written with Kiro Crew (model shown: Auto). The intro video: [tool used for the mansion scene, or "none"].
