# Devpost submission draft

Fill the bracketed items with real, measured values before submitting. Remove anything that is not true.

## Category
Resurrection. Bonus: [Startup / Kiro Crew App / Blog / Social, only the ones that apply].

## Inspiration
Every developer has an abandoned repo. Lack of time, money, knowledge or context kills projects. Reviewers also inherit repos nobody remembers.

## What it does
Levántate Lázaro recovers a stalled repo in four moves: scan Git history offline, recover intent from the README and the owner's memory, fix the first blocker inside approved paths, and prove the fix with the same check that failed before. A mentor view compares many projects in one table. You can just talk to it: `levantate` opens a chat in the terminal (Spanish or English) where you choose a free basic analysis or a deep one with the Kiro agents. Lazaro asks one question at a time, writes a prompt list you approve, explains each prompt in plain words, and only then starts work.

## How we built it with Kiro
Answer each topic with what actually happened. Source notes: `docs/KIRO-USAGE.md`.
- Kiro IDE, CLI, Web, Crew: we built the project in Kiro Crew and run the agents in Kiro CLI 3.7.1, where Lazaro chats in the same terminal as the offline commands. [IDE: yes/no]. Web: not used. Details in `docs/KIRO-USAGE.md`.
- Custom agents: five agents in `.kiro/agents/` (guide, forense, arquitecto, obrero, verificador). The agent that edits is never the one that verifies. In a real run on an abandoned 2024 repo (a Docker usage guide), the owner approved 9 prompts and all 9 were completed, each one passing its own check. The owner told the agents not to create containers, because the repo's commands are written examples, so the checks read the text. When a prompt could not be verified mid-run, the agent reported it as pending instead of faking success.
- Agent hooks: `typecheck-on-edit` and `lazarus-verify-after-task`. [Trigger observed in the IDE? yes/no]
- Spec-driven development: specs in `.kiro/specs/revival-kit/`, tasks T1-T7. [Spec vs vibe coding: measured difference]
- Steering: always-on `lazarus.md` and `lazaro-voice.md`, manual phase prompts. The voice file made the biggest difference: one question per turn, ask before any edit, and never say "alive" without a passing check.
- MCP: `lazarus-git`, a read-only stdio server with four tools (git_history, branches, last_activity, dependency_health). It takes no path argument, so the Forense agent can read only the repo it was started in. It exposes unfinished branches that file reads alone would miss. [Describe what it changed in the build]
- Property-based testing: seven score properties (P1-P7) and a seeded fixture property. [Bugs found]
- Kiro powers: not used so far.

## Challenges
Keeping the verifier independent of the editor. Making claims bound to evidence IDs. Redacting secrets in every output.

## What we are proud of
The failing check and the passing check are the same file with the same data, and the harness is hashed so it cannot change in between.

## What is next
GitHub Action, VS Code panel, live advisories, more languages, team view.

## Try it
Release folder, Node 24 and Git only: `node dist/levantate.mjs demo --out demo-out`. Stored Kiro outputs are labeled replay. Checks run live.
