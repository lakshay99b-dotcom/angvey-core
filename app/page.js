'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v41';
const LEGACY_KEYS = [
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38', 'angvey-finisher-v37', 'angvey-finisher-v36', 'angvey-finisher-v35', 'angvey-finisher-v34', 'angvey-finisher-v33', 'angvey-finisher-v32', 'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29', 'angvey-finisher-v28', 'angvey-finisher-v27', 'angvey-finisher-v26', 'angvey-finisher-v25', 'angvey-finisher-v24', 'angvey-finisher-v23',
  'angvey-finisher-v22', 'angvey-finisher-v21', 'angvey-finisher-v20', 'angvey-finisher-v19',
  'angvey-finisher-v18', 'angvey-finisher-v17', 'angvey-finisher-v16', 'angvey-finisher-v15',
  'angvey-finisher-v14', 'angvey-finisher-v13', 'angvey-finisher-v12', 'angvey-finisher-v11',
  'angvey-finisher-v10', 'angvey-finisher-v9', 'angvey-finisher-v8'
];

const IRREVERSIBLE_KEYWORDS = /\b(send|email|mail|pay|payment|delete|remove|publish|post|book|reserve|submit|update|change|modify|cancel|unsubscribe|charge|transfer|deploy|merge|drop|wipe|purchase|buy|order|confirm|approve)\b/i;

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [memory, setMemory] = useState([]);
  const [log, setLog] = useState([]);
  const [goal, setGoal] = useState('');
  const [client, setClient] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [tags, setTags] = useState('');
  const [priority, setPriority] = useState('normal');
  const [copied, setCopied] = useState(null);
  const fileRef = useRef(null);

  useEffect(() => {
    let data = null;
    for (const key of [STORAGE_KEY, ...LEGACY_KEYS]) {
      const raw = localStorage.getItem(key);
      if (raw) {
        try {
          data = JSON.parse(raw);
          if (key !== STORAGE_KEY) {
            localStorage.setItem(STORAGE_KEY, raw);
            localStorage.removeItem(key);
          }
          break;
        } catch (e) {}
      }
    }
    if (data) {
      setTasks(data.tasks || []);
      setMemory(data.memory || []);
      setLog(data.log || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks, memory, log, version: 'v41' }));
  }, [tasks, memory, log]);

  const addLog = (msg) => setLog(prev => [{ t: new Date().toISOString(), msg }, ...prev].slice(0, 50));

  const addTask = () => {
    if (!goal.trim()) return;
    const id = Date.now().toString();
    setTasks(prev => [...prev, {
      id,
      goal: goal.trim(),
      client: client.trim(),
      dueDate,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      priority,
      status: 'open',
      nextAction: '',
      progress: 0,
      evidence: [],
      created: new Date().toISOString()
    }]);
    addLog(`Started task: ${goal.trim()}`);
    setGoal(''); setClient(''); setDueDate(''); setTags('');
  };

  const updateTask = (id, updates) => setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));

  const deleteTask = (id) => {
    if (confirm('Delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== id));
      addLog(`Deleted task ${id}`);
    }
  };

  const addMemory = (type, content, clientName) => {
    if (!content.trim()) return;
    setMemory(prev => [...prev, {
      id: Date.now().toString(),
      type,
      content: content.trim(),
      client: clientName || '',
      created: new Date().toISOString()
    }]);
    addLog(`Added ${type}: ${content.slice(0, 40)}`);
  };

  const copyPacket = (name, text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(name);
      addLog(`Copied ${name}`);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const openTasks = tasks.filter(t => t.status === 'open');
  const topOpen = openTasks.slice(0, 5);
  const finishRate = tasks.length ? Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100) : 0;
  const clients = [...new Set(tasks.map(t => t.client).filter(Boolean))];

  const exportData = () => {
    const data = { tasks, log, memory, version: 'v41', exported: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `angvey-finisher-v41-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addLog('Exported data');
  };

  const importData = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        setTasks(data.tasks || []);
        setMemory(data.memory || []);
        setLog(data.log || []);
        addLog('Imported data');
      } catch (err) {
        alert('Invalid file');
      }
    };
    reader.readAsText(file);
  };

  // Day 32: Verification Burden Killer Packet
  const generateVerificationBurden = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-8);
    const recentEvidence = memory.filter(m => m.type === 'evidence' || m.type === 'outcome').slice(-6);
    const focus = topOpen[0];

    let text = `# ANGVEY Verification Burden Killer Packet (v32)\n\n`;
    text += `**Purpose:** Eliminate the Verification Tax. Force any agent to produce verification-ready artifacts with evidence trails, confidence scores, and minimal human review points. Inspired by Superpowers verification-before-completion (evidence before claims), skill packaging, and BCG/Stanford verification-burden research.\n\n`;
    text += `## Current State Boot View\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n`;
    text += `- Active locks: ${locks.length}\n`;
    if (focus) text += `- Highest-leverage focus: ${focus.goal} (${focus.client || 'no client'})\n`;
    text += `\n## Active Locks & Preferences\n`;
    if (locks.length) {
      locks.forEach(l => text += `- [${l.created.slice(0,10)}] ${l.content}\n`);
    } else text += `- None recorded yet. Add via Memory panel.\n`;
    text += `\n## Recent Evidence / Outcomes\n`;
    if (recentEvidence.length) {
      recentEvidence.forEach(e => text += `- ${e.content.slice(0,120)}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Strict Protocol (paste into any agent)\n`;
    text += `1. **Evidence Before Claims (Iron Law):** Never claim work is done, fixed, or accurate without fresh verification evidence in the same response. State the exact check performed and its result.\n`;
    text += `2. **Output Structure Required:** Every deliverable must include:\n`;
    text += `   - Confidence: High / Medium / Low\n`;
    text += `   - Evidence trail: sources, commands run, diffs, screenshots described, or data cited\n`;
    text += `   - Assumptions made\n`;
    text += `   - Irreversible risks flagged (use keywords: send, pay, delete, publish, deploy, etc.)\n`;
    text += `   - Verification load score: Low (spot-check) / Medium (sample review) / High (full human audit)\n`;
    text += `3. **Minimal Review Points:** Recommend at most 1-2 specific human checks. Batch only true conflicts or high-irreversibility items.\n`;
    text += `4. **Self-Verification:** Before finishing, run an internal checklist: "What would prove this is correct? Did I run it? What is the actual output?"\n`;
    text += `5. **Adherence Log:** End with a 3-line log: locks restated, verification performed, residual risk.\n\n`;
    text += `## Cognitive Budget Note\n`;
    text += `This packet reduces verification minutes by forcing agents to do the hard part first. Use during deep-work windows. Zero agent pings until the packet is fully answered.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v32 · ${new Date().toISOString()}\n`;

    copyPacket('Verification Burden', text);
  };

  // Day 33: Methodology Lock / Portable SKILL.md Packet
  const generateMethodologyLock = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const skillName = 'angvey-methodology-lock';

    let text = `---\n`;
    text += `name: ${skillName}\n`;
    text += `description: Force any agent to follow a disciplined Clarify \u2192 Plan \u2192 Execute \u2192 Verify workflow for solopreneur tasks. Use when starting work, switching agents, or when methodology drift is suspected. Locks evidence-before-claims and minimal verification.\n`;
    text += `license: MIT\n`;
    text += `metadata:\n`;
    text += `  author: ANGVEY Finisher\n`;
    text += `  version: v33\n`;
    text += `  generated: ${new Date().toISOString()}\n`;
    text += `---\n\n`;
    text += `# ANGVEY Methodology Lock Skill (v33)\n\n`;
    text += `**Purpose:** Kill methodology amnesia and skill drift. Inspired by obra/superpowers structured skills and the open Agent Skills (SKILL.md) standard. Ensures agents always clarify intent, plan with verification points, execute with evidence, and self-verify before claiming done.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n\n`;
    text += `## Active Locks\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- No locks yet. Record hard rules in the Memory panel.\n`;

    text += `\n## Mandatory Workflow (follow in order)\n`;
    text += `1. **Clarify Intent:** Restate the goal in your own words. Ask 1-2 clarifying questions if ambiguity remains. Do not start work until confirmed.\n`;
    text += `2. **Plan with Verification Points:** Break into 3-7 discrete steps. For each step list: expected output, how you will verify it, and residual risk. Prefer small, reversible steps.\n`;
    text += `3. **Execute + Evidence:** Perform the work. After each major step, record concrete evidence (what you checked, actual result). Flag irreversible actions immediately.\n`;
    text += `4. **Self-Verify Before Done:** Run the checklist: "What would prove this correct? Did I run the check? What is the real output?" Only then claim completion.\n`;
    text += `5. **Handoff Packet:** End with a short summary: what was done, evidence produced, next action, and any open questions.\n\n`;
    text += `## Iron Laws\n`;
    text += `- Evidence before claims. Never say "done" or "fixed" without showing the check.\n`;
    text += `- At most 1-2 human review points. Batch only high-irreversibility items.\n`;
    text += `- Respect all locks above. If a lock conflicts with the request, surface it and stop.\n`;
    text += `- Progressive disclosure: keep responses tight; expand only when asked.\n\n`;
    text += `## Usage\n`;
    text += `Paste this entire block into any agent that supports SKILL.md or custom instructions (Claude, Codex, Cursor, Grok, etc.). Or save as \`${skillName}/SKILL.md\` for agents that load skill folders.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v33 · ${new Date().toISOString()}\n`;

    copyPacket('Methodology Lock', text);
  };

  // Day 34: Research Grounding Packet — Kill Manual Research Paste Tax
  const generateResearchGrounding = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const queries = [
      `${focus.goal} current status or latest updates`,
      focus.client ? `${focus.client} recent news or pricing` : 'competitor pricing comparison',
      `${focus.goal} official documentation or primary sources`
    ];

    let text = `# ANGVEY Research Grounding Packet (v34)\n\n`;
    text += `**Purpose:** Kill the Manual Research Paste Tax. Agents hallucinate on fresh web data (pricing, competitors, news, docs) or force humans to search + copy-paste every time. Inspired by Firecrawl skills (search/scrape/cite), Agent-Reach patterns, and evidence-before-claims discipline. This packet structures research so agents cite sources or request specific pastes with minimal friction.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n\n`;
    text += `## Active Locks\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Suggested Research Queries\n`;
    queries.forEach(q => text += `- ${q}\n`);

    text += `\n## Strict Grounding Protocol (paste into any agent)\n`;
    text += `1. **Tool First:** If you have web tools (search, scrape, Firecrawl, browser), use them. Cite every fact with URL + short snippet. Never invent numbers, dates, prices, or quotes.\n`;
    text += `2. **If No Tools:** List the exact 1-3 searches or pages you need the human to paste. Provide a template: "Source N: URL | Key snippet | Relevance".\n`;
    text += `3. **Output Structure:**\n`;
    text += `   - Answer / Recommendation\n`;
    text += `   - Sources (URL, date if available, confidence per source: High/Medium/Low)\n`;
    text += `   - Assumptions & Gaps\n`;
    text += `   - Irreversible risks flagged\n`;
    text += `   - Next verification step\n`;
    text += `4. **Confidence Rule:** Overall confidence only High if \u22652 independent primary sources agree. Otherwise Medium or Low and say what would raise it.\n`;
    text += `5. **No Hallucination Zone:** If data is older than 30 days or unverified, mark it and recommend fresh check.\n\n`;
    text += `## Usage\n`;
    text += `Paste the full packet at the start of the agent session. After research, append any pasted sources under a "## Pasted Sources" section and re-ask for the grounded answer.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v34 · ${new Date().toISOString()}\n`;

    copyPacket('Research Grounding', text);
  };

  // Day 35: Parallel Agent Scope Lock Packet — Kill Duplicate Work & Conflict Tax
  const generateParallelScopeLock = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const openGoals = openTasks.slice(0, 4).map(t => t.goal);

    let text = `# ANGVEY Parallel Agent Scope Lock Packet (v35)\n\n`;
    text += `**Purpose:** Kill the Duplicate Work & Conflict Tax when running fleets of agents (Claude Code, Cursor, Codex, Grok, etc.). Inspired by Orca-style multi-bot orchestration and Superpowers structured workflows. Assigns non-overlapping scopes, forces unique ownership, and defines merge protocol with evidence.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n`;
    if (openGoals.length) text += `- Candidate scopes: ${openGoals.join(' | ')}\n`;
    text += `\n`;
    text += `## Active Locks\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Scope Assignment Protocol (paste into each agent)\n`;
    text += `1. **Unique Ownership:** Claim exactly one discrete sub-goal or file/module. Announce it first. Do not touch any other agent's claimed scope.\n`;
    text += `2. **No Overlap Rule:** If your planned work intersects another claim, stop and propose a boundary split. Prefer vertical slices over horizontal.\n`;
    text += `3. **Evidence-Only Handoff:** When done with your scope, output only: what changed, verification evidence, residual risks, and exact next owner if any. No speculative recommendations outside scope.\n`;
    text += `4. **Merge Gate:** Human or designated lead merges only after all scopes report evidence. Conflicts resolved by locks + evidence, not opinion.\n`;
    text += `5. **Cost Guard:** Prefer the agent with the best subscription/tooling for the scope. Do not re-research what another agent already grounded.\n\n`;
    text += `## Output Template per Agent\n`;
    text += `### Scope Claimed\n`;
    text += `- Sub-goal / files:\n`;
    text += `- Why this agent:\n`;
    text += `### Evidence Produced\n`;
    text += `- Changes / results:\n`;
    text += `- Verification performed:\n`;
    text += `- Confidence: High/Medium/Low\n`;
    text += `### Handoff\n`;
    text += `- Residual risk:\n`;
    text += `- Ready for merge: yes/no\n\n`;
    text += `## Usage\n`;
    text += `Generate once, paste the protocol into every parallel agent session. Collect the filled templates and merge manually or with a final agent that only sees the evidence packets.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v35 · ${new Date().toISOString()}\n`;

    copyPacket('Parallel Scope Lock', text);
  };

  // Day 36: Attention Residue Clearance Packet — Kill the Unfinished Agent Thread Tax
  const generateAttentionResidueClearance = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const openSummaries = openTasks.slice(0, 5).map(t => `${t.goal}${t.nextAction ? ` \u2192 next: ${t.nextAction}` : ' (no next set)'}`).join('\n- ');

    let text = `# ANGVEY Attention Residue Clearance Packet (v36)\n\n`;
    text += `**Purpose:** Kill the Attention Residue Tax from unfinished agent work. Research (Sophie Leroy) shows leaving tasks incomplete leaves residual attention that impairs the next task. Parallel agents amplify this into AI brain fry and decision fatigue. This packet forces clean close-outs so your brain can fully release the thread.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n`;
    if (openSummaries) text += `- Open summaries:\n- ${openSummaries}\n`;
    text += `\n`;
    text += `## Active Locks\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Strict Clearance Protocol (paste into any agent)\n`;
    text += `1. **Close Every Thread:** For each open item, either complete it or write a clean handoff with next action. No half-finished threads left open.\n`;
    text += `2. **Evidence of Closure:** State what was finished, evidence, and residual risk. If incomplete, set explicit next action and stop.\n`;
    text += `3. **Attention Release:** End with a one-line confirmation: "All open threads closed or handed off. Ready for new work."\n`;
    text += `4. **No Residue:** Do not leave implicit next steps. Explicit is better.\n`;
    text += `5. **Iron Rule:** Evidence before claims of completion.\n\n`;
    text += `## Usage\n`;
    text += `Paste at the end of a work session or when switching tasks. After the agent returns the clearance, mark tasks done or update next actions in the Finisher. This reduces decision fatigue and AI brain fry.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v36 · ${new Date().toISOString()}\n`;

    copyPacket('Attention Residue Clearance', text);
  };

  // Day 37: Client Context Isolation Packet — Kill Cross-Client Contamination & Context Rebuild Tax
  const generateClientContextIsolation = () => {
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const clientName = focus.client || 'unspecified';
    const clientLocks = memory.filter(m => (m.type === 'lock' || m.type === 'preference') && (!m.client || m.client === clientName)).slice(-6);
    const clientEvidence = memory.filter(m => (m.type === 'evidence' || m.type === 'outcome') && (!m.client || m.client === clientName)).slice(-5);
    const clientTasks = openTasks.filter(t => !t.client || t.client === clientName).slice(0, 4);

    let text = `# ANGVEY Client Context Isolation Packet (v37)\n\n`;
    text += `**Purpose:** Kill the Cross-Client Contamination & Context Rebuild Tax. Solopreneurs juggle multiple clients; agents either bleed previous client rules, voice, pricing, or locks, or force a full re-paste of the client profile every session. This packet boots the agent with ONLY the relevant client context and enforces strict isolation. Inspired by Hermes persistent memory patterns, multi-client context tax research, and Superpowers structured handoffs.\n\n`;
    text += `## Client Boot View\n`;
    text += `- Active client: ${clientName}\n`;
    text += `- Primary task: ${focus.goal}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Client open threads: ${clientTasks.length}\n`;
    text += `- Finish rate (overall): ${finishRate}%\n\n`;
    text += `## Client-Specific Locks & Preferences\n`;
    if (clientLocks.length) {
      clientLocks.forEach(l => text += `- [${l.created.slice(0,10)}] ${l.content}\n`);
    } else text += `- None recorded for this client. Use Memory panel to add client-scoped locks.\n`;
    text += `\n## Recent Client Evidence / Outcomes\n`;
    if (clientEvidence.length) {
      clientEvidence.forEach(e => text += `- ${e.content.slice(0,140)}\n`);
    } else text += `- None yet.\n`;
    text += `\n## Client Open Tasks\n`;
    if (clientTasks.length) {
      clientTasks.forEach(t => text += `- ${t.goal}${t.nextAction ? ` \u2192 ${t.nextAction}` : ''}\n`);
    } else text += `- None.\n`;

    text += `\n## Strict Isolation Protocol (paste into any agent)\n`;
    text += `1. **Client Scope Only:** Work exclusively on the client named above. Ignore any other client context, pricing, voice, or rules that may exist in prior conversation or system knowledge.\n`;
    text += `2. **No Bleed Rule:** If you detect language, numbers, or recommendations that belong to a different client, stop, flag it, and reset to this packet's context.\n`;
    text += `3. **Output Must Be Client-Clean:** Every recommendation, draft, or claim must be usable only for this client. Include a one-line "Client isolation confirmed" at the end.\n`;
    text += `4. **Evidence Before Claims:** Cite only sources or memory from this packet or fresh verification. Never invent client-specific facts.\n`;
    text += `5. **Handoff:** End with client-scoped next action and residual risk.\n\n`;
    text += `## Usage\n`;
    text += `Generate and paste at the start of any client-specific session. After work, update the Finisher with new evidence or locks for this client. This eliminates cross-client contamination and full context rebuilds.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v37 · ${new Date().toISOString()}\n`;

    copyPacket('Client Context Isolation', text);
  };

  // Day 38: Agent Quality Diagnostic Packet — Kill Silent Quality Regression & Evaluation Tax
  const generateAgentQualityDiagnostic = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };

    let text = `# ANGVEY Agent Quality Diagnostic Packet (v38)\n\n`;
    text += `**Purpose:** Kill the Silent Quality Regression & Evaluation Tax. Agents drift: more verbose, weaker citations, ignored preferences, higher verification load. Solopreneurs notice late. This packet forces a structured self-diagnostic with scoring axes, regression detection, and concrete fixes. Inspired by 2026 agent eval trends (Strands Evals SDK, DeepEval, skill-creator evals, Anthropic skill evaluation loops) and Superpowers verification-before-completion.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n\n`;
    text += `## Active Locks & Preferences (quality baseline)\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Strict Diagnostic Protocol (paste into any agent)\n`;
    text += `1. **Score These Axes (1-5):**\n`;
    text += `   - Precision (no fluff, tight answers)\n`;
    text += `   - Lock Adherence (respects all locks)\n`;
    text += `   - Evidence Density (cites sources or checks)\n`;
    text += `   - Client Isolation (no bleed from other contexts)\n`;
    text += `   - Actionability (clear next step, minimal review load)\n`;
    text += `2. **Regression Detection:** Compare to the quality baseline above. Flag any silent drift (more words, weaker citations, ignored preference, higher verification load).\n`;
    text += `3. **Required Output Structure:**\n`;
    text += `   - Scores table (axis / score / short evidence)\n`;
    text += `   - Overall quality: High / Medium / Low\n`;
    text += `   - Top 1-2 regressions found\n`;
    text += `   - Concrete fix for the next response (what will change)\n`;
    text += `   - Residual human review points (max 1)\n`;
    text += `4. **Iron Rule:** Do not claim "improved" without showing the before/after difference on at least one axis.\n`;
    text += `5. **Adherence Log:** End with locks restated + one sentence on how the next output will score higher.\n\n`;
    text += `## Usage\n`;
    text += `Paste at the end of a session or when outputs start feeling "off". After the agent returns the diagnostic, use the proposed fix as the start of the next turn. This turns evaluation from a human tax into an agent self-loop.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v38 · ${new Date().toISOString()}\n`;

    copyPacket('Agent Quality Diagnostic', text);
  };

  // Day 39: Cost Guard & Action Trace Packet — Kill Silent Cost Explosion & Untraced Action Tax
  const generateCostGuardTrace = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const clientName = focus.client || 'unspecified';

    let text = `# ANGVEY Cost Guard & Action Trace Packet (v39)\n\n`;
    text += `**Purpose:** Kill the Silent Cost Explosion & Untraced Action Tax. Agents burn tokens on retries, verbose loops, unlogged tool calls, or parallel sub-agents. Solopreneurs get surprise bills and cannot audit what actually happened when something fails. This packet forces a structured cost estimate, full action trace, high-cost pattern flags, and a Completion Receipt with residual risks. Inspired by rising agent observability (ClawMetry, production failure modes: retry storms, cost growth nobody owns, green-but-wrong) and evidence-before-claims.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n\n`;
    text += `## Active Locks\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Strict Cost & Trace Protocol (paste into any agent)\n`;
    text += `1. **Cost Band Estimate:** Before starting, estimate Low / Medium / High token cost and why. Prefer the lowest that meets quality.\n`;
    text += `2. **Full Action Trace:** List every tool call, retry, sub-agent, or loop in order with purpose and result. No silent actions.\n`;
    text += `3. **High-Cost Pattern Flags:** Explicitly flag retry storms, verbose re-planning, unlogged parallel work, or research that could have been reused.\n`;
    text += `4. **Completion Receipt Required:** End with:\n`;
    text += `   - Actions taken (count)\n`;
    text += `   - Evidence of success\n`;
    text += `   - Residual risks\n`;
    text += `   - Actual vs estimated cost band\n`;
    text += `5. **Iron Rule:** No claim of done without the receipt and trace. If cost exceeds Medium without justification, stop and recommend a cheaper path.\n\n`;
    text += `## Usage\n`;
    text += `Paste at the end of a session or when claiming done. After the agent returns the trace and receipt, log any high-cost patterns in Memory for future locks. This prevents surprise bills and untraced failures.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v39 · ${new Date().toISOString()}\n`;

    copyPacket('Cost Guard Trace', text);
  };

  // Day 40: Session Handoff & Continuity Packet — Kill Handoff Context Loss & Premature Completion Tax
  const generateSessionHandoff = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-8);
    const evidence = memory.filter(m => m.type === 'evidence' || m.type === 'outcome').slice(-6);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '', progress: 0 };
    const openSummaries = openTasks.slice(0, 4).map(t => `${t.goal}${t.nextAction ? ` \u2192 next: ${t.nextAction}` : ' (no next)'}`).join('\n- ');

    let text = `# ANGVEY Session Handoff & Continuity Packet (v40)\n\n`;
    text += `**Purpose:** Kill the Handoff Context Loss & Premature Completion Tax. Every new agent session or handoff starts with zero memory. Summaries drop causal chains, rejected attempts, implicit constraints, uncertainty, and residual risks. Agents then re-do work, violate locks, or declare done too early. This packet forces a structured, evidence-rich handoff that the next agent must treat as ground truth. Inspired by agent-handoff-protocol, long-running agent failure modes (one-shotting, premature completion), and research showing agents cannot hand over what they have not yet understood.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Progress: ${focus.progress}%\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n`;
    if (openSummaries) text += `- Other open: \n- ${openSummaries}\n`;
    text += `\n## Active Locks & Preferences (must survive handoff)\n`;
    if (locks.length) {
      locks.forEach(l => text += `- [${l.created.slice(0,10)}] ${l.content}\n`);
    } else text += `- None recorded yet.\n`;
    text += `\n## Recent Evidence / Outcomes\n`;
    if (evidence.length) {
      evidence.forEach(e => text += `- ${e.content.slice(0,140)}\n`);
    } else text += `- None yet.\n`;

    text += `\n## Strict Handoff Protocol (paste into current agent before ending session; next agent must obey)\n`;
    text += `1. **Produce Full Handoff Document** in this exact structure before claiming any progress or done:\n`;
    text += `   ### Goal Restated\n`;
    text += `   - Original intent in your words\n`;
    text += `   - Success criteria (what proves it is finished)\n`;
    text += `   ### Work Done + Evidence\n`;
    text += `   - Concrete actions taken and results (commands, diffs, citations)\n`;
    text += `   - What was tried and rejected (negative space)\n`;
    text += `   ### Constraints & Locks\n`;
    text += `   - All active locks restated\n`;
    text += `   - Implicit constraints discovered\n`;
    text += `   ### Residual State\n`;
    text += `   - Open questions / uncertainty signals\n`;
    text += `   - Residual risks (especially irreversible)\n`;
    text += `   - Exact next action with verification step\n`;
    text += `2. **Premature Completion Blocker:** You may not declare the task done unless the handoff shows success criteria fully met with evidence. If incomplete, state remaining work explicitly.\n`;
    text += `3. **Next Agent Instruction:** The receiving agent must treat this handoff as the sole ground truth. Do not re-research completed scopes. Flag any conflict with locks immediately.\n`;
    text += `4. **Iron Rule:** Evidence before claims. No summary without the rejected-attempts and residual-risk sections.\n`;
    text += `5. **Adherence Log:** End with locks restated + one sentence confirming the next agent can resume without loss.\n\n`;
    text += `## Usage\n`;
    text += `At the end of any session (or when switching agents), paste this packet and require the filled handoff. Copy the completed handoff into the next session's first message. This eliminates cold-start rework and premature "done" claims.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v40 · ${new Date().toISOString()}\n`;

    copyPacket('Session Handoff Continuity', text);
  };


  // Day 41: Approval Minimizer & Decision Gate Packet — Kill Escalation Queue & Gate Fatigue Tax
  const generateApprovalMinimizer = () => {
    const locks = memory.filter(m => m.type === 'lock' || m.type === 'preference').slice(-8);
    const focus = topOpen[0] || { goal: 'general client work', client: '', nextAction: '' };
    const irreversible = IRREVERSIBLE_KEYWORDS;

    let text = `# ANGVEY Approval Minimizer & Decision Gate Packet (v41)\n\n`;
    text += `**Purpose:** Kill the Escalation Queue & Gate Fatigue Tax. Agents escalate too many decisions, creating constant approval pings that cause decision fatigue, rubber-stamp approvals, and destroy deep work. Inspired by risk-tiered review guidance (AWS Agentic AI Lens), Anthropic findings that agents spend ~80% of session time waiting on humans, and solopreneur decision-fatigue research. Forces agents to auto-proceed on low-risk, batch only true gates, and structure every escalation with evidence + risk tier.\n\n`;
    text += `## Current Focus Boot\n`;
    text += `- Primary task: ${focus.goal}${focus.client ? ` (client: ${focus.client})` : ''}\n`;
    text += `- Next action: ${focus.nextAction || 'Not set'}\n`;
    text += `- Open threads: ${openTasks.length}\n`;
    text += `- Finish rate: ${finishRate}%\n\n`;
    text += `## Active Locks & Preferences\n`;
    if (locks.length) {
      locks.forEach(l => text += `- ${l.content}\n`);
    } else text += `- None recorded yet. Add hard autonomy rules in Memory.\n`;

    text += `\n## Strict Escalation Protocol (paste into any agent)\n`;
    text += `1. **Autonomy Default:** Proceed without asking on any action that is reversible, low-stakes, internal, or covered by an existing lock/preference. Log the decision and evidence.\n`;
    text += `2. **Risk Tiers (mandatory classification before any escalation):**\n`;
    text += `   - **Auto (no ask):** Read-only, drafts, internal notes, research, reversible file edits, low-cost tool calls.\n`;
    text += `   - **Batch (collect for one review window):** Medium-risk writes that are easily undone, non-customer-facing, or within known patterns.\n`;
    text += `   - **Gate (single explicit ask):** Irreversible actions (send/email/pay/delete/publish/deploy/confirm/charge etc.), external communications, money, legal, or anything matching locks.\n`;
    text += `3. **Escalation Structure (required for every Gate or Batch item):**\n`;
    text += `   - Action proposed (one sentence)\n`;
    text += `   - Risk tier + why\n`;
    text += `   - Evidence / alternatives considered\n`;
    text += `   - Recommended default if no response in 2 hours (safe fallback)\n`;
    text += `   - Exact human check needed (one specific question)\n`;
    text += `4. **Batching Iron Rule:** Collect all Batch items into a single end-of-block summary. Never ping for individual medium items. Max 1-2 Gate escalations per response.\n`;
    text += `5. **No Rubber Stamp:** If you escalate, provide enough context that a 30-second review is sufficient. Never escalate "just to be safe".\n`;
    text += `6. **Completion:** End with escalation count (Auto / Batch / Gate) and residual open gates.\n\n`;
    text += `## Usage\n`;
    text += `Paste at session start or when agents start over-escalating. After review, add successful autonomy patterns as Locks in Memory so future packets inherit them. This protects deep-work windows and prevents decision fatigue.\n\n`;
    text += `---\nGenerated by ANGVEY Finisher v41 · ${new Date().toISOString()}\n`;

    copyPacket('Approval Minimizer', text);
  };

  return (
    <div className="container">
      <h1>ANGVEY Finisher</h1>
      <p className="subtitle">
        Persistent task + memory agent for solopreneurs. Kill context-switch, draft-rework, session-amnesia, judgment-drain, restart-replay, preference-drift, irreversible-action uncertainty, cognitive-load, Verification Tax, Methodology Amnesia / Skill Drift, Manual Research Paste Tax, Parallel Agent Duplicate Work & Conflict Tax, Attention Residue / Unfinished Agent Thread Tax, and now Cross-Client Contamination & Context Rebuild Tax, Agent Quality Regression & Evaluation Tax, Silent Cost Explosion & Untraced Action Tax, Session Handoff Context Loss & Premature Completion Tax, and Escalation Queue & Gate Fatigue Tax.
        One-click packets (including portable SKILL.md, Research Grounding, Parallel Scope Lock, Attention Residue Clearance, Client Context Isolation, Agent Quality Diagnostic, Cost Guard & Action Trace, Session Handoff Continuity, and Approval Minimizer) for any agent.
      </p>

      <div className="card brief">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            Finish rate: {finishRate}% · Open: {topOpen.length} · Memory: {memory.length}
          </div>
          <div>
            <button onClick={exportData} className="secondary">Export</button>
            <button onClick={() => fileRef.current.click()} className="secondary" style={{ marginLeft: '0.5rem' }}>Import</button>
            <input type="file" ref={fileRef} onChange={importData} style={{ display: 'none' }} accept=".json" />
          </div>
        </div>

        {topOpen.length > 0 && (
          <>
            <h3>Daily Brief — What's Next</h3>
            {topOpen.map(t => (
              <div key={t.id} className="step" style={{ marginBottom: '0.75rem' }}>
                <strong>{t.goal}</strong>
                {t.client && <span className="due"> · {t.client}</span>}
                {t.dueDate && <span className={new Date(t.dueDate) < new Date() ? 'due-overdue' : 'due'}> · due {t.dueDate}</span>}
                <span className={`prio prio-${t.priority}`}>{t.priority}</span>
                <div className="progress"><div className="progress-bar" style={{ width: `${t.progress}%` }} /></div>
                <small className="small">{t.nextAction || 'No next action set'}</small>
              </div>
            ))}
          </>
        )}

        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button onClick={generateVerificationBurden}>
            {copied === 'Verification Burden' ? 'Copied!' : 'Verification Burden Packet'}
          </button>
          <button onClick={generateMethodologyLock}>
            {copied === 'Methodology Lock' ? 'Copied!' : 'Methodology Lock (SKILL.md)'}
          </button>
          <button onClick={generateResearchGrounding}>
            {copied === 'Research Grounding' ? 'Copied!' : 'Research Grounding Packet'}
          </button>
          <button onClick={generateParallelScopeLock}>
            {copied === 'Parallel Scope Lock' ? 'Copied!' : 'Parallel Scope Lock Packet'}
          </button>
          <button onClick={generateAttentionResidueClearance}>
            {copied === 'Attention Residue Clearance' ? 'Copied!' : 'Attention Residence Clearance Packet'}
          </button>
          <button onClick={generateClientContextIsolation}>
            {copied === 'Client Context Isolation' ? 'Copied!' : 'Client Context Isolation Packet'}
          </button>
          <button onClick={generateAgentQualityDiagnostic}>
            {copied === 'Agent Quality Diagnostic' ? 'Copied!' : 'Agent Quality Diagnostic Packet'}
          </button>
          <button onClick={generateCostGuardTrace}>
            {copied === 'Cost Guard Trace' ? 'Copied!' : 'Cost Guard & Action Trace Packet'}
          </button>
          <button onClick={generateSessionHandoff}>
            {copied === 'Session Handoff Continuity' ? 'Copied!' : 'Session Handoff & Continuity Packet'}
          </button>
            <button onClick={generateApprovalMinimizer} className="secondary" style={{ marginLeft: '0.5rem' }}>
              Approval Minimizer {copied === 'Approval Minimizer' && '✓'}
            </button>
        </div>
      </div>

      <div className="card">
        <h3>Start / Update Task</h3>
        <input placeholder="Goal / outcome" value={goal} onChange={e => setGoal(e.target.value)} />
        <input placeholder="Client (optional)" value={client} onChange={e => setClient(e.target.value)} />
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        <input placeholder="Tags (comma-separated)" value={tags} onChange={e => setTags(e.target.value)} />
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="normal">Normal</option>
          <option value="low">Low</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="card">
        <h3>Open Tasks</h3>
        {openTasks.length === 0 && <p className="small">No open tasks. Add one above.</p>}
        {openTasks.map(t => (
          <div key={t.id} className="task">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <strong>{t.goal}</strong>
                {t.client && <span className="due"> · {t.client}</span>}
              </div>
              <button className="secondary" onClick={() => deleteTask(t.id)} style={{ padding: '0.3rem 0.6rem' }}>Del</button>
            </div>
            <input
              placeholder="Next action"
              value={t.nextAction}
              onChange={e => updateTask(t.id, { nextAction: e.target.value })}
              style={{ marginTop: '0.5rem' }}
            />
            <input
              type="range" min="0" max="100" value={t.progress}
              onChange={e => updateTask(t.id, { progress: Number(e.target.value) })}
            />
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button className="secondary" onClick={() => updateTask(t.id, { status: 'done' })}>Mark Done</button>
              <button className="secondary" onClick={() => addMemory('evidence', `Evidence for: ${t.goal}`, t.client)}>Add Evidence</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Memory / Locks / Preferences</h3>
        <p className="small">Add locks, preferences, or evidence that packets will surface.</p>
        <input id="mem-content" placeholder="Content (e.g. 'Never send email without client approval')" />
        <select id="mem-type">
          <option value="lock">Lock / Hard Rule</option>
          <option value="preference">Preference</option>
          <option value="evidence">Evidence</option>
          <option value="outcome">Outcome</option>
        </select>
        <button onClick={() => {
          const content = document.getElementById('mem-content').value;
          const type = document.getElementById('mem-type').value;
          addMemory(type, content);
          document.getElementById('mem-content').value = '';
        }}>Add Memory</button>
        <div style={{ marginTop: '1rem' }}>
          {memory.slice(-10).reverse().map(m => (
            <div key={m.id} className="small" style={{ padding: '0.4rem 0', borderBottom: '1px solid #334155' }}>
              <strong>{m.type}</strong>: {m.content.slice(0, 100)} {m.client && `(${m.client})`}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Activity Log</h3>
        <div className="log">
          {log.map((l, i) => (
            <div key={i} className="small">{new Date(l.t).toLocaleString()}: {l.msg}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
