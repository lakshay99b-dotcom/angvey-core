'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v45';
const LEGACY_KEYS = [
  'angvey-finisher-v44', 'angvey-finisher-v43', 'angvey-finisher-v42', 'angvey-finisher-v41',
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38',
  'angvey-finisher-v37', 'angvey-finisher-v36', 'angvey-finisher-v35',
  'angvey-finisher-v34', 'angvey-finisher-v33', 'angvey-finisher-v32',
  'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29',
  'angvey-finisher-v28',
];

const defaultState = {
  tasks: [],
  memory: [],
  version: 45,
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
        version: 45,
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

    if (type === 'icm') {
      const stages = openTasks.slice(0, 6).map((t, i) => {
        const num = String(i + 1).padStart(2, '0');
        const slug = t.text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'stage';
        return { num, slug, text: t.text, prio: t.prio };
      });

      const stageList = stages.length
        ? stages.map(s => `- ${s.num}-${s.slug}/ — ${s.text} [${s.prio}]`).join('\n')
        : '- 01-define/ — Define the next concrete outcome\n- 02-execute/ — Do the work\n- 03-verify/ — Check against acceptance criteria';

      const stageScaffold = stages.length
        ? stages.map(s => `
## ${s.num}-${s.slug}/
CONTEXT.md:
# ${s.text}
Purpose: Complete this stage and produce the required artifact.
Acceptance: [define clear done criteria]
Inputs from prior stage: [list]
Outputs: [files or decisions]

CHECK.md:
- [ ] Artifact exists and matches acceptance
- [ ] No side effects outside this folder
- [ ] Handoff note written for next stage
`).join('\n')
        : `
## 01-define/
CONTEXT.md:
# Define next outcome
Purpose: Turn the current open work into a clear, staged plan.

CHECK.md:
- [ ] Outcome and acceptance criteria written
`;

      text = `# ANGVEY ICM Workspace Architect Packet (v45)\n\n**Purpose:** Kill the Structure Drift & Workspace Chaos Tax. Agents and sessions constantly invent new folder layouts, stages, and state files. Force a durable, human-readable workspace architecture where folder structure *is* the agent architecture. One agent reading the right files at the right moment replaces ad-hoc orchestration.\n\n**Generated:** ${now}\n\n## Invariants (do not break)\n1. One folder, one job. Numbered stages carry sequence.\n2. Small stable root AGENTS.md routes only — never holds content.\n3. State lives in plain markdown files inside stages. Humans and agents can open any folder and see status.\n4. Prefer extending this structure over creating parallel ones.\n5. Before creating any new top-level folder, check this packet and existing stages.\n\n## Recommended Scaffold (create or align to this)\n\nAGENTS.md (root — routing only):\n# Workspace Router\nOpen stages:\n${stageList}\n\nRules:\n- Read the relevant stage's CONTEXT.md before acting.\n- Write outputs only inside the current stage folder.\n- On completion, update CHECK.md and leave a one-line handoff.\n- Never invent a new top-level structure without explicit human approval.\n\nMemory / locks to respect:\n${state.memory.slice(0, 8).map(m => `- ${m.text}`).join('\n') || '- None'}\n\n${stageScaffold}\n\n## Protocol\n1. At session start, list existing folders and map them to the stages above.\n2. If structure is missing or drifted, create the numbered folders and CONTEXT.md / CHECK.md files first.\n3. Work only inside the current stage. Declare the stage in the first response.\n4. On stage completion, mark CHECK.md and move to the next numbered stage.\n5. Update memory with any new structural decisions.\n\n## Usage\nPaste at the start of any agent session that will touch files or produce artifacts (coding agents, research agents, personal agents with computer access). Combine with Fleet Coordination when multiple agents share the workspace and Action Audit before irreversible changes.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v45\n  generated: ${now}\n`;
    } else if (type === 'audit') {
      text = `# ANGVEY Action Audit & Reversibility Packet (v44)\n\n**Purpose:** Kill the Silent Action & Irreversible Mistake Tax. As agents gain real-world action capability (Nod-style personal agents with computers/browsers, fleet agents sending emails/APIs, browser-use tools), force explicit audit trails, pre-action risk scoring, and built-in reversibility protocols. Prevent silent mistakes that compound without over-approving every step.\n\n**Generated:** ${now}\n\n## Current State Snapshot\nOpen tasks:\n${openTasks.map(t => `- [${t.prio}] ${t.text}${t.due ? ' (due ' + t.due + ')' : ''}`).join('\n') || '- None'}\n\nMemory / constraints / preferences:\n${state.memory.slice(0, 10).map(m => `- ${m.text}`).join('\n') || '- None'}\n\n## Pre-Action Risk Protocol\nBefore any external action (send, modify, delete, purchase, book, post, call API):\n1. Score risk 1-10: irreversible? high cost? client-facing? affects money/reputation?\n2. If score >=7, STOP and request explicit human approval with evidence.\n3. If 4-6, log assumption + produce reversible plan first.\n4. If <=3, proceed but emit full audit entry.\n\n## Mandatory Audit Entry (emit after every action)\n- Action taken: [exact description]\n- Timestamp: [ISO]\n- Risk score: [N]\n- Inputs used: [list]\n- Expected outcome: [one sentence]\n- Reversibility: [how to undo in <60s, or "irreversible"]\n- Evidence: [link, ID, or paste]\n\n## Reversibility Rules\n- Prefer actions with undo windows (draft emails, soft deletes, staged changes).\n- Always create a reverse plan before irreversible steps.\n- After action, immediately log the undo command or steps in memory.\n- Never chain irreversible actions without intermediate audit.\n\n## Usage\nPaste at the start of any agent session that can take real actions (Nod, browser agents, API tools, fleets). Combine with Approval Minimizer for gate rules and Cost Guard for spend limits. Update memory with new locks after significant actions.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v44\n  generated: ${now}\n`;
    } else if (type === 'fleet') {
      text = `# ANGVEY Fleet Coordination & Conflict Preventer Packet (v43)\n\n**Purpose:** Kill the Fleet Coordination & Conflict Tax. When running parallel agents (Orca-style fleets, multi-tool workflows, or sequential agents across days), prevent duplicate work, scope collisions, incompatible outputs, and constant monitoring overhead.\n\n**Generated:** ${now}\n\n## Ownership Locks\n- Primary owner agent for this workstream: [ASSIGN]\n- Forbidden overlapping scopes: [LIST]\n- Shared resources that require explicit handoff: [LIST]\n\n## Scope Definition\nCurrent open tasks:\n${openTasks.map(t => `- [${t.prio}] ${t.text}${t.due ? ' (due ' + t.due + ')' : ''}`).join('\n') || '- None'}\n\nMemory / constraints:\n${state.memory.slice(0, 8).map(m => `- ${m.text}`).join('\n') || '- None'}\n\n## Coordination Protocol\n1. Before starting any work, declare your exclusive scope in one sentence.\n2. If any overlap is detected with existing locks, STOP and request reassignment.\n3. Produce only artifacts within your locked scope. No side effects outside it.\n4. On completion, emit a short handoff note: what was done, what is locked next, what must not be touched.\n5. Never overwrite another agent's output without explicit unlock.\n\n## Conflict Prevention Rules\n- No two agents may touch the same file, client, or research topic without a written handoff.\n- Duplicate research is forbidden; check existing memory first.\n- Output must be compatible with prior locked decisions.\n- Escalation only for true blockers, not routine coordination.\n\n## Usage\nPaste this packet at the start of every agent session in a fleet. Update locks as work progresses. Combine with Context Rot Checkpoint for long sessions.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v43\n  generated: ${now}\n`;
    } else if (type === 'rot') {
      text = `# ANGVEY Context Rot Checkpoint Packet (v42)\n\n**Purpose:** Force high-signal checkpoint and fresh session to kill Context Rot.\n\n**Boot view of current state:**\nOpen: ${openTasks.length} | Done: ${doneTasks.length} | Finish rate: ${finishRate}%\n\nLocks & decisions:\n${state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None'}\n\n**Rot score protocol:** Rate current session 1-10 on repetition, ignored instructions, false confidence. If >6, mandatory fresh session.\n\n**Fresh-session mandate:** Start a new conversation. Paste only this checkpoint + the exact next task. Do not continue the old thread.\n\nGenerated: ${now}\n`;
    } else if (type === 'approval') {
      text = `# ANGVEY Approval Minimizer & Decision Gate Packet (v41)\n\n**Purpose:** Kill Escalation Queue & Gate Fatigue. Agents escalate too many decisions.\n\nRules:\n- Only escalate irreversible, high-cost, or client-facing decisions.\n- For all else, decide within locked preferences and log the assumption.\n- Default to action with reversible steps.\n\nCurrent open:\n${openTasks.map(t => `- ${t.text}`).join('\n') || '- None'}\n\nGenerated: ${now}\n`;
    } else {
      text = `# ANGVEY Daily Brief Packet\n\nOpen tasks (${openTasks.length}):\n${openTasks.map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None'}\n\nMemory:\n${state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None'}\n\nFinish rate: ${finishRate}%\n\nGenerated: ${now}\n`;
    }

    setPacket(text);
    setCopied(false);
    setTimeout(() => packetRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const copyPacket = () => {
    navigator.clipboard.writeText(packet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <h1>ANGVEY Finisher</h1>
      <p className="subtitle">
        Persistent task + memory agent for solopreneurs. Kill context rebuilds, verification tax, methodology drift, parallel conflicts, attention residue, client contamination, quality regression, cost explosions, handoff loss, escalation queues, context rot, fleet coordination, silent action, and now Structure Drift & Workspace Chaos Tax.
        Finish rate: {finishRate}% · Open: {openTasks.length} · Memory: {state.memory.length}
      </p>

      <div className="card brief">
        <h2>Daily Brief & One-Click Packets</h2>
        <p className="small">Generate portable packets. Paste into any agent (Claude, Codex, Orca fleet, Nod, browser agents, etc.).</p>
        <button onClick={() => generatePacket('icm')}>ICM Workspace Architect (v45)</button>
        <button onClick={() => generatePacket('audit')} className="secondary" style={{ marginLeft: '0.5rem' }}>Action Audit & Reversibility (v44)</button>
        <button onClick={() => generatePacket('fleet')} className="secondary" style={{ marginLeft: '0.5rem' }}>Fleet Coordination (v43)</button>
        <button onClick={() => generatePacket('rot')} className="secondary" style={{ marginLeft: '0.5rem' }}>Context Rot Checkpoint (v42)</button>
        <button onClick={() => generatePacket('approval')} className="secondary" style={{ marginLeft: '0.5rem' }}>Approval Minimizer (v41)</button>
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
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
          <input
            placeholder="New task..."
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
        ANGVEY Core · Day 45 · Zero-dependency · Local-first · MIT
      </p>
    </div>
  );
}
