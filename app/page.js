'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v61';
const LEGACY_KEYS = [
  'angvey-finisher-v60', 'angvey-finisher-v59', 'angvey-finisher-v58', 'angvey-finisher-v57',
  'angvey-finisher-v56', 'angvey-finisher-v55', 'angvey-finisher-v54', 'angvey-finisher-v53',
  'angvey-finisher-v52', 'angvey-finisher-v51', 'angvey-finisher-v50', 'angvey-finisher-v49',
  'angvey-finisher-v48', 'angvey-finisher-v47', 'angvey-finisher-v46', 'angvey-finisher-v45',
  'angvey-finisher-v44', 'angvey-finisher-v43', 'angvey-finisher-v42', 'angvey-finisher-v41',
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38', 'angvey-finisher-v37',
  'angvey-finisher-v36', 'angvey-finisher-v35', 'angvey-finisher-v34', 'angvey-finisher-v33',
  'angvey-finisher-v32', 'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29',
  'angvey-finisher-v28',
];

const defaultState = {
  tasks: [],
  memory: [],
  version: 61,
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
        version: 61,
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
    const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
    const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';
    let text = '';

    if (type === 'worldstate') {
      text = `# ANGVEY World-State Receipt & Silent Drift Killer Packet (v61)\n\n**Purpose:** Kill the Silent Success Drift / Unverified World-State Tax. Agents (especially computer-use and multi-step) report "done" or success based on tool return codes, self-assessment, or traces while the actual world state (files, UI, external systems, data) does not match the claim. Force every mutating action and completion to emit a verifiable receipt against observable world state.\n\n**Generated:** ${now}\n\n## Current Focus\nOpen tasks:\n${taskSummary}\n\nExisting locks / evidence notes:\n${memSummary}\n\n## World-State Protocol (mandatory)\n1. Before any mutating action (file write, click, API call, shell, browser action): state the expected before-state and after-state in observable terms.\n2. After the action: emit a Receipt that includes:\n   - Action taken\n   - Expected delta\n   - Observed evidence (screenshot path, file content hash/excerpt, test output, DOM snapshot, external confirmation, log line)\n   - Match: YES / NO / PARTIAL\n3. If Match is not YES, the action is not complete — retry, revert, or escalate. Do not proceed.\n4. On any "done" claim: the final Receipt must show acceptance criteria matched in world state, not just tool success.\n5. Prefer reversible actions and explicit verification steps over optimistic progress.\n\n## Anti-Drift Rules\n- Tool return code ≠ world-state change. Always verify the artifact or external system.\n- Stale observations are rejected. Re-observe after mutation.\n- Silent success (trace green, outcome wrong) is the failure mode this packet kills.\n- For computer-use: ground every action in a fresh screen/terminal observation before and after.\n\n## Protocol\n1. Start session by declaring the world-state verification standard for the task.\n2. After every significant mutation, produce the Receipt before next step.\n3. Completion requires a final Receipt showing criteria met; otherwise leave open.\n4. Update memory only with Receipt-backed locks.\n\n## Usage\nPaste at the start of any computer-use, browser, terminal, or multi-step agent session. Combine with False Done Enforcer and Computer-Use Evidence packets. Inspired by production silent-failure patterns, computer-use agents (NOCA-style), and reliability research on compounding errors — without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v61\n  generated: ${now}\n`;
    } else if (type === 'yagni') {
      text = `# ANGVEY YAGNI Ladder & Speculative Code Killer Packet (v60)\n\n**Purpose:** Kill Speculative Implementation / Over-Engineering / Premature Abstraction Tax. Force existence ladder before adding code: does it need to exist? → stdlib/platform → existing dependency → one line → minimal complete change. Prefer deletion.\n\n**Generated:** ${now}\n\n## Current Focus\n${taskSummary}\n\n## Ladder\n1. Does this need to exist for the current task? If no → delete/do not add.\n2. Can platform/stdlib do it?\n3. Is there an existing dependency?\n4. Can it be one line?\n5. Only then: minimal complete change.\n\nEmit before/after and what was removed. Inspired by high-signal agent skills without copying code.\n\nlicense: MIT\n`;
    } else if (type === 'falsedone') {
      text = `# ANGVEY False Done Enforcer & Premature Completion Killer Packet (v57)\n\n**Purpose:** Kill False Done / Premature Completion Claim Tax. Agents declare "done" without verifiable evidence that acceptance criteria are met.\n\n**Generated:** ${now}\n\n## Protocol\n- No "done" without external evidence of criteria met.\n- List measurable delta + evidence pointer.\n- Confidence only from evidence strength.\n- Leave open if evidence missing.\n\nCombine with World-State Receipt for full coverage.\n\nlicense: MIT\n`;
    } else {
      text = `# ANGVEY Packet (${type})\n\nGenerated: ${now}\nOpen tasks: ${taskSummary}\nUse with other enforcers. Focus on evidence over claims.\n`;
    }

    setPacket(text);
    setCopied(false);
    if (packetRef.current) {
      setTimeout(() => packetRef.current?.select(), 50);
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
      <p className="subtitle">
        Persistent task + memory agent for solopreneurs. Kill context rebuilds, false done, speculative code, unverified world-state drift, and more. Day 61 · Zero-dependency · Local-first · MIT
      </p>

      <div className="card brief">
        <h2>Daily Brief · One-click packets</h2>
        <button onClick={() => generatePacket('worldstate')}>World-State Receipt & Silent Drift Killer (v61)</button>
        <button className="secondary" onClick={() => generatePacket('yagni')} style={{ marginLeft: '0.5rem' }}>YAGNI Ladder (v60)</button>
        <button className="secondary" onClick={() => generatePacket('falsedone')} style={{ marginLeft: '0.5rem' }}>False Done Enforcer (v57)</button>
        <div style={{ marginTop: '1rem' }}>
          <textarea
            ref={packetRef}
            value={packet}
            readOnly
            rows={12}
            placeholder="Generated packet will appear here. Copy and paste into any agent session."
            style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
          />
          {packet && <button onClick={copyPacket}>{copied ? 'Copied!' : 'Copy Packet'}</button>}
        </div>
      </div>

      <div className="card">
        <h3>Add Task</h3>
        <input placeholder="Task" value={newTask} onChange={e => setNewTask(e.target.value)} />
        <select value={newPrio} onChange={e => setNewPrio(e.target.value)}>
          <option value="high">High</option>
          <option value="normal">Normal</option>
          <option value="low">Low</option>
        </select>
        <input type="date" value={newDue} onChange={e => setNewDue(e.target.value)} />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="card">
        <h3>Open Tasks ({openTasks.length}) · Finish rate {finishRate}%</h3>
        {openTasks.map(t => (
          <div key={t.id} className="step pending">
            <input type="checkbox" onChange={() => toggleTask(t.id)} style={{ width: 'auto', marginRight: '0.5rem' }} />
            [{t.prio}] {t.text} {t.due && <span className="due">{t.due}</span>}
            <button className="secondary" onClick={() => deleteTask(t.id)} style={{ marginLeft: '0.5rem', padding: '0.2rem 0.5rem' }}>×</button>
          </div>
        ))}
        {openTasks.length === 0 && <p className="small">No open tasks. Add one or generate a packet.</p>}
      </div>

      <div className="card">
        <h3>Memory / Locks</h3>
        <textarea placeholder="Evidence lock, note, or portable knowledge" value={newMemory} onChange={e => setNewMemory(e.target.value)} rows={2} />
        <button onClick={addMemory}>Add Memory</button>
        {state.memory.slice(0, 8).map(m => (
          <div key={m.id} className="small step">{m.text}</div>
        ))}
      </div>

      <div className="card">
        <h3>Done ({doneTasks.length})</h3>
        {doneTasks.slice(0, 5).map(t => (
          <div key={t.id} className="step done">
            <input type="checkbox" checked onChange={() => toggleTask(t.id)} style={{ width: 'auto', marginRight: '0.5rem' }} />
            {t.text}
          </div>
        ))}
      </div>

      <p className="small" style={{ textAlign: 'center', marginTop: '2rem' }}>
        ANGVEY Core · Day 61 · World-State Receipt · Zero-dependency · Local-first · MIT
      </p>
    </div>
  );
}
