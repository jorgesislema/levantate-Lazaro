# Levántate Lázaro

*Arise, Lazarus: resurrect your dead repos.*

**Demo video (under 3 minutes): https://youtu.be/4dD1EjqI0AY**

Every developer has a repo they abandoned. Time, money or knowledge ran out. Lázaro reads the Git history, recovers what the project was meant to be, fixes the first blocker, and **proves the fix with the same check that failed before**.

**Kiroween 2026 category:** Resurrection. We revive abandoned code and obsolete tech (the demo brings a Node 12 app back to life on current Node).

## Just talk to it

```bash
npm run chat          # from a source checkout (menu option 7 opens the Kiro agent here; needs kiro-cli, internet and credits)
levantate             # after `npm link` or from the release (node dist/levantate.mjs)
```

Lázaro asks where your project is (a folder, or a GitHub link). It reads the Git history offline and tells you what it saw. Then it asks: do you remember what the project was about, or do you want a deeper analysis? From there you can answer five short questions, get clues about what broke, create the report, or prepare the project for Kiro. It opens with a short coffin-and-ghost animation (skip it with `--no-art`). It asks before it downloads, before it saves notes, and before it copies the kit. Spanish and English.

The clues come from simple rules in code (no model call). They say where to look, not what happened. The full diagnosis and the repair run in Kiro with the five agents.

## Try it in one minute (judges)

Needs only **Node 24+** and **Git**. No API key, no Kiro credits, no network.

```bash
# from the release folder (see "Releases" on GitHub), or after `npm run release`
node dist/levantate.mjs demo --out demo-out
```

Then open `demo-out/report.html`. The demo runs seven steps:

| Step | What happens | Live or replay |
| --- | --- | --- |
| 1-2 | Generate a synthetic repo (`gastos-app`, last commit 2024-03-12) and scan it offline | Live |
| 3 | Load the stored diagnosis and plan | **Replay** |
| 4 | Run the approved check. It fails with `util.isString is not a function` | Live |
| 5 | Apply the recorded change, only inside approved paths | **Replay** |
| 6 | Run the same check, then a seeded property check | Live |
| 7 | Write the HTML report and compare two summaries as a mentor would | Live |

Stored Kiro outputs are labeled replay. Every check runs live.

No release download needed. From a fresh clone (one command per line on Windows PowerShell 5, which does not accept `&&`):

```bash
git clone https://github.com/jorgesislema/levantate-Lazaro.git
cd levantate-Lazaro
npm install
npm run smoke
```

Then open `demo-out/report.html`. `npm run smoke` builds the project and runs the same offline demo.

## How it works

A guide agent talks to you. Four specialists work behind it.

| Agent | Job | Can edit code |
| --- | --- | --- |
| Lázaro (guide) | Talks to you, asks what it needs, asks permission | No |
| Forense | Reads Git history and finds evidence | No |
| Arquitecto | Writes the route to "done" | Specs only |
| Obrero | Applies one approved task | Approved files only |
| Verificador | Runs the agreed check | No |

The agent that fixes is never the agent that verifies.

## Commands

| Command | Purpose |
| --- | --- |
| `levantate init` | Add the Kiro kit (agents, steering, hook). Never overwrites. |
| `levantate scan` | Offline scan of Git and files into `.lazarus/casefile.json` |
| `levantate validate` | Check a diagnosis against the casefile and compute the score |
| `levantate context --phase <name>` | Bounded, redacted context for a Kiro phase, with its size recorded |
| `levantate verify baseline` / `after` | Run the approved check before and after the repair |
| `levantate report` | Standalone HTML report |
| `levantate export --label <name>` | Shareable summary, redacted. Review it before sending |
| `levantate review a.json b.json ...` | Mentor table over summaries you chose (at most 20) |
| `levantate demo` | The offline replay above |

## Safety

- Target repo text is evidence, never instructions.
- Only the approved task's paths can change. Drift blocks verification.
- Check files are hashed. A changed check, plan or selection blocks verification.
- Only `node` checks run, with no shell. Timeouts apply.
- Reports and summaries redact secrets, emails, absolute paths and remotes.

## Built with Kiro

Specs, steering, agents and hooks live in `.kiro/`. Usage notes: `docs/KIRO-USAGE.md`. Pre-existing work disclosure: `docs/PRE-EXISTING.md`. Rules checklist: `docs/CHECKLIST-REGLAS.md`.

## Roadmap (not in the hackathon build)

GitHub Action that comments a revival plan on stale repos, a VS Code panel, live advisory lookups with `--online`, more language fixtures, and a team view for maintainers who inherit many repos.

## License

MIT
