'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v53';
const LEGACY_KEYS = [
  'angvey-finisher-v52', 'angvey-finisher-v51', 'angvey-finisher-v50', 'angvey-finisher-v49', 'angvey-finisher-v48', 'angvey-finisher-v47', 'angvey-finisher-v46', 'angvey-finisher-v45', 'angvey-finisher-v44', 'angvey-finisher-v43', 'angvey-finisher-v42', 'angvey-finisher-v41',
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38',
  'angvey-finisher-v37', 'angvey-finisher-v36', 'angvey-finisher-v35',
  'angvey-finisher-v34', 'angvey-finisher-v33', 'angvey-finisher-v32',
  'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29',
  'angvey-finisher-v28',
];

const defaultState = {
  tasks: [],
  memory: [],
  version: 53,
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
        version: 53,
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

    if (type === 'skill') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';

      text = `# ANGVEY Skill Debloater & Collision Shield Packet (v53)\n\n**Purpose:** Kill the Skill Bloat / Skill Collision / Prompt Bloat Tax. Agents load dozens of skills, inject non-actionable body text and examples, suffer description collisions that degrade selection accuracy, and experience skill takeover (one skill's rules fully followed, the other's dropped) when same-job skills are both active. Force shortlists, progressive disclosure, actionable-only extraction, and collision locks so the agent stays focused and cheap.\n\n**Generated:** ${now}\n\n## Current State\nOpen tasks:\n${taskSummary}\n\nActive locks / preferences:\n${memSummary}\n\nFinish rate: ${finishRate}%\n\n## Skill Debloat & Collision Rules\n1. Maintain an active skill shortlist of max 7. All others are dormant; load descriptions only, never bodies until selected.\n2. On skill selection, extract and inject only the actionable core rules (ignore background, examples, templates unless explicitly needed). Prefer merged or priority-locked versions for same-job skills.\n3. Detect collision risk: if two skills cover the same job, load only the higher-priority one or a pre-merged lock. Never both raw.\n4. After resolving a collision or preference, write a memory lock that permanently prioritizes one skill or a fused rule set.\n5. If total skill-related tokens exceed 15% of context budget, force a debloat pass: unload inactive bodies and compress remaining to rules only.\n\n## Debloat Protocol\n1. Session start: declare the active shortlist (from memory locks + current task fit) and collision policy.\n2. Agents route skill invocation through progressive disclosure: description for routing, body rules only on use, full original on demand via key.\n3. Prefer skills that have been previously locked or scored high on task fit. Discard low-signal skills from the shortlist.\n4. On any detected takeover or conflict, halt, apply priority lock, and update memory.\n5. End of session: lock the winning skill preferences for future runs.\n\n## Usage\nPaste at the start of any session using multiple skills or agent harnesses with skill systems. Combine with Context Compressor (v52) to keep tool outputs lean and Decision Architecture (v51) to reduce choice surface. Inspired by SkillReducer debloating (non-actionable content removal), skill-clash empirical results (takeover reduced by merged examples), and progressive disclosure patterns — without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v53\n  generated: ${now}\n`;
    } else if (type === 'compressor') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';

      text = `# ANGVEY Context Compressor & Tool Output Shield Packet (v52)\n\n**Purpose:** Kill the Tool Output Flood / Context Pollution Tax. Agents dump raw tool results, logs, file contents, and intermediate data into the context window, causing rapid rot, token waste, cost explosions, and forced restarts. Force strict summarization, progressive disclosure, and signal-only injection so the window stays lean and usable.\n\n**Generated:** ${now}\n\n## Current State\nOpen tasks:\n${taskSummary}\n\nActive locks / preferences:\n${memSummary}\n\nFinish rate: ${finishRate}%\n\n## Tool Output Shield Rules\n1. Never inject raw tool output > 500 tokens into the main context. Summarize or index it first.\n2. Prefer progressive disclosure: agent receives a 1-3 sentence signal summary + a retrieval key. Full content stays in local index or memory lock.\n3. On any large result (logs, JSON arrays, file trees, search hits), keep only anomalies, errors, boundaries, and the exact answer needed. Discard boilerplate.\n4. After every tool cycle, write a memory lock of the key fact extracted so future turns do not re-fetch.\n5. If context exceeds 60% of window, force a compression pass before continuing.\n\n## Compression Protocol\n1. Session start: declare current context budget and active compression rules.\n2. Agents must route large tool calls through a summarizer or local index (inspired by context-mode sandbox + FTS patterns and Headroom-style content-aware crushers).\n3. Present only the compressed signal to the main reasoning loop.\n4. On demand, retrieve full original via key (never auto-dump).\n5. Update memory with extracted facts to permanently reduce future tool volume.\n\n## Usage\nPaste at the start of any session involving file reads, shell, search, or multi-tool agents. Combine with Decision Architecture (v51) to keep choice surface small and Interrupt Shield (v50) to batch noise. Inspired by trending context-mode (sandbox + SQLite index, 99% fewer bytes) and Headroom (content-aware compression of tool outputs, 20-95% token savings) patterns — without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v52\n  generated: ${now}\n`;
    } else if (type === 'decision') {
      const high = openTasks.filter(t => t.prio === 'high').slice(0, 3);
      const taskSummary = openTasks.slice(0, 5).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';
      const suggestedNext = high[0] || openTasks[0] || { text: 'No open tasks — lock current memory and end session.' };

      text = `# ANGVEY Decision Architecture & Micro-Decision Killer Packet (v51)\n\n**Purpose:** Kill the Decision Fatigue / Priority Paralysis / Micro-Decision Tax. After interrupts are shielded and supervision is budgeted, solopreneurs still drown in micro-choices: which of the open tasks to do next, which agent option to pick, whether to switch contexts. Force a strict decision tier system and a single recommended next action so the human only decides irreversible high-stakes items.\n\n**Generated:** ${now}\n\n## Current State\nOpen tasks:\n${taskSummary}\n\nActive locks / preferences:\n${memSummary}\n\nFinish rate: ${finishRate}%\n\n## Decision Tiers (enforce these)\n**Tier 0 — Auto / Silent (no human):** Reversible, low-cost, covered by existing memory locks or Progress Evidence. Agents continue without asking.\n\n**Tier 1 — Batched (review window only):** Medium impact, reversible with low cost. Queue and surface only at fixed review windows (max 3 items).\n\n**Tier 2 — Human Decision Required:** Irreversible, high-cost (money, reputation, client-facing, legal), or blocks the single highest-priority task and cannot be resolved from memory. Only these reach the human outside review windows.\n\n## Micro-Decision Killer Rules\n1. At any moment there is exactly one recommended next action. Everything else is parked.\n2. Recommended next (based on current priorities and locks): **${suggestedNext.text}**\n3. Agents must not generate more than one alternative for any Tier 2 decision.\n4. After any human decision, write a memory lock that turns the same class of question into Tier 0 or Tier 1 forever.\n5. If two or more tasks compete for attention, the one with the earliest due date or highest explicit priority wins; do not re-debate.\n\n## Protocol\n1. Session start: declare the single recommended next action and current decision tier scope.\n2. Agents operate inside Tier 0/1 silently. Any potential decision is scored against the tiers before escalating.\n3. At review window, present at most one Tier 2 item + the batched Tier 1 list.\n4. Human only touches Tier 2. Everything else is either auto-handled or deferred with a lock.\n5. Update memory so future sessions inherit the reduced decision surface.\n\n## Usage\nPaste at the start of any session where multiple open tasks or agent options create choice overload. Combine with Interrupt Shield (v50) for batching and Supervision Budget (v49) for concurrent limits. Inspired by decision-tier architectures, priority-queue patterns in agent harnesses (context-mode / FreeHand minimalism), and published decision-fatigue research for solo founders — without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v51\n  generated: ${now}\n`;
    } else if (type === 'interrupt') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';

      text = `# ANGVEY Interrupt Shield & Escalation Filter Packet (v50)\n\n**Purpose:** Kill the Interrupt / Escalation Fatigue Tax. Even with supervision budgets, agents still generate constant low-value pings, status checks, and "should I?" questions that destroy deep work. Force strict batching, true-blocker criteria only, and silent continuation inside locked scopes.\n\n**Generated:** ${now}\n\n## Current Focus\nOpen tasks:\n${taskSummary}\n\nActive locks / preferences:\n${memSummary}\n\n## True-Blocker Criteria (only these may interrupt)\nAn item is a true blocker only if it is:\n1. Irreversible or high-cost (money, reputation, client-facing, legal)\n2. Blocking the single highest-priority open task right now\n3. Cannot be resolved from existing memory locks or Progress Evidence Locks\n4. Requires a human decision that cannot wait for the next scheduled review window\n\nEverything else is noise and must be batched.\n\n## Interrupt Shield Rules\n1. During deep-work blocks: zero interrupts. Queue all non-blockers silently.\n2. Outside blocks: batch non-critical items and surface them only at the next fixed review window (every 45–90 min).\n3. Any interrupt must include: evidence of why it is a true blocker, the exact decision needed, and the reversible option if available.\n4. After handling, write a memory lock so the same class of question never escalates again.\n5. Agents with two consecutive clean evidence locks may continue silently on reversible steps.\n\n## Protocol\n1. At session start, declare the current deep-work block status and next review window.\n2. Agents continue within locked scope and existing evidence locks without pinging.\n3. On any potential interrupt, score against the true-blocker criteria. If not met, queue it.\n4. At review window, present the batched queue as a single compact list (max 5 items).\n5. Update memory with new locks that reduce future escalations.\n\n## Usage\nPaste at the start of any multi-agent or long-running session. Combine with Supervision Budget for concurrent caps and Progress Evidence Lock for autonomy graduation. Inspired by context-mode noise reduction patterns and attention-tax / decision-queue research without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v50\n  generated: ${now}\n`;
    } else if (type === 'supervision') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';

      text = `# ANGVEY Supervision Budget & Brain Fry Preventer Packet (v49)\n\n**Purpose:** Kill the Supervision Tax / AI Brain Fry. Cap concurrent agents at 3, schedule fixed review windows, graduate autonomy via evidence locks.\n\n**Generated:** ${now}\n\nOpen tasks:\n${taskSummary}\n\nMemory:\n${memSummary}\n\nHard rules: max 3 concurrent, non-interruptible deep-work blocks, fixed review windows, graduated autonomy.\n\nlicense: MIT\nversion: v49\n`;
    } else if (type === 'daily') {
      text = `# ANGVEY Daily Brief\n\nOpen: ${openTasks.length} | Done: ${doneTasks.length} | Finish rate: ${finishRate}%\n\nTop open:\n${openTasks.slice(0,5).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None'}\n\nMemory:\n${state.memory.slice(0,5).map(m => `- ${m.text}`).join('\n') || '- None'}\n\nGenerated: ${now}\n`;
    } else {
      text = `# ANGVEY Packet (${type})\n\nUse the Skill Debloater packet for today's focus. Full prior packets remain available in history.\n\nGenerated: ${now}\n`;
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
      <p className="subtitle">Persistent task + memory agent for solopreneurs. Kill context rebuilds, interrupt tax, verification tax, methodology drift, parallel conflicts, attention residue, client contamination, quality regression, cost explosions, handoff loss, escalation queues, context rot, fleet coordination, silent action, structure drift, prompt bloat, Parallel Outcome Reconciliation Tax, Progress Mirage, Supervision Tax, Interrupt / Escalation Fatigue Tax, Decision Fatigue / Priority Paralysis Tax, Tool Output Flood / Context Pollution Tax, and now Skill Bloat / Collision Tax.</p>

      <div className="card">
        <h2>Daily Brief · One-click packets</h2>
        <button onClick={() => generatePacket('skill')}>Skill Debloater & Collision Shield (v53)</button>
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
        <h2>Open Tasks</h2>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <input
            placeholder="Add a concrete next action..."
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
        ANGVEY Core · Day 53 · Zero-dependency · Local-first · MIT
      </p>
    </div>
  );
}
