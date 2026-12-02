# angvey-core

**ANGVEY Core Product**  
Daily-evolving AI solution targeting the most unique and highly pinching problems in the world.

## Day 39 (2 Dec 2026) — Cost Guard & Action Trace Packets: Kill the Silent Cost Explosion & Untraced Action Tax

Attacked the Silent Cost Explosion & Untraced Action Tax. Agents burn tokens on retries, verbose loops, unlogged tool calls or parallel sub-agents. Solopreneurs get surprise bills and cannot audit what actually happened when something fails. No lightweight, one-click way existed to force any agent into producing a structured cost estimate + full action trace + Completion Receipt.

**Problem attacked:** Silent Cost Explosion & Untraced Action Tax. One-click generates a Cost Guard & Action Trace Packet with cost band estimate, ordered action trace, high-cost pattern flags, required Completion Receipt structure, and iron rules. Paste at the end of a session or when claiming done. Inspired by rising agent observability (ClawMetry), production failure modes (retry storms, cost growth nobody owns, green-but-wrong), and evidence-before-claims.

**What shipped:**
- Storage bumped to v39 (auto-loads v38–v8)
- New Cost Guard & Action Trace Packet button in Daily Brief
- Generates packet with boot view, locks as constraints, strict protocol (cost estimate, full trace, flags, receipt), usage instructions
- Subtitle, export version updated
- Still zero-dependency, instant Vercel deploy

Builds on Day 38 Agent Quality Diagnostic. Previous: Client Context Isolation, Attention Residue Clearance, Parallel Scope Lock, Research Grounding, Methodology Lock / SKILL.md, Verification Burden, and earlier finishers.

## How to run
```bash
npm install
npm run dev
```
Deploy on Vercel: connect this repo (zero config). Suggested project name: angvey-finisher or angvey-core.

## Vision
Lightweight, production-ready tool that helps solopreneurs finish work without constant context rebuilds, draft rework, verification tax, methodology drift, research paste tax, parallel agent conflicts, attention residue from unfinished threads, cross-client contamination, silent quality regression, or silent cost explosions & untraced actions. Eventually sellable as a focused "finish what you start" companion for AI-powered freelancers. Portable skill cards and one-click packets (including Verification Burden Killer, Methodology Lock SKILL.md, Research Grounding, Parallel Scope Lock, Attention Residue Clearance, Client Context Isolation, Agent Quality Diagnostic, and Cost Guard & Action Trace) make memory, discipline, and work state usable across any agent.
