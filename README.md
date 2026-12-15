# angvey-core

**ANGVEY Core Product**  
Daily-evolving AI solution targeting the most unique and highly pinching problems in the world.

## Day 52 (15 Dec 2026) — Context Compressor & Tool Output Shield Packet: Kill Tool Output Flood / Context Pollution Tax

Attacked the Tool Output Flood / Context Pollution Tax. Even with decision tiers and interrupt shields, agents still dump raw tool outputs, logs, file trees, and search results into the context window. This causes rapid context rot, token waste, cost spikes, and forced session restarts that erase prior gains.

**Problem attacked:** Tool Output Flood / Context Pollution Tax. One-click generates a Context Compressor packet that enforces strict summarization, progressive disclosure, signal-only injection, and memory locks of extracted facts. Inspired by trending context-mode (sandbox + local SQLite FTS index keeping 99% of bytes out of context) and Headroom (content-aware compression of tool outputs/logs/JSON, 20-95% token savings) patterns — without copying any code.

**What shipped:**
- Storage bumped to v52 (auto-loads v51–v28)
- New Context Compressor & Tool Output Shield button in Daily Brief
- Generates a focused compression protocol + shield rules from current tasks and memory
- Subtitle and vision updated to include the new tax
- Still zero-dependency, instant Vercel deploy

Builds on Day 51 Decision Architecture. Previous: Interrupt Shield, Supervision Budget, Progress Evidence Lock, Parallel Outcome Reconciler, Minimal Instruction Composer, ICM Workspace Architect, Action Audit, Fleet Coordination, Context Rot Checkpoint, Approval Minimizer, and earlier finishers.

## How to run
```bash
npm install
npm run dev
```
Deploy on Vercel: connect this repo (zero config). Suggested project name: angvey-finisher or angvey-core.

## Vision
Lightweight, production-ready tool that helps solopreneurs finish work without constant context rebuilds, draft rework, verification tax, methodology drift, research paste tax, parallel agent conflicts, attention residue from unfinished threads, cross-client contamination, silent quality regression, silent cost explosions & untraced actions, handoff context loss & premature completion, escalation queues & gate fatigue, long-session context rot, fleet coordination & conflict tax, silent action & irreversible mistake tax, structure drift & workspace chaos tax, prompt bloat & skill collision tax, parallel outcome reconciliation tax, progress mirage / false progress tax, supervision tax / AI brain fry, interrupt / escalation fatigue tax, decision fatigue / priority paralysis tax, or tool output flood / context pollution tax. Eventually sellable as a focused "finish what you start" companion for AI-powered freelancers. Portable skill cards and one-click packets make memory, discipline, and work state usable across any agent.
