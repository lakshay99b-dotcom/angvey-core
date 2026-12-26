'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v62';
const LEGACY_KEYS = [
  'angvey-finisher-v61', 'angvey-finisher-v60', 'angvey-finisher-v59', 'angvey-finisher-v58', 'angvey-finisher-v57',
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
  version: 62,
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
        version: 62,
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

    if (type === 'checkpoint') {
      text = `# ANGVEY Checkpoint & Safe Mutation Protocol Packet (v62)\n\n**Purpose:** Kill the Irreversible Action / No-Rollback Tax. Agents mutate files, systems, browser state, or external resources without declaring a checkpoint or rollback plan. Recoverable mistakes become expensive or permanent.\n\n**Generated:** ${now}\n\n## Current Focus\nOpen tasks:\n${taskSummary}\n\nExisting locks / notes:\n${memSummary}\n\n## Checkpoint Protocol (mandatory before mutations)\n1. Before any mutating action: declare a Checkpoint — what state is captured, where, and the exact restore command or steps.\n2. Classify the planned action:\n   - Reversible: native undo or trivial inverse\n   - Compensable: inverse action exists (delete, refund, revert)\n   - Irreversible: no safe undo (publish, send, delete without backup, payment)\n3. Prefer the smallest reversible step. Split large mutations.\n4. For Irreversible: pause and require explicit human confirmation or alternative path. Do not proceed otherwise.\n5. After action: record whether rollback is still available and any evidence of success.\n\n## Anti-No-Rollback Rules\n- Never mutate without a named checkpoint.\n- Tool success ≠ safe mutation. Always know the restore path.\n- Log the checkpoint in session memory for later reference.\n- Small, frequent checkpoints beat large risky leaps.\n\n## Protocol\n1. Start by stating the checkpoint standard for this task.\n2. Emit checkpoint declaration before each significant mutation.\n3. On completion, confirm all checkpoints were respected and any irreversible steps had confirmation.\n4. Store successful checkpoint patterns in memory.\n\n## Usage\nPaste at the start of any computer-use, coding, file, or multi-step agent session. Combine with World-State Receipt for full verification. Inspired by rising computer-use agents and runtime safety patterns — without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v62\n  generated: ${now}\n`;
    } else if (type === 'worldstate') {
      text = `# ANGVEY World-State Receipt & Silent Drift Killer Packet (v61)\n\n**Purpose:** Kill the Silent Success Drift / Unverified World-State Tax. Agents report success based on tool codes while actual world state does not match.\n\n**Generated:** ${now}\n\n## Current Focus\n${taskSummary}\n\n## Protocol\nRequire expected before/after, observed evidence, and Match: YES/NO before claiming completion. Tool code ≠ world state.\n\nCombine with Checkpoint protocol.\n\nlicense: MIT\n`;
    } else if (type === 'yagni') {
      text = `# ANGVEY YAGNI Ladder & Speculative Code Killer Packet (v60)\n\n**Purpose:** Kill Speculative Implementation / Over-Engineering Tax. Force existence ladder before adding code.\n\n**Generated:** ${now}\n\n## Current Focus\n${taskSummary}\n\n## Ladder\nDoes it need to exist? → stdlib/platform → existing dep → one line → minimal change. Prefer deletion.\n\nlicense: MIT\n`;
    } else if (type === 'falsedone') {
      text = `# ANGVEY False Done Enforcer & Premature Completion Killer Packet (v57)\n\n**Purpose:** Kill False Done Tax. No "done" without verifiable evidence of acceptance criteria met.\n\n**Generated:** ${now}\n\n## Protocol\nList measurable delta + evidence pointer. Leave open if missing.\n\nCombine with World-State and Checkpoint packets.\n\nlicense: MIT\n`;
    } else {
      text = `# ANGVEY Packet (${type})\n\nGenerated: ${now}\nOpen tasks: ${taskSummary}\nUse with other enforcers. Focus on evidence and safe mutations over claims.\n`;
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
        Persistent task + memory agent for solopreneurs. Kill context rebuilds, false done, speculative code, unverified world-state, irreversible mutations, and more. Day 62 · Zero-dependency · Local-first · MIT
      </p>

      <div className="card brief">
        <h2>Daily Brief · One-click packets</h2>
        <button onClick={() => generatePacket('checkpoint')}>Checkpoint & Safe Mutation (v62)</button>
        <button className="secondary" onClick={() => generatePacket('worldstate')} style={{ marginLeft: '0.5rem' }}>World-State Receipt (v61)</button>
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
        <textarea placeholder="Evidence lock, checkpoint note, or portable knowledge" value={newMemory} onChange={e => setNewMemory(e.target.value)} rows={2} />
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
        ANGVEY Core · Day 62 · Checkpoint & Safe Mutation · Zero-dependency · Local-first · MIT
      </p>
    </div>
  );
}
