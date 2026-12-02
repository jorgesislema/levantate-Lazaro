# Launch video script (English, under 3:00, target 2:50)

Product: **Levantate Lazaro**. Category: Resurrection. Tone: a confident product pitch. Show what the five Kiro agents do, not how the code is built.

## Rules this video must meet
- Public on YouTube, under 3 minutes.
- Shows the project running (real terminal, real Kiro chat, real report).
- No copyrighted music. Use silence or royalty-free music you own.
- No third-party logos. Do not show the Kiro ghost logo or any brand image. Writing the word "Kiro" in captions is fine.
- Label stored Kiro outputs as **REPLAY** on screen. Label live checks as **LIVE**.
- Say only numbers you measured. Fill every [ ] from `docs/KIRO-USAGE.md` or from the recording. If you did not measure it, delete the line.

## Script

| Time | On screen | Voice-over (English) |
| --- | --- | --- |
| 0:00-0:12 | A dead repo: last commit long ago, red failing check, empty README | "Every developer has a repo like this. It stopped. Nobody remembers what it was for, or why it broke." |
| 0:12-0:22 | Terminal: `levantate`. The coffin opens, a ghost rises, the title appears: Levantate Lazaro | "Meet Lazaro. He brings dead projects back to life. Right from your terminal." |
| 0:22-0:38 | Chat in Spanish or English. Owner pastes a folder. Lazaro asks: basic analysis with no AI, or deep analysis with Kiro | "No commands to learn. Lazaro asks where your project is. Then you choose: a free basic look, or a deep analysis with Kiro and its agents." |
| 0:38-0:55 | Basic path: "Read 49 of 49 files", clues, health score, secrets hidden. Caption: OFFLINE, NO CREDITS | "The basic path runs offline. It reads the Git history, spots missing tests and exposed keys, and hides the secrets. No account. No cost." |
| 0:55-1:15 | Hand-off to Kiro in the same terminal. Lazaro asks ONE question, the owner answers, Lazaro reacts, asks the next | "Switch to Kiro at any moment, and nothing is asked twice. Lazaro talks like a person: one question at a time. What was it for? Why did you stop?" |
| 1:15-1:35 | Forense output with evidence IDs. MCP tool result: an unfinished branch (for example `feature/pdf-export`, 1 commit ahead) | "Forense, our detective agent, reads the history through a read-only tool. Every claim cites evidence. Even the work you never finished." |
| 1:35-1:55 | Arquitecto writes `.lazarus/prompts.md`. Lazaro: "Do you want an easy summary of each prompt?" Plain-words summary on screen | "Arquitecto writes the plan as a list of prompts. Lazaro explains each one in plain words: what it does, which files it touches, how we will know it worked. You read. You approve. Nothing changes without you." |
| 1:55-2:15 | Owner says yes. Obrero edits ONE approved file. Scope guard visible | "Obrero does one approved prompt at a time, only inside the files you allowed." |
| 2:15-2:30 | Verificador: baseline FAIL, then PASS with the same check. Captions: LIVE. Property check passes | "A different agent checks the work. Verificador runs the same test that failed before. Now it passes. The agent that fixes never grades itself." |
| 2:30-2:42 | Lazaro: "Scan again and summarize?" Before and after summary. The happy drawing: coffin, smiley, thumbs up, "Lazaro is alive!" | "Then Lazaro scans again and shows the before and after. The project lives. And if something is left, he says so honestly." |
| 2:42-2:50 | `review` table: two projects with blocker, next action, check status | "Mentors and teams can compare many revived projects in one table." |
| 2:50-2:58 | Title card: Levantate Lazaro. Text: Resurrection, MIT, free demo, repo URL. Folder `.kiro`: agents, hooks, specs, steering | "Levantate Lazaro. Five Kiro agents, specs, hooks, steering and an MCP server. Open source under MIT. Try the offline demo today, with just Node and Git." |

## Shots to record (checklist)
- [ ] Dead repo and failing check (use `fixtures/gastos-app`: `FAIL ... util.isString is not a function`).
- [ ] `npm run chat` with the coffin animation (terminal at least 24 rows, or the animation is skipped).
- [ ] Basic vs deep choice.
- [ ] Hand-off to Kiro (menu option 7) with the real Kiro session.
- [ ] Prompt list, owner approval, summary of each prompt.
- [ ] Obrero edit, Verificador before and after.
- [ ] Rescan and the final drawing.
- [ ] `review` table.
- [ ] Credits before and after: [ ] to [ ] (from `docs/KIRO-USAGE.md`).

## Honest-claim notes
- The basic clues come from simple rules in code, not a model. Say "clues", not "AI diagnosis".
- The offline demo uses stored Kiro outputs. Show the REPLAY label there.
- Kiro agents need internet and credits. Say it in the Devpost text, not in the video.
- If the real run ends with prompts pending, record a second take or show the "Almost alive" drawing. Never say "alive" without a passing check.

## Judging map
Impact, implementation, design, innovation and presentation each count 20%. The video shows: a real problem (impact), five agents with real jobs (implementation), a friendly terminal chat and a clear report (design), a verifier that is never the editor (innovation), and a story from dead repo to living repo in under 3 minutes (presentation).
