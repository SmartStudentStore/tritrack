// ============================================================
// TriTrack — UI rendering (vanilla JS, no build step)
// ============================================================
import { PROGRAMS, PROGRAM_COLORS, scheduledFor, getSubclass } from './data.js';
import {
  loadState, dateKey, isTaskDone, getCount, toggleTask, setCount,
  subclassProgress, subclassComplete, dayProgramStats,
  getLoggedSets, logSet, removeLastSet, bestPreviousSet, beatsSet,
} from './storage.js';
import { initSync, syncConfigured, currentUser, onSyncChange, signIn, signUp, signOut, schedulePush } from './sync.js';

let state = loadState();
let view = 'today';               // today | analytics | account
let selectedDate = new Date();    // day shown in Today view
let openSubclass = null;          // ref of the expanded subclass panel
let openInfoTask = null;          // taskKey of the open info card
let openSetForm = null;           // taskKey of the open set-entry form
let syncStatus = syncConfigured() ? 'off' : 'unconfigured';

const $app = document.getElementById('app');
const fmtDate = d => d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
const isToday = d => dateKey(d) === dateKey(new Date());
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function shade(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function changed() {
  schedulePush();
  render();
}

// Monday-first week containing `date`
function weekOf(date) {
  const d = new Date(date);
  const shift = (d.getDay() + 6) % 7; // Mon=0
  d.setDate(d.getDate() - shift);
  return Array.from({ length: 7 }, (_, i) => {
    const x = new Date(d);
    x.setDate(d.getDate() + i);
    return x;
  });
}

// ---------------- TODAY VIEW ----------------
function renderToday() {
  const refs = scheduledFor(selectedDate);
  const header = `
    <header class="day-header">
      <div class="day-title">
        <h1>${isToday(selectedDate) ? 'Today' : fmtDate(selectedDate).split(',')[0]}</h1>
        <p class="day-sub">${fmtDate(selectedDate)}</p>
      </div>
      ${!isToday(selectedDate) ? `<button class="btn-ghost" data-action="go-today">Back to today</button>` : ''}
    </header>`;

  const chips = refs.length ? refs.map(({ program, subclass, ref }) => {
    const done = subclassComplete(state, selectedDate, ref);
    const prog = subclassProgress(state, selectedDate, ref);
    const open = openSubclass === ref;
    return `
      <div class="subclass-card ${done ? 'done' : ''} ${open ? 'open' : ''}" style="--c:${subclass.color}; --c-soft:${shade(subclass.color, 0.12)}">
        <button class="subclass-head" data-action="toggle-subclass" data-ref="${ref}">
          <span class="subclass-check">${done ? '✓' : ''}</span>
          <span class="subclass-names">
            <span class="subclass-name">${subclass.name}</span>
            <span class="subclass-prog">${program.name}</span>
          </span>
          <span class="subclass-pct">${Math.round(prog * 100)}%</span>
          <span class="chev">${open ? '▾' : '▸'}</span>
        </button>
        <div class="progress-bar"><div class="progress-fill" style="width:${prog * 100}%"></div></div>
        ${open ? renderTasks(ref) : ''}
      </div>`;
  }).join('') : `<p class="empty">Nothing scheduled — full rest day 🎉</p>`;

  return `${header}
    <section class="chips">${chips}</section>
    ${renderWeek()}`;
}

function renderTasks(ref) {
  const { subclass } = getSubclass(ref);
  return `<div class="task-list">
    ${subclass.tasks.map(t => renderTask(ref, t)).join('')}
  </div>`;
}

function renderTask(ref, t) {
  const tk = `${ref}.${t.id}`;
  const infoOpen = openInfoTask === tk;
  const done = isTaskDone(state, selectedDate, ref, t);

  let control;
  if (t.type === 'count') {
    const c = getCount(state, selectedDate, ref, t);
    control = `
      <div class="counter">
        <button class="cbtn" data-action="count" data-ref="${ref}" data-task="${t.id}" data-delta="-1">−</button>
        <span class="count ${done ? 'count-done' : ''}">${c}/${t.target}</span>
        <button class="cbtn cbtn-plus" data-action="count" data-ref="${ref}" data-task="${t.id}" data-delta="1">+</button>
      </div>`;
  } else {
    control = `<button class="checkbox ${done ? 'checked' : ''}" data-action="toggle-task" data-ref="${ref}" data-task="${t.id}" aria-label="toggle">${done ? '✓' : ''}</button>`;
  }

  return `
    <div class="task ${done ? 'task-done' : ''} ${infoOpen ? 'info-open' : ''}" data-taskkey="${tk}">
      <div class="task-row">
        ${control}
        <button class="task-label" data-action="toggle-info" data-taskkey="${tk}">
          ${esc(t.label)}${t.optional ? '<span class="opt">optional</span>' : ''}
          <span class="info-dot">i</span>
        </button>
      </div>
      ${infoOpen ? renderInfoCard(t) : ''}
      ${isStrengthTask(ref, t) ? renderSetTracker(ref, t) : ''}
    </div>`;
}

// gym exercises (not rest day, not counters) get progressive-overload set logging
const isStrengthTask = (ref, t) => ref.startsWith('gym.') && t.type !== 'count' && t.id !== 'rest-day';

function renderSetTracker(ref, t) {
  const tk = `${ref}.${t.id}`;
  const sets = getLoggedSets(state, selectedDate, ref, t);
  const best = bestPreviousSet(state, selectedDate, ref, t);
  const targetSets = t.sets || 2;

  const fmtSet = s => s.w > 0 ? `${s.w}lb × ${s.r}` : `${s.r} reps`;
  const goal = best
    ? `Best: <b>${fmtSet(best)}</b> · 🎯 beat it: <b>${best.w > 0 ? `${best.w + 5}lb × ${best.r} or ${best.w}lb × ${best.r + 1}` : `${best.r + 1} reps`}</b>`
    : '🎯 First session — log your sets to set the baseline';

  const chips = sets.map((s, i) => {
    const pr = beatsSet(s, best);
    return `<span class="set-chip ${pr ? 'set-pr' : ''}">S${i + 1} · ${fmtSet(s)}${pr ? ' 🔥' : ''}</span>`;
  }).join('');

  let form = '';
  if (openSetForm === tk) {
    const prefW = sets.length ? sets[sets.length - 1].w : (best && best.w > 0 ? best.w + 5 : '');
    const prefR = best ? best.r + (best.w > 0 ? 0 : 1) : '';
    form = `
      <span class="set-form">
        <input class="set-in" id="setw-${tk}" type="number" inputmode="decimal" min="0" step="2.5" placeholder="lb" value="${prefW}">
        <span class="set-x">×</span>
        <input class="set-in" id="setr-${tk}" type="number" inputmode="numeric" min="1" step="1" placeholder="reps" value="${prefR}">
        <button class="cbtn cbtn-plus" data-action="save-set" data-ref="${ref}" data-task="${t.id}" aria-label="log set">✓</button>
      </span>`;
  }

  return `
    <div class="set-tracker">
      <div class="set-goal">${goal}</div>
      <div class="set-row">
        ${chips}
        ${form || `<button class="set-add" data-action="open-set-form" data-taskkey="${tk}">+ Set ${Math.min(sets.length + 1, 99)}${sets.length < targetSets ? ` of ${targetSets}` : ''}</button>`}
        ${sets.length && !form ? `<button class="set-undo" data-action="undo-set" data-ref="${ref}" data-task="${t.id}" aria-label="remove last set">↩</button>` : ''}
      </div>
    </div>`;
}

function renderInfoCard(t) {
  return `
    <div class="info-card">
      <div class="info-media" data-img="${t.img}">
        <div class="info-media-placeholder">🖼 image coming soon<br><span>images/exercises/${t.img}.gif</span></div>
      </div>
      <p class="info-desc">${esc(t.desc)}</p>
      <ul class="info-cues">${t.cues.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>`;
}

// try .gif → .webp → .png → .jpg for each info image; show placeholder if none exist
function hydrateInfoImages() {
  document.querySelectorAll('.info-media[data-img]').forEach(el => {
    const slug = el.dataset.img;
    const exts = ['gif', 'webp', 'png', 'jpg', 'jpeg'];
    let i = 0;
    const img = new Image();
    img.className = 'info-img';
    img.alt = slug;
    img.onload = () => { el.innerHTML = ''; el.appendChild(img); };
    img.onerror = () => { i++; if (i < exts.length) img.src = `images/exercises/${slug}.${exts[i]}`; };
    img.src = `images/exercises/${slug}.${exts[0]}`;
  });
}

// ---------------- WEEK CALENDAR ----------------
function renderWeek() {
  const days = weekOf(selectedDate);
  return `
    <section class="week">
      <h2>This Week</h2>
      <div class="week-grid">
        ${days.map(d => {
          const refs = scheduledFor(d);
          const sel = dateKey(d) === dateKey(selectedDate);
          return `
            <button class="week-day ${sel ? 'sel' : ''} ${isToday(d) ? 'today' : ''}" data-action="pick-day" data-date="${dateKey(d)}">
              <span class="wd-name">${d.toLocaleDateString(undefined, { weekday: 'short' })}</span>
              <span class="wd-num">${d.getDate()}</span>
              <span class="wd-chips">
                ${refs.map(({ subclass, ref }) => {
                  const done = subclassComplete(state, d, ref);
                  return `<span class="wd-chip ${done ? 'wd-done' : ''}" style="--c:${subclass.color}" title="${subclass.name}">${subclass.short || subclass.name}</span>`;
                }).join('')}
              </span>
            </button>`;
        }).join('')}
      </div>
    </section>`;
}

// ---------------- ANALYTICS ----------------
function renderAnalytics() {
  const N = 14;
  const days = [];
  for (let i = N - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  const series = days.map(d => ({ d, ...dayProgramStats(state, d) }));

  const lines = [
    { key: 'overall', name: 'Overall', color: PROGRAM_COLORS.overall },
    { key: 'gym',     name: 'Gym',     color: PROGRAM_COLORS.gym },
    { key: 'content', name: 'Content', color: PROGRAM_COLORS.content },
    { key: 'jump',    name: 'Jumping', color: PROGRAM_COLORS.jump },
    { key: 'daily',   name: 'Daily',   color: PROGRAM_COLORS.daily },
  ];

  const W = 340, H = 200, PL = 30, PR = 8, PT = 10, PB = 24;
  const x = i => PL + i * (W - PL - PR) / (N - 1);
  const y = v => PT + (1 - v) * (H - PT - PB);

  const paths = lines.map(l => {
    let dstr = '', pen = false;
    series.forEach((s, i) => {
      const v = s[l.key];
      if (v === null || v === undefined) { pen = false; return; }
      dstr += `${pen ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)} `;
      pen = true;
    });
    const dots = series.map((s, i) => {
      const v = s[l.key];
      return v == null ? '' : `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="2.4" fill="${l.color}"/>`;
    }).join('');
    return `<path d="${dstr}" fill="none" stroke="${l.color}" stroke-width="2" stroke-linejoin="round"/>${dots}`;
  }).join('');

  const gridlines = [0, 0.25, 0.5, 0.75, 1].map(v =>
    `<line x1="${PL}" y1="${y(v)}" x2="${W - PR}" y2="${y(v)}" stroke="#e5e7eb" stroke-width="1"/>
     <text x="${PL - 5}" y="${y(v) + 3.5}" text-anchor="end" class="axis">${v * 100}</text>`).join('');

  const xlabels = series.map((s, i) => i % 2 === 0
    ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="axis">${s.d.getDate()}</text>` : '').join('');

  // 7-day averages for the stat tiles
  const last7 = series.slice(-7);
  const avg = key => {
    const vals = last7.map(s => s[key]).filter(v => v != null);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length * 100) : 0;
  };

  return `
    <header class="day-header"><div class="day-title"><h1>Analytics</h1><p class="day-sub">Completion over the last 14 days</p></div></header>
    <section class="stat-tiles">
      ${lines.map(l => `
        <div class="stat-tile" style="--c:${l.color}">
          <span class="stat-val">${avg(l.key)}%</span>
          <span class="stat-name">${l.name}</span>
          <span class="stat-sub">7-day avg</span>
        </div>`).join('')}
    </section>
    <section class="chart-card">
      <svg viewBox="0 0 ${W} ${H}" class="chart">${gridlines}${paths}${xlabels}</svg>
      <div class="legend">
        ${lines.map(l => `<span class="legend-item"><span class="legend-dot" style="background:${l.color}"></span>${l.name}</span>`).join('')}
      </div>
    </section>`;
}

// ---------------- ACCOUNT ----------------
function renderAccount() {
  const u = currentUser();
  let body;
  if (!syncConfigured()) {
    body = `
      <div class="card">
        <h3>Sync not set up yet</h3>
        <p>Right now your progress is saved on <b>this device only</b> (it persists between sessions, but won't appear on your other devices).</p>
        <p>To enable free cross-device sync with an account, follow the 5-minute guide in <b>SETUP_SYNC.md</b> in the project folder, then redeploy.</p>
      </div>`;
  } else if (u) {
    body = `
      <div class="card">
        <h3>Signed in</h3>
        <p class="acct-email">${esc(u.email || '')}</p>
        <p class="sync-status sync-${syncStatus}">${{ syncing: '↻ Syncing…', synced: '✓ Synced', error: '⚠ Sync error — will retry', 'signed-in': '✓ Connected' }[syncStatus] || '✓ Connected'}</p>
        <p>Your progress syncs automatically across every device you sign in on.</p>
        <button class="btn" data-action="signout">Sign out</button>
      </div>`;
  } else {
    body = `
      <div class="card">
        <h3>Sign in / Create account</h3>
        <p>Your progress is saved on this device either way — signing in syncs it across your phone and laptop.</p>
        <input id="auth-email" class="input" type="email" placeholder="Email" autocomplete="email">
        <input id="auth-pass" class="input" type="password" placeholder="Password (6+ characters)" autocomplete="current-password">
        <p id="auth-msg" class="auth-msg"></p>
        <div class="btn-row">
          <button class="btn" data-action="signin">Sign in</button>
          <button class="btn btn-outline" data-action="signup">Create account</button>
        </div>
      </div>`;
  }
  return `
    <header class="day-header"><div class="day-title"><h1>Account</h1><p class="day-sub">Save &amp; sync your progress</p></div></header>
    ${body}
    <div class="card card-muted">
      <h3>About TriTrack</h3>
      <p><span class="dotk" style="background:${PROGRAM_COLORS.gym}"></span>Gym &nbsp; <span class="dotk" style="background:${PROGRAM_COLORS.content}"></span>Content &nbsp; <span class="dotk" style="background:${PROGRAM_COLORS.jump}"></span>Jumping &nbsp; <span class="dotk" style="background:${PROGRAM_COLORS.daily}"></span>Daily</p>
      <p>Tap a day's session to see its tasks. Tap a task's name for form cues + demo image. A session auto-completes when every non-optional task is done.</p>
    </div>`;
}

// ---------------- SHELL ----------------
function render() {
  const views = { today: renderToday, analytics: renderAnalytics, account: renderAccount };
  $app.innerHTML = `
    <main class="view">${views[view]()}</main>
    <nav class="tabbar">
      ${[['today', 'Today', '☑'], ['analytics', 'Analytics', '📈'], ['account', 'Account', '👤']].map(([id, name, icon]) => `
        <button class="tab ${view === id ? 'active' : ''}" data-action="nav" data-view="${id}">
          <span class="tab-icon">${icon}</span><span>${name}</span>
        </button>`).join('')}
    </nav>`;
  hydrateInfoImages();
}

// ---------------- EVENTS ----------------
document.addEventListener('click', async e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const a = btn.dataset.action;

  if (a === 'nav') { view = btn.dataset.view; render(); }
  else if (a === 'go-today') { selectedDate = new Date(); openSubclass = null; openInfoTask = null; render(); }
  else if (a === 'pick-day') {
    const [y, m, d] = btn.dataset.date.split('-').map(Number);
    selectedDate = new Date(y, m - 1, d);
    openSubclass = null; openInfoTask = null;
    render();
  }
  else if (a === 'toggle-subclass') {
    openSubclass = openSubclass === btn.dataset.ref ? null : btn.dataset.ref;
    openInfoTask = null;
    render();
  }
  else if (a === 'toggle-task') {
    const { subclass } = getSubclass(btn.dataset.ref);
    const task = subclass.tasks.find(t => t.id === btn.dataset.task);
    toggleTask(state, selectedDate, btn.dataset.ref, task);
    changed();
  }
  else if (a === 'count') {
    const { subclass } = getSubclass(btn.dataset.ref);
    const task = subclass.tasks.find(t => t.id === btn.dataset.task);
    const cur = getCount(state, selectedDate, btn.dataset.ref, task);
    setCount(state, selectedDate, btn.dataset.ref, task, cur + Number(btn.dataset.delta));
    changed();
  }
  else if (a === 'open-set-form') {
    openSetForm = openSetForm === btn.dataset.taskkey ? null : btn.dataset.taskkey;
    render();
    document.getElementById(`setw-${openSetForm}`)?.focus();
  }
  else if (a === 'save-set') {
    const ref = btn.dataset.ref;
    const { subclass } = getSubclass(ref);
    const task = subclass.tasks.find(t => t.id === btn.dataset.task);
    const tk = `${ref}.${task.id}`;
    const w = parseFloat(document.getElementById(`setw-${tk}`)?.value) || 0;
    const r = parseInt(document.getElementById(`setr-${tk}`)?.value, 10);
    if (!r || r < 1) { document.getElementById(`setr-${tk}`)?.focus(); return; }
    logSet(state, selectedDate, ref, task, w, r);
    if (getLoggedSets(state, selectedDate, ref, task).length >= (task.sets || 2)) openSetForm = null;
    changed();
  }
  else if (a === 'undo-set') {
    const { subclass } = getSubclass(btn.dataset.ref);
    const task = subclass.tasks.find(t => t.id === btn.dataset.task);
    removeLastSet(state, selectedDate, btn.dataset.ref, task);
    changed();
  }
  else if (a === 'toggle-info') {
    openInfoTask = openInfoTask === btn.dataset.taskkey ? null : btn.dataset.taskkey;
    render();
  }
  else if (a === 'signin' || a === 'signup') {
    const email = document.getElementById('auth-email')?.value.trim();
    const pass = document.getElementById('auth-pass')?.value;
    const msg = document.getElementById('auth-msg');
    if (!email || !pass) { if (msg) msg.textContent = 'Enter email and password.'; return; }
    msg.textContent = a === 'signin' ? 'Signing in…' : 'Creating account…';
    const err = a === 'signin' ? await signIn(email, pass) : await signUp(email, pass);
    if (err) msg.textContent = err;
    else if (a === 'signup') msg.textContent = 'Account created! Check your email to confirm, then sign in.';
  }
  else if (a === 'signout') { await signOut(); render(); }
});

// Enter inside the reps/weight inputs logs the set
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const input = e.target.closest?.('.set-in');
  if (!input) return;
  const tk = input.id.replace(/^set[wr]-/, '');
  document.querySelector(`[data-action="save-set"][data-ref="${tk.split('.').slice(0, 2).join('.')}"][data-task="${tk.split('.').slice(2).join('.')}"]`)?.click();
});

// desktop hover: open info card on mouseenter of the task label
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mouseover', e => {
    if (openSetForm) return; // don't re-render (and wipe typed input) while logging a set
    const label = e.target.closest('[data-action="toggle-info"]');
    if (label && openInfoTask !== label.dataset.taskkey) {
      openInfoTask = label.dataset.taskkey;
      render();
    }
  });
}

// re-render after a remote sync merged new data
window.addEventListener('tritrack:remote-merge', () => { state = loadState(); render(); });
onSyncChange(status => { syncStatus = status; if (view === 'account') render(); });

// keep "today" fresh if the app stays open past midnight
setInterval(() => {
  if (isToday(selectedDate)) return;
  // no-op; selectedDate is user-chosen. Just refresh header state periodically.
}, 60000);

render();
initSync();

// PWA service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
