# angvey-core

**ANGVEY Core Product**  
Daily-evolving AI solution targeting the most unique and highly pinching problems in the world.

## Day 55 (19 Dec 2026) — Minimalism Enforcer & Code Bloat Killer Packet: Kill Code Bloat / Speculative Implementation Tax

Attacked the Code Bloat / Speculative Implementation / Over-engineering Tax. Coding agents (especially in fleets) routinely write 2–5× more code than needed: unused abstractions, speculative features, custom reimplementations of stdlib or platform capabilities, and premature future-proofing. This creates long-term maintenance debt, inflates future token costs, and introduces more bugs for solo founders.

**Problem attacked:** Code Bloat Tax. One-click generates a Minimalism Enforcer packet that forces a YAGNI ladder (does it need to exist? → stdlib → native platform → existing dep → smallest code), caps new lines, requires review-for-deletion, and locks lean patterns into memory. Inspired by reuse-first / least-code agent skill patterns (Ponytail-style ladders) and observed production bloat from multi-agent coding fleets — without copying any code.

**What shipped:**
- Storage bumped to v55 (auto-loads v54–v28)
- New Minimalism Enforcer & Code Bloat Killer button in Daily Brief
- Generates focused YAGNI ladder protocol + lean rules from current tasks and memory
- Subtitle and vision updated to include the new tax
- Still zero-dependency, instant Vercel deploy

Builds on prior packets: Skill Debloater, Context Compressor, Decision Architecture, Interrupt Shield, Supervision Budget.

## How to run
```bash
npm install
npm run dev
```
Deploy on Vercel: connect this repo (zero config). Suggested project name: angvey-finisher or angvey-core.

## Vision
Lightweight, production-ready tool that helps solopreneurs finish work without constant context rebuilds, draft rework, verification tax, methodology drift, research paste tax, parallel agent conflicts, attention residue from unfinished threads, cross-client contamination, silent quality regression, silent cost explosions & untraced actions, handoff context loss & premature completion, escalation queues & gate fatigue, long-session context rot, fleet coordination & conflict tax, silent action & irreversible mistake tax, structure drift & workspace chaos tax, prompt bloat & skill collision tax, parallel outcome reconciliation tax, progress mirage / false progress tax, supervision tax / AI brain fry, interrupt / escalation fatigue tax, decision fatigue / priority paralysis tax, tool output flood / context pollution tax, skill bloat / collision tax, or code bloat / speculative implementation tax. Eventually sellable as a focused "finish what you start" companion for AI-powered freelancers. Portable skill cards and one-click packets make memory, discipline, and work state usable across any agent.
