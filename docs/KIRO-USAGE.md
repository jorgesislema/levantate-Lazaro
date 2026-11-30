# How we used Kiro

Fill this in daily. Record what Kiro did, with dates.

## Kiro IDE, CLI, Web, Crew: how they differed

## Custom agents
Agents live in `.kiro/agents/`: lazaro, forense, arquitecto, obrero, verificador.

## Agent hooks

## Spec-driven development (vs vibe coding)

## Steering docs

## MCP

## Property-based testing

## Kiro powers

## Real run header (fill before you start)

| Field | Value |
| --- | --- |
| Date | |
| Kiro surface (IDE, CLI, Web, Crew) | |
| Kiro version | |
| Model shown by Kiro (write "Auto" if it says Auto) | Heredado|
| Credits shown before starting | 2458.91|
| Credits shown after finishing | |

## Measured usage (credits, passes, context bytes)

| Date | Task | Tool | Result |
| --- | --- | --- | --- |
| 2026-11-20 | T4 context pack for diagnosis | levantate context | 907 bytes, 3 files, 1 pass (measured) |
| 2026-11-20 | T5 to T7 build | Kiro (this session) | Hooks typecheck-on-edit and lazarus-verify-after-task are written and format-tested. Their trigger inside the Kiro IDE is NOT yet observed. |
| 2026-11-20 | MCP server lazarus-git | Kiro (this session) | 4 read-only tools, tested with a real MCP client over stdio. Not yet observed running inside the Kiro IDE agent. |
| 2026-11-20 | Recording support | levantate record, plan bind | Built. No real Kiro session recorded yet; the demo still uses the hand-authored placeholder. |
| 2026-11-29 | Terminal conversation (levantate chat) | Kiro (this session) | Built and tested with a scripted terminal (17 tests) and a real piped run. Clues come from code rules, not a model. |
