'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v59';
const LEGACY_KEYS = [
  'angvey-finisher-v58', 'angvey-finisher-v57', 'angvey-finisher-v56', 'angvey-finisher-v55', 'angvey-finisher-v54', 'angvey-finisher-v53', 'angvey-finisher-v52', 'angvey-finisher-v51', 'angvey-finisher-v50', 'angvey-finisher-v49', 'angvey-finisher-v48', 'angvey-finisher-v47', 'angvey-finisher-v46', 'angvey-finisher-v45', 'angvey-finisher-v44', 'angvey-finisher-v43', 'angvey-finisher-v42', 'angvey-finisher-v41',
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38',
  'angvey-finisher-v37', 'angvey-finisher-v36', 'angvey-finisher-v35',
  'angvey-finisher-v34', 'angvey-finisher-v33', 'angvey-finisher-v32',
  'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29',
  'angvey-finisher-v28',
];

const defaultState = {
  tasks: [],
  memory: [],
  version: 59,
};

export default function Home() {
  const [state, setState] = useState(defaultState);
  const [newTask, setNewTask] = useState('');
  const [newPrio, setNewPrio] = useState('normal');
  const [newDue, setNewDue] = useState('');
  const [newMemory, setNewMemory] = useState('');
  const [packet, setPacket] = useState('');
  const [copied, setCopied] = useState(false);
  const packetRef = useRef(null);

  useEffect(() => {
    let loaded = null;
    for (const key of [STORAGE_KEY, ...LEGACY_KEYS]) {
      try {
        const raw = localStorage.getItem(key);
        if (raw) {
          loaded = JSON.parse(raw);
          break;
        }
      } catch (e) {}
    }
    if (loaded) {
      setState({
        tasks: loaded.tasks || [],
        memory: loaded.memory || [],
        version: 59,
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addTask = () => {
    if (!newTask.trim()) return;
    setState(s => ({
      ...s,
      tasks: [
        ...s.tasks,
        {
          id: Date.now(),
          text: newTask.trim(),
          prio: newPrio,
          due: newDue || null,
          done: false,
          created: new Date().toISOString(),
        },
      ],
    }));
    setNewTask('');
    setNewDue('');
  };

  const toggleTask = (id) => {
    setState(s => ({
      ...s,
      tasks: s.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t),
    }));
  };

  const deleteTask = (id) => {
    setState(s => ({ ...s, tasks: s.tasks.filter(t => t.id !== id) }));
  };

  const addMemory = () => {
    if (!newMemory.trim()) return;
    setState(s => ({
      ...s,
      memory: [{ id: Date.now(), text: newMemory.trim(), created: new Date().toISOString() }, ...s.memory],
    }));
    setNewMemory('');
  };

  const openTasks = state.tasks.filter(t => !t.done);
  const doneTasks = state.tasks.filter(t => t.done);
  const finishRate = state.tasks.length ? Math.round((doneTasks.length / state.tasks.length) * 100) : 0;

  const generatePacket = (type) => {
    const now = new Date().toISOString();
    let text = '';

    if (type === 'action') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\\n') || '- None';

      text = `# ANGVEY Computer-Use Evidence & Action Grounding Killer Packet (v59)\\n\\n**Purpose:** Kill the Computer-Use Action Grounding / Unverified Mutation / Stale Observation Tax. AI computer-use agents (desktop, browser, terminal) frequently execute clicks, keystrokes, or commands based on stale screenshots or without before/after evidence. This creates silent wrong actions, irreversible mistakes, hard debugging, and false progress on real machines. Force actions to be grounded in fresh observations and receipted with evidence.\\n\\n**Generated:** ${now}\\n\\n## Current State\\nOpen tasks:\\n${taskSummary}\\n\\nActive locks / preferences:\\n${memSummary}\\n\\nFinish rate: ${finishRate}%\\n\\n## Action Grounding Ladder (apply before any mutation)\\n1. Capture a fresh observation: screenshot, accessibility snapshot, or terminal state. Never act on stale views.\\n2. State the intended effect in one sentence and the exact target (element, coordinate, command).\\n3. Execute the minimal action grounded in that observation.\\n4. Immediately re-observe and confirm the expected change occurred. No change = failure, not success.\\n5. Emit a short evidence receipt: "Action [desc] grounded on [obs summary] → verified [result]."\\n\\n## Enforcer Rules\\n1. Reject any action proposal that is not explicitly tied to a current observation.\\n2. Prefer semantic targets (accessibility roles, text) over raw pixels when possible.\\n3. Cap blast radius: isolate sensitive actions, require explicit approval for irreversible ones.\\n4. After every state-changing step, require a verification observation before continuing.\\n5. Combine with False Done Enforcer so computer-use tasks cannot claim completion without evidence receipts.\\n\\n## Protocol\\n1. Session start: load this packet, declare the target machine/environment, load prior action receipts.\\n2. For every computer-use step: walk the ladder, ground, act, re-observe, receipt.\\n3. Default to "unverified mutation = not done". Measure success by verified state changes, not action counts.\\n4. On completion, generate a short evidence summary and store as a memory lock.\\n5. Use with Knowledge Portability and Shipping Enforcer for safe, portable computer-use workflows.\\n\\n## Usage\\nPaste at the start of any computer-use, browser-agent, or desktop automation session. Inspired by plan-act-verify patterns, state-bound actions, and isolated target designs from production computer-use agents (e.g. NOCA-style observation grounding) — without copying any code.\\n\\nlicense: MIT\\nmetadata:\\n  author: ANGVEY Finisher\\n  version: v59\\n  generated: ${now}\\n`;
    } else if (type === 'knowledge') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\\n') || '- None';

      text = `# ANGVEY Knowledge Portability & Unpinned Context Killer Packet (v58)\\n\\n**Purpose:** Kill the Unpinned Knowledge / Context Rebuild / Non-Portable Memory Tax. Solopreneurs and their agents constantly re-paste the same research, client notes, decisions, and constraints because knowledge lives only in ephemeral chat history or agent-internal memory. This creates rebuild overhead, contamination risk, silent drift, and broken handoffs. Force knowledge to be pinned, portable, and receipted.\\n\\n**Generated:** ${now}\\n\\n## Current State\\nOpen tasks:\\n${taskSummary}\\n\\nActive locks / preferences:\\n${memSummary}\\n\\nFinish rate: ${finishRate}%\\n\\n## Portability Ladder (apply before any session)\\n1. Extract lasting knowledge: decisions, client constraints, research conclusions, preferences. Discard one-off chat noise.\\n2. Pin it: assign a short digest (content hash or date+summary) and store as a portable memory lock. Prefer plain markdown over agent-specific stores.\\n3. On session start: load only pinned digests + one-line summaries. Never dump full prior chats.\\n4. When a decision uses pinned knowledge, emit a receipt: "Used pin [digest] for [outcome]."\\n5. After verified use, update or supersede the pin so future sessions stay current.\\n\\n## Enforcer Rules\\n1. Never rely on unpinned chat context for decisions that affect customers, money, or shipping.\\n2. Cap pasted research to the minimum facts that change the outcome. Prefer a pinned summary.\\n3. Prefer portable markdown locks that any agent can read over internal vector stores or session memory.\\n4. On handoff or resume, export the active pins as a short packet so the next agent starts with the same evidence.\\n5. Combine with False Done Enforcer so receipts prove what knowledge was actually used.\\n\\n## Protocol\\n1. Session start: load this packet, list active pins, restate the top task against pinned constraints.\\n2. For every knowledge-dependent action: apply the ladder, emit a receipt, lock the pin if new.\\n3. Default to "unpinned = temporary". Measure success by reduced rebuilds and cleaner handoffs.\\n4. On completion, generate a short pin update note and store as a memory lock.\\n5. Use with Shipping and False Done Enforcers for compounding velocity without context tax.\\n\\n## Usage\\nPaste at the start of any multi-session or multi-agent workflow. Inspired by portable Knowledge Image patterns (pin-by-digest, local-first receipts, verifiable state) from knolo-style frameworks, applied as a lightweight protocol for solopreneurs — without copying any code.\\n\\nlicense: MIT\\nmetadata:\\n  author: ANGVEY Finisher\\n  version: v58\\n  generated: ${now}\\n`;
    } else if (type === 'falsedone') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\\n') || '- None';

      text = `# ANGVEY False Done Enforcer & Premature Completion Killer Packet (v57)\\n\\n**Purpose:** Kill the False Done / Premature Completion Claim Tax. AI agents frequently declare a task "done" after generating code, edits, or actions without producing verifiable evidence that the acceptance criteria are met. Solopreneurs then re-check, fix silent failures, or ship incomplete work. Force evidence before any completion claim.\\n\\n**Generated:** ${now}\\n\\n## Current State\\nOpen tasks:\\n${taskSummary}\\n\\nActive locks / preferences:\\n${memSummary}\\n\\nFinish rate: ${finishRate}%\\n\\n## Completion Ladder (apply before claiming done)\\n1. Restate the observable acceptance criteria in one sentence. What would a real user or test see if this is finished?\\n2. Produce concrete evidence: run the happy path, show output, diff, test result, or screenshot description. No evidence = not done.\\n3. Check the three most likely failure modes or edge cases. If any fail, fix or explicitly defer with a memory lock.\\n4. Confirm no silent regressions on previously working paths.\\n5. Only then output "Done: [criteria] verified by [evidence summary]."\\n\\n## Enforcer Rules\\n1. Never use the word "done", "complete", or "finished" until the ladder is walked and evidence is shown.\\n2. Prefer a short verification script or command over narrative claims.\\n3. If criteria are vague, stop and ask for one measurable outcome before continuing.\\n4. After verified completion, lock it: "Verified done for [task]. Deferred: [list]."\\n5. Combine with Shipping Enforcer so verified-done items can ship immediately.\\n\\n## Protocol\\n1. Session start: load this packet, restate criteria for the top open task, load prior verification locks.\\n2. For every sub-task: apply the ladder out loud before any completion language.\\n3. Default to "not done" until evidence exists. Measure success by verified outcomes, not claims.\\n4. On verified completion, generate a short evidence note and store as a memory lock.\\n5. Use with Minimalism and Shipping Enforcer for compounding velocity without false progress.\\n\\n## Usage\\nPaste at the start of any building, coding, or agent session. Inspired by production failure modes where agents claim completion without checks, Freehand-style self-managed verification, and observed solopreneur rework patterns — without copying any code.\\n\\nlicense: MIT\\nmetadata:\\n  author: ANGVEY Finisher\\n  version: v57\\n  generated: ${now}\\n`;
    } else if (type === 'shipping') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\\n') || '- None';

      text = `# ANGVEY Shipping Enforcer & Perfectionism Killer Packet (v56)\\n\\n**Purpose:** Kill the Perfectionism / Never-Ship / Polish-Over-Progress Tax. AI agents and solopreneurs using them generate endless motion (edge cases, polish, docs, speculative features) while delaying the moment something is actually usable or chargeable. This creates revenue delay, opportunity cost, and progress mirage. Force a hard ship bias.\\n\\n**Generated:** ${now}\\n\\n## Current State\\nOpen tasks:\\n${taskSummary}\\n\\nActive locks / preferences:\\n${memSummary}\\n\\nFinish rate: ${finishRate}%\\n\\n## Shipping Ladder (apply before any further work)\\n1. Does a paying customer exist who would accept the current state today? → Yes: ship it now.\\n2. What is the single smallest change that makes it chargeable / usable by a real person? → Do only that.\\n3. Is this polish, an edge case, a doc, or a "nice to have"? → Defer or delete it.\\n4. Does it already work for the happy path of the core job? → Stop and ship.\\n5. Only then consider non-blocking improvements, and time-box them to <20% of the session.\\n\\n## Enforcer Rules\\n1. At session start, declare the ship criteria: "This is done when [specific observable outcome a customer can pay for or use]."\\n2. Cap polish and non-core work. Any suggestion that does not move the ship criteria must be explicitly rejected or deferred to a memory lock.\\n3. Require a "what we are NOT building" list before implementing anything new.\\n4. After shipping, lock the decision: "Shipped vX. Next polish only if revenue or clear user signal appears."\\n5. Measure success by shipped outcomes and money in, not by lines written or features added. Combine with Minimalism Enforcer.\\n\\n## Protocol\\n1. Session start: load this packet, state ship criteria out loud, load any prior shipping locks.\\n2. For every proposed change: apply the ladder. If it fails the first three rungs, delete the idea.\\n3. Prefer "good enough to charge" over "perfect". Default to shipping the happy path.\\n4. On completion, generate a short "shipped + deferred" note and store as a memory lock.\\n5. Use with Minimalism Enforcer and Decision Architecture for compounding velocity.\\n\\n## Usage\\nPaste at the start of any building or coding-agent session. Inspired by YAGNI / least-code agent patterns (Ponytail-style ladders) applied to shipping bias, plus observed solopreneur failure modes of endless refinement — without copying any code.\\n\\nlicense: MIT\\nmetadata:\\n  author: ANGVEY Finisher\\n  version: v56\\n  generated: ${now}\\n`;
    } else if (type === 'minimalism') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\\n') || '- None';

      text = `# ANGVEY Minimalism Enforcer & Code Bloat Killer Packet (v55)\\n\\n**Purpose:** Kill the Code Bloat / Speculative Implementation / Over-engineering Tax. Coding agents write 2–5× more code than needed: unused abstractions, speculative features, custom reimplementations of stdlib/platform capabilities, and future-proofing that never pays off. This creates maintenance debt, higher future token costs, and more bugs for solopreneurs.\\n\\n**Generated:** ${now}\\n\\n## Current State\\nOpen tasks:\\n${taskSummary}\\n\\nActive locks / preferences:\\n${memSummary}\\n\\nFinish rate: ${finishRate}%\\n\\n## Minimalism Ladder (apply before writing any code)\\n1. Does this need to exist? → No: skip it entirely (YAGNI).\\n2. Does the standard library or language already do it? → Use it.\\n3. Does the platform/native feature do it? → Use it (e.g. input type=date, CSS, browser APIs).\\n4. Does an already-installed dependency do it? → Reuse it.\\n5. Only then write the smallest code that works. Prefer one line over a component, a function over a class, deletion over addition.\\n\\n## Enforcer Rules\\n1. Before any implementation, state the ladder rung used and why lower rungs failed.\\n2. Cap new code at the minimum lines that satisfy the acceptance criteria. Delete speculative helpers immediately.\\n3. After shipping, run a review pass that removes any unused exports, dead branches, or premature abstractions.\\n4. Lock successful minimal patterns into memory so future sessions start from the lean version.\\n5. If a proposed solution exceeds 2× the size of a reference minimal implementation, force a rewrite from the ladder.\\n\\n## Protocol\\n1. Session start: declare the minimalism policy and load any prior lean locks.\\n2. For every coding task: apply the ladder out loud, then implement only the surviving path.\\n3. Prefer deletion and reuse over addition. Measure success by lines removed or avoided.\\n4. On completion, generate a short "what we did not build" note and store as a memory lock.\\n5. Combine with Token Budget and Skill Debloater for compounding savings.\\n\\n## Usage\\nPaste at the start of any coding-agent session. Inspired by YAGNI-first ladder patterns (e.g. Ponytail-style reuse-first rules) and production observations of agent-generated bloat — without copying any code.\\n\\nlicense: MIT\\nmetadata:\\n  author: ANGVEY Finisher\\n  version: v55\\n  generated: ${now}\\n`;
    } else if (type === 'skill') {
      text = `# ANGVEY Skill Debloater & Collision Shield Packet (v53)\\n\\n**Purpose:** Kill the Skill Bloat / Skill Collision / Prompt Bloat Tax.\\n\\n**Generated:** ${now}\\n\\nOpen tasks:\\n${openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None'}\\n\\nMemory:\\n${state.memory.slice(0,5).map(m => `- ${m.text}`).join('\\n') || '- None'}\\n\\nRules: max 7 active skills, progressive disclosure, collision locks, actionable-only extraction.\\n\\nGenerated: ${now}\\n`;
    } else if (type === 'compressor') {
      text = `# ANGVEY Context Compressor & Tool Output Shield Packet (v52)\\n\\n**Purpose:** Kill the Tool Output Flood / Context Pollution Tax.\\n\\nGenerated: ${now}\\n\\nCompress tool outputs to key facts only. Shield the context window.\\n`;
    } else if (type === 'decision') {
      text = `# ANGVEY Decision Architecture & Micro-Decision Killer Packet (v51)\\n\\n**Purpose:** Kill Decision Fatigue / Priority Paralysis Tax. Tier decisions, recommend exactly one next action, lock memory.\\n\\nGenerated: ${now}\\n`;
    } else if (type === 'interrupt') {
      text = `# ANGVEY Interrupt Shield & Escalation Filter Packet (v50)\\n\\n**Purpose:** Kill Interrupt / Escalation Fatigue Tax. Batch low-value pings, filter escalations.\\n\\nGenerated: ${now}\\n`;
    } else if (type === 'supervision') {
      text = `# ANGVEY Supervision Budget & Brain Fry Preventer Packet (v49)\\n\\n**Purpose:** Kill Supervision Tax / AI Brain Fry. Cap concurrent agents, fixed review windows.\\n\\nGenerated: ${now}\\n`;
    } else {
      text = `# ANGVEY Daily Brief Packet\\n\\nFocus today: Apply Computer-Use Evidence & Action Grounding first, then Knowledge Portability.\\n\\nOpen tasks:\\n${openTasks.slice(0, 5).map(t => `- [${t.prio}] ${t.text}`).join('\\n') || '- None'}\\n\\nMemory locks:\\n${state.memory.slice(0,5).map(m => `- ${m.text}`).join('\\n') || '- None'}\\n\\nFinish rate: ${finishRate}%\\n\\nGenerated: ${now}\\n`;
    }

    setPacket(text);
    setCopied(false);
    if (packetRef.current) {
      setTimeout(() => packetRef.current.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };

  const copyPacket = () => {
    navigator.clipboard.writeText(packet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <h1>ANGVEY Finisher</h1>
      <p className="subtitle">Persistent task + memory agent for solopreneurs. Kill context rebuilds, interrupt tax, verification tax, methodology drift, parallel conflicts, attention residue, client contamination, quality regression, cost explosions, handoff loss, escalation queues, context rot, fleet coordination, silent action, structure drift, prompt bloat, Parallel Outcome Reconciliation Tax, Progress Mirage, Supervision Tax, Interrupt / Escalation Fatigue Tax, Decision Fatigue / Priority Paralysis Tax, Tool Output Flood / Context Pollution Tax, Skill Bloat / Collision Tax, Code Bloat / Speculative Implementation Tax, Perfectionism / Never-Ship / Polish-Over-Progress Tax, False Done / Premature Completion Claim Tax, Unpinned Knowledge / Context Rebuild / Non-Portable Memory Tax, and now Computer-Use Action Grounding / Unverified Mutation / Stale Observation Tax.</p>

      <div className="card">
        <h2>Daily Brief · One-click packets</h2>
        <button onClick={() => generatePacket('action')}>Computer-Use Evidence & Action Grounding Killer (v59)</button>
        <button onClick={() => generatePacket('knowledge')} className="secondary" style={{ marginLeft: '0.5rem' }}>Knowledge Portability (v58)</button>
        <button onClick={() => generatePacket('falsedone')} className="secondary" style={{ marginLeft: '0.5rem' }}>False Done Enforcer (v57)</button>
        <button onClick={() => generatePacket('shipping')} className="secondary" style={{ marginLeft: '0.5rem' }}>Shipping Enforcer (v56)</button>
        <button onClick={() => generatePacket('minimalism')} className="secondary" style={{ marginLeft: '0.5rem' }}>Minimalism Enforcer (v55)</button>
        <button onClick={() => generatePacket('skill')} className="secondary" style={{ marginLeft: '0.5rem' }}>Skill Debloater (v53)</button>
        <button onClick={() => generatePacket('compressor')} className="secondary" style={{ marginLeft: '0.5rem' }}>Context Compressor (v52)</button>
        <button onClick={() => generatePacket('decision')} className="secondary" style={{ marginLeft: '0.5rem' }}>Decision Architecture (v51)</button>
        <button onClick={() => generatePacket('interrupt')} className="secondary" style={{ marginLeft: '0.5rem' }}>Interrupt Shield (v50)</button>
        <button onClick={() => generatePacket('supervision')} className="secondary" style={{ marginLeft: '0.5rem' }}>Supervision Budget (v49)</button>
        <button onClick={() => generatePacket('daily')} className="secondary" style={{ marginLeft: '0.5rem' }}>Daily Brief</button>
      </div>

      {packet && (
        <div className="card" ref={packetRef}>
          <h3>Generated Packet</h3>
          <textarea value={packet} readOnly rows={16} />
          <button onClick={copyPacket}>{copied ? 'Copied!' : 'Copy Packet'}</button>
        </div>
      )}

      <div className="card">
        <h2>Open Tasks ({openTasks.length})</h2>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Add a task to finish..."
            value={newTask}
            onChange={e => setNewTask(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            style={{ flex: 1 }}
          />
          <select value={newPrio} onChange={e => setNewPrio(e.target.value)} style={{ width: 'auto' }}>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
          <input type="date" value={newDue} onChange={e => setNewDue(e.target.value)} style={{ width: 'auto' }} />
          <button onClick={addTask}>Add</button>
        </div>
        {openTasks.length === 0 && <p className="small">No open tasks. Add one or generate a packet.</p>}
        {openTasks.map(t => (
          <div key={t.id} className="step pending">
            <input type="checkbox" onChange={() => toggleTask(t.id)} style={{ width: 'auto', marginRight: '0.5rem' }} />
            {t.text}
            <span className={`prio prio-${t.prio}`}>{t.prio}</span>
            {t.due && <span className={new Date(t.due) < new Date() ? 'due-overdue' : 'due'}>{t.due}</span>}
            <button onClick={() => deleteTask(t.id)} className="secondary" style={{ marginLeft: '1rem', padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>×</button>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Memory / Locks / Preferences</h2>
        <textarea
          placeholder="Add a lasting constraint, preference, decision, or client note..."
          value={newMemory}
          onChange={e => setNewMemory(e.target.value)}
          rows={3}
        />
        <button onClick={addMemory}>Add Memory</button>
        {state.memory.map(m => (
          <div key={m.id} className="step" style={{ marginTop: '0.5rem' }}>
            {m.text}
            <span className="small"> · {new Date(m.created).toLocaleDateString()}</span>
          </div>
        ))}
      </div>

      {doneTasks.length > 0 && (
        <div className="card">
          <h2>Completed ({doneTasks.length})</h2>
          {doneTasks.slice(0, 10).map(t => (
            <div key={t.id} className="step done">
              <input type="checkbox" checked onChange={() => toggleTask(t.id)} style={{ width: 'auto', marginRight: '0.5rem' }} />
              {t.text}
            </div>
          ))}
        </div>
      )}

      <p className="small" style={{ marginTop: '2rem', textAlign: 'center' }}>
        ANGVEY Core · Day 59 · Zero-dependency · Local-first · MIT
      </p>
    </div>
  );
}
