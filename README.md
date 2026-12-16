# angvey-core

**ANGVEY Core Product**  
Daily-evolving AI solution targeting the most unique and highly pinching problems in the world.

## Day 53 (16 Dec 2026) — Skill Debloater & Collision Shield Packet: Kill Skill Bloat / Collision Tax

Attacked the Skill Bloat / Skill Collision / Prompt Bloat Tax. Agents load too many skills, inject non-actionable body text, suffer description collisions, and experience skill takeover when same-job skills are both active. This wastes tokens, dilutes attention, causes functional failures, and inflates costs.

**Problem attacked:** Skill Bloat / Collision Tax. One-click generates a Skill Debloater packet that enforces shortlists of active skills (max 7), progressive disclosure of bodies, extraction of only actionable rules, collision detection with priority locks, and memory of resolved skill preferences. Inspired by SkillReducer debloating patterns, skill-clash empirical studies (takeover drops when merged examples used), and progressive disclosure architectures — without copying any code.

**What shipped:**
- Storage bumped to v53 (auto-loads v52–v28)
- New Skill Debloater & Collision Shield button in Daily Brief
- Generates focused debloat protocol + collision rules from current tasks and memory
- Subtitle and vision updated to include the new tax
- Still zero-dependency, instant Vercel deploy

Builds on Day 52 Context Compressor. Previous: Decision Architecture, Interrupt Shield, Supervision Budget, and earlier finishers.

## How to run
```bash
npm install
npm run dev
```
Deploy on Vercel: connect this repo (zero config). Suggested project name: angvey-finisher or angvey-core.

## Vision
Lightweight, production-ready tool that helps solopreneurs finish work without constant context rebuilds, draft rework, verification tax, methodology drift, research paste tax, parallel agent conflicts, attention residue from unfinished threads, cross-client contamination, silent quality regression, silent cost explosions & untraced actions, handoff context loss & premature completion, escalation queues & gate fatigue, long-session context rot, fleet coordination & conflict tax, silent action & irreversible mistake tax, structure drift & workspace chaos tax, prompt bloat & skill collision tax, parallel outcome reconciliation tax, progress mirage / false progress tax, supervision tax / AI brain fry, interrupt / escalation fatigue tax, decision fatigue / priority paralysis tax, tool output flood / context pollution tax, or skill bloat / collision tax. Eventually sellable as a focused "finish what you start" companion for AI-powered freelancers. Portable skill cards and one-click packets make memory, discipline, and work state usable across any agent.
