"use client";
import { useEffect, useState } from 'react';

const transitions = { proposed: ['approved', 'rejected'], approved: ['working', 'rejected'], working: ['review'], review: ['done', 'working'], done: [], rejected: ['proposed'] };
export default function ProjectWork({ project, onContext }) {
  const [data, setData] = useState({ memory: '', tasks: [] });
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState('');
  const [criteria, setCriteria] = useState('');
  const [owner, setOwner] = useState('kai');
  const [error, setError] = useState('');
  const key = `vibe_hatch_work_${encodeURIComponent(project)}`;
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      if (saved && typeof saved.memory === 'string' && Array.isArray(saved.tasks)) setData(saved);
    } catch { setError('Saved workspace could not be loaded.'); }
    setLoaded(true);
  }, [key]);
  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(key, JSON.stringify(data)); } catch { setError('Could not save workspace. Browser storage may be full.'); }
    onContext(`Project memory (user-maintained context):\n${data.memory}\n\nTasks:\n${data.tasks.map((task) => `${task.title} — ${task.owner}, ${task.status}. Acceptance: ${task.criteria}`).join('\n')}`);
  }, [data, loaded, key, onContext]);
  const input = 'w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] p-2 text-xs text-[var(--text-main)]';
  return <section className="mb-5 space-y-4 text-xs">
    <div><h3 className="mb-1 font-bold">Project memory</h3><p className="mb-2 text-[10px] text-[var(--text-dim)]">Goals, users, constraints, and rejected options. Saved in this browser and shared with your AI team.</p>
      <textarea aria-label="Project memory" className={input} rows={4} maxLength={8000} value={data.memory} onChange={(e) => setData({ ...data, memory: e.target.value })} placeholder="Who is this for? What must the team remember?" /></div>
    {error && <p role="alert" className="text-amber-400">{error}</p>}
    <div><h3 className="font-bold">Task board</h3><p className="mt-1 text-[10px] text-[var(--text-dim)]">Propose → Approve → Work → Review → Done. Status changes track work manually; they do not run an agent.</p></div>
    <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); if (!title.trim() || !criteria.trim()) return; setData({ ...data, tasks: [...data.tasks, { id: crypto.randomUUID(), title: title.trim(), criteria: criteria.trim(), owner, status: 'proposed', history: [{ status: 'proposed', at: new Date().toISOString() }] }] }); setTitle(''); setCriteria(''); }}>
      <input required aria-label="Task title" maxLength={200} className={input} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" />
      <textarea required aria-label="Task acceptance criteria" maxLength={2000} className={input} value={criteria} onChange={(e) => setCriteria(e.target.value)} placeholder="What observable result means this task is complete?" rows={2} />
      <div className="flex gap-2"><select aria-label="Task owner" className={input} value={owner} onChange={(e) => setOwner(e.target.value)}>{['atlas', 'mira', 'kai', 'noor'].map((name) => <option key={name}>{name}</option>)}</select><button className="shrink-0 rounded-lg bg-emerald-500 px-3 text-black font-semibold">Propose task</button></div>
    </form>
    {data.tasks.length === 0 && <p className="text-[var(--text-dim)]">No tasks yet. Add the first concrete deliverable above.</p>}
    {data.tasks.map((task) => <article key={task.id} className="rounded-xl border border-[var(--input-border)] p-3 space-y-2">
      <div className="flex justify-between gap-2"><strong>{task.title}</strong><span className="text-emerald-400">{task.status}</span></div><p className="capitalize text-[var(--text-muted)]">Owner: {task.owner}</p><p className="whitespace-pre-wrap text-[var(--text-muted)]">Acceptance: {task.criteria}</p>
      <div className="flex flex-wrap gap-2">{(transitions[task.status] || []).map((status) => <button key={status} className="rounded border border-[var(--input-border)] px-2 py-1 capitalize hover:text-emerald-400" onClick={() => setData({ ...data, tasks: data.tasks.map((item) => item.id === task.id ? { ...item, status, history: [...(item.history || []), { status, at: new Date().toISOString() }] } : item) })}>{status === 'approved' ? 'Approve' : status === 'working' ? 'Start / revise' : status === 'review' ? 'Submit for review' : status === 'done' ? 'Accept completion' : status === 'rejected' ? 'Reject' : 'Re-propose'}</button>)}</div>
    </article>)}
  </section>;
}
