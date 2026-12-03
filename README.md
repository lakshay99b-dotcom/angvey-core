# angvey-core

**ANGVEY Core Product**  
Daily-evolving AI solution targeting the most unique and highly pinching problems in the world.

## Day 40 (3 Dec 2026) — Session Handoff & Continuity Packet: Kill Handoff Context Loss & Premature Completion Tax

Attacked the Handoff Context Loss & Premature Completion Tax. Every new agent session or handoff starts cold. Summaries drop causal chains, rejected attempts (negative space), implicit constraints, uncertainty signals, and residual risks. Solopreneurs pay the tax in rework, conflicting actions, or agents declaring "done" too early on incomplete work. No lightweight, one-click way existed to force a structured, evidence-rich handoff that the next agent must treat as ground truth.

**Problem attacked:** Session Handoff Context Loss & Premature Completion Tax. One-click generates a Session Handoff & Continuity Packet with boot view, locks, recent evidence, and a strict protocol requiring full handoff document (goal restated + success criteria, work done + rejected attempts, constraints, residual state with next action). Premature-completion blocker included. Paste at end of session or when switching agents. Inspired by agent-handoff-protocol, long-running agent failure modes (one-shotting, premature completion), and research showing agents cannot hand over what they have not yet understood.

**What shipped:**
- Storage bumped to v40 (auto-loads v39–v8)
- New Session Handoff & Continuity Packet button in Daily Brief
- Generates packet with boot view, locks as constraints, strict protocol (full handoff structure, premature-completion blocker, next-agent instruction), usage instructions
- Subtitle, export version updated
- Still zero-dependency, instant Vercel deploy

Builds on Day 39 Cost Guard & Action Trace. Previous: Agent Quality Diagnostic, Client Context Isolation, Attention Residue Clearance, Parallel Scope Lock, Research Grounding, Methodology Lock / SKILL.md, Verification Burden, and earlier finishers.

## How to run
```bash
npm install
npm run dev
```
Deploy on Vercel: connect this repo (zero config). Suggested project name: angvey-finisher or angvey-core.

## Vision
Lightweight, production-ready tool that helps solopreneurs finish work without constant context rebuilds, draft rework, verification tax, methodology drift, research paste tax, parallel agent conflicts, attention residue from unfinished threads, cross-client contamination, silent quality regression, silent cost explosions & untraced actions, or handoff context loss & premature completion. Eventually sellable as a focused "finish what you start" companion for AI-powered freelancers. Portable skill cards and one-click packets (including Verification Burden Killer, Methodology Lock SKILL.md, Research Grounding, Parallel Scope Lock, Attention Residue Clearance, Client Context Isolation, Agent Quality Diagnostic, Cost Guard & Action Trace, and Session Handoff Continuity) make memory, discipline, and work state usable across any agent.
