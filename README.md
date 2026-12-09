# angvey-core

**ANGVEY Core Product**  
Daily-evolving AI solution targeting the most unique and highly pinching problems in the world.

## Day 46 (9 Dec 2026) — Minimal Instruction Composer Packet: Kill Prompt Bloat & Skill Collision Tax

Attacked the Prompt Bloat & Skill Collision Tax. Solopreneurs accumulate many packets (ICM, audit, fleet, etc.) plus third-party skills. Pasting everything fills the context window with meta-instructions, creates conflicting rules, and makes agents ignore critical constraints or waste tokens on coordination instead of work.

**Problem attacked:** Prompt Bloat & Skill Collision Tax. One-click generates a Minimal Instruction Composer Packet that selects only the relevant layers for the current open tasks and memory, ranks them by priority, resolves conflicts explicitly, and enforces a tight token budget. Inspired by minimal harness patterns (e.g. FreeHand-style short runtimes) and skill routers, without copying any code.

**What shipped:**
- Storage bumped to v46 (auto-loads v45–v28)
- New Minimal Instruction Composer button in Daily Brief
- Generates a single, prioritized, de-conflicted instruction set from current state
- Subtitle and vision updated to include the new tax
- Still zero-dependency, instant Vercel deploy

Builds on Day 45 ICM Workspace Architect. Previous: Action Audit, Fleet Coordination, Context Rot Checkpoint, Approval Minimizer, and earlier finishers.

## How to run
```bash
npm install
npm run dev
```
Deploy on Vercel: connect this repo (zero config). Suggested project name: angvey-finisher or angvey-core.

## Vision
Lightweight, production-ready tool that helps solopreneurs finish work without constant context rebuilds, draft rework, verification tax, methodology drift, research paste tax, parallel agent conflicts, attention residue from unfinished threads, cross-client contamination, silent quality regression, silent cost explosions & untraced actions, handoff context loss & premature completion, escalation queues & gate fatigue, long-session context rot, fleet coordination & conflict tax, silent action & irreversible mistake tax, structure drift & workspace chaos tax, or prompt bloat & skill collision tax. Eventually sellable as a focused "finish what you start" companion for AI-powered freelancers. Portable skill cards and one-click packets make memory, discipline, and work state usable across any agent.
