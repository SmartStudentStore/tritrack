// ============================================================
// Local persistence + completion logic
// State shape:
// {
//   version: 1,
//   updatedAt: "ISO",
//   days: {
//     "2026-07-04": { tasks: { "gym.legs.quarter-squat": true }, counters: { "content.ideas.ideas": 4 } }
//   }
// }
// ============================================================
import { getSubclass, scheduledFor } from './data.js';

const KEY = 'tritrack-state-v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { console.warn('state load failed', e); }
  return { version: 1, updatedAt: new Date().toISOString(), days: {} };
}

export function saveState(state) {
  state.updatedAt = new Date().toISOString();
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dayEntry(state, date) {
  const k = dateKey(date);
  if (!state.days[k]) state.days[k] = { tasks: {}, counters: {} };
  return state.days[k];
}

const taskKey = (ref, taskId) => `${ref}.${taskId}`;

export function isTaskDone(state, date, ref, task) {
  const day = state.days[dateKey(date)];
  if (!day) return false;
  if (task.type === 'count') return (day.counters?.[taskKey(ref, task.id)] || 0) >= task.target;
  return !!day.tasks?.[taskKey(ref, task.id)];
}

export function getCount(state, date, ref, task) {
  const day = state.days[dateKey(date)];
  return day?.counters?.[taskKey(ref, task.id)] || 0;
}

export function toggleTask(state, date, ref, task) {
  const day = dayEntry(state, date);
  const k = taskKey(ref, task.id);
  day.tasks[k] = !day.tasks[k];
  if (!day.tasks[k]) delete day.tasks[k];
  saveState(state);
}

export function setCount(state, date, ref, task, count) {
  const day = dayEntry(state, date);
  const k = taskKey(ref, task.id);
  day.counters[k] = Math.max(0, Math.min(task.target * 3, count));
  if (!day.counters[k]) delete day.counters[k];
  saveState(state);
}

// Fraction of REQUIRED (non-optional) tasks done for a subclass on a date.
export function subclassProgress(state, date, ref) {
  const { subclass } = getSubclass(ref);
  const required = subclass.tasks.filter(t => !t.optional);
  if (!required.length) return 1;
  let done = 0, partial = 0;
  for (const t of required) {
    if (t.type === 'count') {
      partial += Math.min(1, getCount(state, date, ref, t) / t.target);
    } else if (isTaskDone(state, date, ref, t)) {
      done++;
    }
  }
  return (done + partial) / required.length;
}

export function subclassComplete(state, date, ref) {
  return subclassProgress(state, date, ref) >= 1;
}

// Per-day completion per program (null = not scheduled that day)
export function dayProgramStats(state, date) {
  const refs = scheduledFor(date);
  const byProgram = { gym: [], content: [], jump: [] };
  for (const { program, ref } of refs) byProgram[program.id].push(subclassProgress(state, date, ref));
  const avg = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : null;
  const gym = avg(byProgram.gym), content = avg(byProgram.content), jump = avg(byProgram.jump);
  const present = [gym, content, jump].filter(v => v !== null);
  const overall = present.length ? present.reduce((s, v) => s + v, 0) / present.length : null;
  return { gym, content, jump, overall };
}

// Merge two states (for sync): checkbox = OR, counter = max. Monotonic-safe.
export function mergeStates(a, b) {
  const out = { version: 1, updatedAt: new Date().toISOString(), days: {} };
  const dates = new Set([...Object.keys(a.days || {}), ...Object.keys(b.days || {})]);
  for (const d of dates) {
    const da = a.days?.[d] || { tasks: {}, counters: {} };
    const db = b.days?.[d] || { tasks: {}, counters: {} };
    const tasks = {};
    for (const k of new Set([...Object.keys(da.tasks || {}), ...Object.keys(db.tasks || {})])) {
      if (da.tasks?.[k] || db.tasks?.[k]) tasks[k] = true;
    }
    const counters = {};
    for (const k of new Set([...Object.keys(da.counters || {}), ...Object.keys(db.counters || {})])) {
      const v = Math.max(da.counters?.[k] || 0, db.counters?.[k] || 0);
      if (v) counters[k] = v;
    }
    out.days[d] = { tasks, counters };
  }
  return out;
}
