'use client';

import { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'angvey-finisher-v50';
const LEGACY_KEYS = [
  'angvey-finisher-v49', 'angvey-finisher-v48', 'angvey-finisher-v47', 'angvey-finisher-v46', 'angvey-finisher-v45', 'angvey-finisher-v44', 'angvey-finisher-v43', 'angvey-finisher-v42', 'angvey-finisher-v41',
  'angvey-finisher-v40', 'angvey-finisher-v39', 'angvey-finisher-v38',
  'angvey-finisher-v37', 'angvey-finisher-v36', 'angvey-finisher-v35',
  'angvey-finisher-v34', 'angvey-finisher-v33', 'angvey-finisher-v32',
  'angvey-finisher-v31', 'angvey-finisher-v30', 'angvey-finisher-v29',
  'angvey-finisher-v28',
];

const defaultState = {
  tasks: [],
  memory: [],
  version: 50,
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
        version: 50,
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

    if (type === 'progress') {
      const taskSummary = openTasks.slice(0, 4).map(t => `- [${t.prio}] ${t.text}`).join('\n') || '- None';
      const memSummary = state.memory.slice(0, 5).map(m => `- ${m.text}`).join('\n') || '- None';

      text = `# ANGVEY Progress Evidence Lock Packet (v48)\n\n**Purpose:** Kill the Progress Mirage / False Progress Tax. Agents (and humans) frequently claim improvement or completion based on activity or self-report while real outcomes stagnate, regress, or remain unverified. Force every progress claim to be grounded in external, inspectable evidence before locking it.\n\n**Generated:** ${now}\n\n## Current Focus\nOpen tasks:\n${taskSummary}\n\nExisting locks / evidence notes:\n${memSummary}\n\n## Progress Protocol (mandatory)\n1. Declare the single concrete outcome this session is advancing.\n2. Before claiming any progress or "done": list the measurable delta (what changed in the real artifact or world) and the evidence (file diff, test output, screenshot link, log excerpt, customer confirmation, etc.).\n3. If no external evidence exists, the claim is invalid — do not mark progress.\n4. Score confidence 1-10 based only on evidence strength, not self-assessment.\n5. Emit a locked progress note into memory: outcome advanced, evidence pointer, what remains open.\n6. Never continue a long loop without a fresh evidence check every major step.\n\n## Anti-Mirage Rules\n- Activity ≠ progress. Token usage, file edits, or "I improved it" without before/after evidence is rejected.\n- Prefer reversible experiments that produce inspectable results.\n- If progress stalls for two consecutive evidence checks, stop and request human review or a different approach.\n- Completion requires evidence that acceptance criteria are met; otherwise leave the task open.\n\n## Protocol\n1. Start every session by stating the evidence standard for the current task.\n2. After each significant action, produce the evidence entry before claiming the next step.\n3. On any "done" declaration, the packet must include the evidence lock or the claim is void.\n4. Update memory only with evidence-backed locks.\n\n## Usage\nPaste at the start of any agent session expected to produce lasting progress (coding, research, personal action agents). Combine with Action Audit for high-risk steps and Parallel Outcome Reconciler after multi-agent runs. Inspired by progress-mirage research and learning-memory patterns (Hindsight-style observation consolidation) without copying any code.\n\nlicense: MIT\nmetadata:\n  author: ANGVEY Finisher\n  version: v48\n  generated: ${now}\n`;
    } else if (type === 'reconcile') {
      // ... truncated for brevity in this example, but full would be here
      text = 'full content omitted in this simulation';
    }
    // NOTE: In real execution this would be the complete file
    setPacket(text);
  };
  // rest of component omitted in this note
}