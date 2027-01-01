(() => {
  'use strict';
  const T = window.TRIP, KEY = 'gsrt.v1';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const copyOf = o => JSON.parse(JSON.stringify(o));
  const view = $('#view'), sheet = $('#sheet');

  const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    now: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
    plan: svg('<path d="M4 6h3M4 12h3M4 18h3M11 6h9M11 12h9M11 18h9"/>'),
    lists: svg('<path d="M4 6.5l2 2 3.5-4M4 15.5l2 2 3.5-4M13 7h7M13 16h7"/>'),
    map: svg('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.300"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.1"/>'),
    tick: svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    down: svg('<path d="M6 9.500l6 6 6-6"/>'),
    edit: svg('<path d="M4 20l1-4.200L16 4.800l3.200 3.200L8.200 19z"/>'),
  };

  /* ---------- State, kept on this phone only ---------- */
  let nid = 0;
  const uid = () => 'i' + Date.now().toString(36) + (nid++).toString(36);
  const freshLists = () => Object.fromEntries(Object.entries(T.LISTS).map(([k, l]) => [k, l.sections.map(([s, items], a) => ({ s, items: items.map(([n, q], b) => ({ id: k + a + '-' + b, n, q, done: false })) }))]));
  const fresh = () => ({ v: 1, rev: T.REV, plans: T.START.slice(), done: {}, shift: {}, lists: freshLists(), meals: {}, go: { at: 0, ok: {} }, priv: {}, theme: 'auto', maps: 'google', hide: false });
  let saveOK = true, real = fresh(), news = '';
  // Move a saved copy on to the newest starting plan and wording, without touching anything people changed.
  function upgrade(s, from) {
    const now = freshLists();
    for (let r = from + 1; r <= T.REV; r++) {
      const u = T.UPGRADE[r]; if (!u) continue;
      for (const [day, a, b] of u.plans || []) if (s.plans[day] === a) { s.plans[day] = b; delete s.shift[day]; news = u.say || ''; }
      for (const id in u.items || {}) for (const k in now) for (const sec of now[k]) {
        const fresh = sec.items.find(x => x.id === id), mine = fresh && (s.lists[k] || []).flatMap(x => x.items).find(x => x.id === id);
        if (mine && mine.n === u.items[id]) Object.assign(mine, { n: fresh.n, done: (u.keep || []).includes(id) && mine.done });
      }
      for (const id of u.add || []) for (const k in now) now[k].forEach((sec, n) => {
        const fresh = sec.items.find(x => x.id === id), to = s.lists[k]?.[n];
        if (fresh && to && !to.items.some(x => x.id === id)) to.items.push(fresh);
      });
      for (const day of u.clear || []) { delete s.done[day]; delete s.shift[day]; }
      if (!news && u.note) news = u.note;
    }
    s.rev = T.REV;
  }
  try {
    const raw = localStorage.getItem(KEY);
    let old = T.REV;
    if (raw) { const got = JSON.parse(raw); if (got && got.v === 1) { real = { ...real, ...got }; old = got.rev || 1; } }
    if (!Array.isArray(real.plans) || real.plans.length !== 5 || real.plans.some(p => !T.PLANS[p])) real.plans = T.START.slice();
    if (old < T.REV) { upgrade(real, old); localStorage.setItem(KEY, JSON.stringify(real)); }
  } catch { saveOK = false; }
  let S = real, pre = null; // pre = { day, min } while trying out a trip time
  const save = () => { if (pre) return; try { localStorage.setItem(KEY, JSON.stringify(S)); saveOK = true; } catch { saveOK = false; } };

  /* ---------- Clock: always Perth time, UTC+8 with no daylight saving ---------- */
  const DAY0 = Date.parse(T.DATES[0] + 'T00:00:00+08:00'), DAYMS = 864e5;
  const nowMs = () => pre ? DAY0 + pre.day * DAYMS + pre.min * 6e4 : Date.now();
  const clock = () => { const ms = nowMs() - DAY0, day = Math.floor(ms / DAYMS); return { day, min: Math.floor((ms - day * DAYMS) / 6e4), left: -ms }; };
  const onTrip = c => c.day >= 0 && c.day < 5;
  const hm = m => { m = ((m % 1440) + 1440) % 1440; const h = Math.floor(m / 60); return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')}\u00a0${h < 12 ? 'am' : 'pm'}`; };
  const dur = m => { m = Math.max(0, Math.round(m)); const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), r = m % 60; return d ? `${d} ${d === 1 ? 'day' : 'days'}${h ? ` ${h} h` : ''}` : h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; };
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3);
  const phoneDate = () => { const d = new Date(nowMs() + 288e5); return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()]} ${d.getUTCDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()]}`; };
  const dayName = i => `${T.DAYS_LONG[i]} ${i + 2} January`;

  /* ---------- The day: plan + evening + delays ---------- */
  const planOn = (i, id = S.plans[i]) => T.planOn(i, id);
  function dayItems(i) {
    const id = S.plans[i], base = planOn(i).items.map((x, n) => ({ ...x, id: id + n }));
    const all = [...base, ...T.evening(i, S.plans[i + 1], id)].map(x => ({ ...x, day: i, base: mins(x.t) }));
    all.sort((a, b) => a.base - b.base);
    const sh = S.shift[i] || [];
    all.forEach((x, n) => { x.late = x.pin ? 0 : sh.reduce((s, e) => { const f = all.findIndex(y => y.id === e.from); return s + (f >= 0 && n >= f && !all.slice(f, n).some(z => z.hold) ? e.min : 0); }, 0); x.start = x.base + x.late; });
    all.forEach((x, n) => { const y = all.slice(n + 1).find(z => !z.pin); x.end = x.start + x.len + (y ? Math.max(0, y.late - x.late) : 0); x.done = !!(S.done[i] || {})[x.id]; });
    return all.sort((a, b) => a.start - b.start || a.base - b.base);
  }
  const shiftOf = i => (S.shift[i] || []).reduce((s, e) => s + e.min, 0);

  function moment(c) {
    const items = dayItems(c.day), open = items.filter(x => !x.done);
    const cur = open.filter(x => x.start <= c.min && c.min < x.end).pop() || null;
    const next = open.filter(x => x.start > c.min && x !== cur);
    const missed = open.filter(x => x.end <= c.min);
    return { items, cur, next, missed };
  }

  function warnings(i) {
    const out = [], items = dayItems(i);
    if (!shiftOf(i)) return out;
    const ck = items.find(x => x.out);
    if (ck && ck.start > 600 && !ck.done) out.push(`Check out is by 10:00 am. You are now set to leave at ${hm(ck.start)}.`);
    const climb = items.find(x => x.climb);
    if (climb && S.plans[i] === 'sunrise' && climb.start + climb.len > 295 && !climb.done) out.push(`You would reach the top at ${hm(climb.start + climb.len)}, after the first sun at about ${hm(295)}.`);
    if (climb && climb.start > 540 && !climb.done) out.push(`The climb would start at ${hm(climb.start)}, in the hotter part of the day. Check the heat before you set off.`);
    const hold = items.find(x => x.hold), before = hold && items.filter(x => !x.pin && x.base < hold.base && !x.done).pop();
    if (before && before.start + before.len > hold.start) out.push(`You would get back to the house at ${hm(before.start + before.len)}, after ${hm(hold.start)}.`);
    const last = items.filter(x => x.k === 'drive' && !x.done).pop(), slow = planOn(i).slow;
    if (last && last.end > T.SUNSET_MIN - 45) out.push(`Driving would finish at ${hm(last.end)}, close to dusk, when kangaroos are out.${slow && options(i).some(o => o.b.id === slow[0]) ? ' ' + slow[1] : ''}`);
    return out;
  }

  const allSights = plans => new Set(plans.flatMap(p => T.PLANS[p].has));
  const listing = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const missing = plans => { const h = allSights(plans); return [...allSights(T.START)].filter(x => !h.has(x)); };
  const sameNow = a => a.every((p, i) => p === S.plans[i]);

  function tooLate(b, i, c) {
    if (c.day !== i) return c.day > i;
    const x = b.until && dayItems(i).find(y => y.n === b.until);
    return (b.by !== undefined && c.min > b.by) || !!(x && (x.done || c.min > x.start + 10));
  }
  function options(i) {
    const c = clock(); return T.BACKUPS.filter(b => !tooLate(b, i, c) && (b.day === undefined || b.day === i) && (!b.has || b.has.includes(S.plans[i]))).map(b => { const p = S.plans.slice(); b.fn(p, i); return { b, p }; }).filter(o => !sameNow(o.p));
  }

  /* ---------- Links ---------- */
  function mapsLink(pid) {
    const p = T.PLACES[pid]; let q = p.q || (p.at && p.at.join(',')) || (pid === 'house' && S.priv.address);
    if (!q) return ''; q = encodeURIComponent(q);
    return S.maps === 'apple' ? `https://maps.apple.com/?daddr=${q}&dirflg=d` : `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`;
  }
  const tel = n => 'tel:' + n.replace(/\s/g, '');
  const dirBtn = pid => { const h = mapsLink(pid); return h ? `<a class="btn" href="${esc(h)}" target="_blank" rel="noopener">Directions</a>` : `<button class="btn" data-a="needaddr">Directions</button>`; };

  /* ---------- Device ---------- */
  const UA = navigator.userAgent, IOS = /iPhone|iPad|iPod/.test(UA) || (/Mac/.test(UA) && navigator.maxTouchPoints > 1);
  const INAPP = /FBAN|FBAV|FB_IAB|Instagram|Line\/|WhatsApp|MicroMessenger|Snapchat|Discord/i.test(UA);
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let offline = 'checking', installEvt = null, waiting = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (tab !== 'map') render(); });
  addEventListener('appinstalled', () => { installEvt = null; render(); });

  const offlineLine = () => ({ ready: 'Ready offline', checking: 'Saving for offline use. Keep this open with signal.', off: 'Not saved for offline use yet. Open it again with signal.' }[offline]);
  function installCard() {
    if (installed()) return offline === 'ready' ? '<p class="note"><b>Ready offline.</b> This opens without signal now.</p>' : `<p class="warn">${offlineLine()}</p>`;
    if (INAPP) return `<div class="note"><h2>Open this in your browser first</h2><p>You are inside another app’s browser, which can’t save it for offline use. Open the menu here and choose to open it in ${IOS ? 'Safari' : 'Chrome'}.</p></div>`;
    if (IOS) return `<div class="note"><h2>Put this on your home screen</h2><p>Do this before ticking anything. The home-screen version keeps its own lists.</p><ol><li>Open this link in Safari.</li><li>Tap Share, then Add to Home Screen.</li><li>Open Trip from the home screen while you have signal.</li><li>Wait for Ready offline.</li></ol></div>`;
    return `<div class="note"><h2>Put this on your home screen</h2><p>It then opens like an app, with or without signal.</p>${installEvt ? '<button class="btn main" data-a="install">Install</button>' : '<ol><li>Open the browser menu.</li><li>Tap Add to home screen or Install.</li><li>Open Trip from the home screen and wait for Ready offline.</li></ol>'}</div>`;
  }

  /* ---------- Views ---------- */
  let tab = 'now', planDay = 0, mapDay = 0, list = 'before', map = null, watch = null, me = null, meMsg = '';
  const TABS = [['now', 'Now'], ['plan', 'Plan'], ['lists', 'Lists'], ['map', 'Map'], ['info', 'Info']];
  const count = k => { const a = S.lists[k].flatMap(s => s.items); return [a.filter(x => x.done).length, a.length]; };
  const listRow = k => { const [a, b] = count(k); return `<li><button class="go" data-a="list" data-k="${k}" data-fk="lr-${k}"><b>${T.LISTS[k].n}</b><span class="end">${a} of ${b}</span></button></li>`; };
  const upcoming = a => a.length ? `<ul class="next">${a.map(x => `<li><span>${esc(x.n)}</span><span>${hm(x.start)}</span></li>`).join('')}</ul>` : '';
  const tickbox = on => `<span class="box">${ICON.tick}</span>`;

  function vNow() {
    const c = clock();
    if (c.day < 0) {
      const items = dayItems(0), left = c.left / 6e4 + items[0].start;
      return `<div class="stack"><section class="sign" data-k="drive"><div><p class="when"><span>Pickups start in</span></p><h1>${dur(left > 1440 ? left - left % 60 : left)}</h1><p class="sub">${dayName(0)}, ${hm(items[0].start)}</p>
        <ul class="next">${T.DAYS.map((d, i) => `<li><span>${esc(planOn(i).n)}</span><span>${d}</span></li>`).join('')}</ul></div></section>
        ${installCard()}</div>
        <section class="block"><h2>Get ready</h2><ul class="rows">${listRow('before')}${listRow('packing')}${listRow('food')}</ul></section>
        <section class="block"><h2>See it on a trip day</h2><p class="quiet">Pick a day and time to see what this screen will show. Nothing you tick there is saved.</p><button class="btn" data-a="preview">Try a trip time</button></section>`;
    }
    if (c.day > 4) return `<section class="sign" data-k="drive"><div><p class="when"><span>Trip finished</span></p><h1>Home again</h1><p class="sub">Your lists and ticks are still on this phone.</p></div></section>`;
    const { items, cur, next, missed } = moment(c), late = shiftOf(c.day);
    let sign, acts = '';
    if (cur) {
      const pc = Math.min(100, Math.max(2, (c.min - cur.start) / (cur.end - cur.start) * 100));
      sign = `<section class="sign" data-k="${cur.k}"><div><p class="when"><span>Now</span><span>until ${hm(cur.end)}</span></p><h1>${esc(cur.n)}</h1>${cur.s ? `<p class="sub">${esc(cur.s)}</p>` : ''}
        <div class="bar" role="img" aria-label="${Math.round(pc)} percent through"><i style="width:${pc}%"></i></div><p class="sub">${dur(cur.end - c.min)} left</p>${upcoming(next.slice(0, 3))}</div></section>`;
      acts = `<div class="row"><button class="btn main" data-a="done" data-id="${cur.id}" data-day="${c.day}" data-fk="done">Done</button><button class="btn" data-a="open" data-id="${cur.id}" data-day="${c.day}" data-fk="det">Details</button>${cur.to ? dirBtn(cur.to) : ''}</div>`;
    } else if (next.length) {
      const n = next[0], first = !items.some(x => x.done) && n === items[0];
      sign = `<section class="sign" data-k="${n.k}"><div><p class="when"><span>${first ? 'First up' : 'Next'}</span><span>in ${dur(n.start - c.min)}</span></p><h1>${esc(n.n)}</h1><p class="sub">${hm(n.start)}${n.s ? `. ${esc(n.s)}` : ''}</p>${upcoming(next.slice(1, 4))}</div></section>`;
      acts = `<div class="row"><button class="btn" data-a="open" data-id="${n.id}" data-day="${c.day}" data-fk="det">Details</button>${n.to ? dirBtn(n.to) : ''}</div>`;
    } else if (c.day < 4) {
      const t = dayItems(c.day + 1);
      sign = `<section class="sign" data-k="home"><div><p class="when"><span>Tomorrow</span><span>${hm(t[0].start)} start</span></p><h1>${esc(planOn(c.day + 1).n)}</h1><p class="sub">Nothing left on today’s plan.</p>${upcoming(t.slice(0, 3))}</div></section>`;
    } else sign = `<section class="sign" data-k="drive"><div><p class="when"><span>${dayName(4)}</span></p><h1>That’s the trip</h1><p class="sub">Nothing left on the plan.</p></div></section>`;
    const movable = next.some(x => !x.pin);
    return `<div class="stack">${offline === 'ready' ? '' : installCard()}${sign}${acts}${warnings(c.day).map(w => `<p class="warn">${esc(w)}</p>`).join('')}</div>
      ${movable || late ? `<section class="block"><h2>${late ? `Running ${dur(late)} late` : 'Running late?'}</h2><p class="quiet">${late ? 'Later activities have moved. Ones with a fixed time have not.' : 'Move everything still to come.'}</p><div class="row"><button class="btn" data-a="late" data-m="15" data-fk="l15" ${movable ? '' : 'disabled'}>+15 min</button><button class="btn" data-a="late" data-m="30" data-fk="l30" ${movable ? '' : 'disabled'}>+30 min</button>${late ? '<button class="btn" data-a="unlate" data-fk="lu">Undo</button>' : ''}</div></section>` : ''}
      ${missed.length ? `<section class="block"><h2>Not ticked yet</h2><ul class="rows">${missed.map(x => `<li class="item"><button class="tick" role="checkbox" aria-checked="false" data-a="done" data-id="${x.id}" data-day="${c.day}" data-fk="m-${x.id}">${tickbox()}<span>${esc(x.n)}</span></button></li>`).join('')}</ul>${missed.length > 1 ? '<button class="link" data-a="doneall">Tick them all</button>' : ''}</section>` : ''}
      <section class="block"><h2>Today</h2><ul class="rows">
        <li><button class="go" data-a="change" data-day="${c.day}" data-fk="chg"><span><b>Change today’s plan</b><small>Weather, closures, tired legs</small></span><span class="end">${options(c.day).length ? 'Options' : ''}</span></button></li>
        <li><button class="go" data-a="fullday" data-fk="full"><span><b>See the whole day</b><small>${esc(planOn(c.day).n)}</small></span><span class="end">${items.filter(x => x.done).length} of ${items.length}</span></button></li>
        <li><div class="go"><b>Sunset</b><span class="end">${T.SUN[c.day][1]}</span></div></li></ul></section>`;
  }

  const dayTabs = (sel, a, extra = '') => `<div class="seg" role="group" aria-label="Day">${extra}${T.DAYS.map((d, i) => `<button data-a="${a}" data-day="${i}" data-fk="${a}${i}" aria-pressed="${sel === i}" aria-label="${dayName(i)}">${d}<small>${i + 2}</small></button>`).join('')}</div>`;

  function vPlan() {
    const i = planDay, P = planOn(i), c = clock(), items = dayItems(i), cur = c.day === i ? moment(c).cur : null, late = shiftOf(i), changed = S.plans[i] !== T.START[i];
    return `${dayTabs(i, 'pday')}<div class="dayhead"><h1>${esc(P.n)}</h1><p class="quiet">${esc(P.drive)}. Sunrise ${T.SUN[i][0]}, sunset ${T.SUN[i][1]}.</p></div>
      <div class="stack"><div class="row"><button class="btn" data-a="change" data-day="${i}" data-fk="chg">Change plan</button><button class="btn" data-a="daymap" data-fk="dm">Map</button></div>
      ${late ? `<p class="quiet">Moved ${dur(late)} later. <button class="link" data-a="resetlate" data-day="${i}">Back to the original times</button></p>` : ''}${changed && !late ? '<p class="quiet">This is a backup plan.</p>' : ''}${warnings(i).map(w => `<p class="warn">${esc(w)}</p>`).join('')}</div>
      <ul class="slots">${items.map(x => `<li class="slot${x.done ? ' done' : ''}${cur && cur.id === x.id ? ' now' : ''}" data-k="${x.k}"><time>${hm(x.start)}</time><i></i><button class="open" data-a="open" data-id="${x.id}" data-day="${i}" data-fk="o-${x.id}">${cur && cur.id === x.id ? '<span class="nowtag">Now</span>' : ''}<b>${esc(x.n)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ''}</button><button class="tickbtn" role="checkbox" aria-checked="${x.done}" aria-label="${esc(x.n)}" data-a="toggle" data-id="${x.id}" data-day="${i}" data-fk="t-${x.id}">${tickbox()}</button></li>`).join('')}</ul>`;
  }

  const LISTTABS = [['before', 'To do'], ['packing', 'Packing'], ['food', 'Shopping'], ['meals', 'Meals']];
  function vLists() {
    const seg = `<div class="seg" role="group" aria-label="List">${LISTTABS.map(([k, n]) => `<button data-a="list" data-k="${k}" data-fk="lt-${k}" aria-pressed="${list === k}">${n}</button>`).join('')}</div>`;
    if (list === 'meals') return `${seg}<h1>Meals for five</h1><p class="quiet">A suggested menu that matches the shopping list. Tap a meal to change it, and check allergies first.</p>${T.MEALS.map(m => `<section class="section"><header><h2>${dayName(m.day)}</h2></header><ul class="rows">${m.rows.map((r, n) => { const own = (S.meals[m.day] || {})[n]; return `<li><button class="go" data-a="meal" data-day="${m.day}" data-n="${n}" data-fk="me${m.day}${n}"><span><small>${r[0]}</small><b>${esc(own || r[1])}</b>${!own && r[2] ? `<small>${esc(r[2])}</small>` : ''}</span></button></li>`; }).join('')}</ul></section>`).join('')}`;
    const L = S.lists[list], [a, b] = count(list);
    return `${seg}<div class="tally"><h1>${T.LISTS[list].n}</h1><b>${a} of ${b}</b></div><div class="row"><button class="btn" data-a="hide" data-fk="hide" aria-pressed="${S.hide}">${S.hide ? 'Show ticked' : 'Hide ticked'}</button><button class="btn" data-a="copylist" data-fk="copy">Copy list</button></div>
      ${L.map((s, n) => { const rows = s.items.filter(x => !(S.hide && x.done)); return `<section class="section"><header><h2>${esc(s.s)}</h2><button class="link" data-a="add" data-n="${n}" data-fk="add${n}" aria-label="Add to ${esc(s.s)}">Add</button></header><ul class="rows">${rows.map(x => `<li class="item"><button class="tick" role="checkbox" aria-checked="${x.done}" data-a="tick" data-n="${n}" data-id="${x.id}" data-fk="k-${x.id}">${tickbox()}<span>${esc(x.n)}${x.q && list !== 'food' ? `<small>${esc(x.q)}</small>` : ''}</span>${x.q && list === 'food' ? `<em>${esc(x.q)}</em>` : ''}</button><button class="edit" data-a="edit" data-n="${n}" data-id="${x.id}" data-fk="e-${x.id}" aria-label="Edit ${esc(x.n)}">${ICON.edit}</button></li>`).join('') || `<li class="go quiet">${s.items.length ? 'All ticked.' : 'Nothing here yet.'}</li>`}</ul></section>`; }).join('')}
      <p style="margin-top:18px"><button class="link" data-a="untick">Untick everything in this list</button></p>`;
  }

  const dist = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * Math.cos((a[0] + b[0]) / 2 * r), y = b[0] - a[0]; return Math.hypot(x, y) * 111.2; };
  const kmText = k => k < 1 ? `${Math.round(k * 100) * 10} m` : `${k < 10 ? k.toFixed(1) : Math.round(k)} km`;
  const mapPlaces = () => planOn(mapDay).places.map(id => ({ id, ...T.PLACES[id] }));
  const helpHere = () => planOn(mapDay).help || ['hden', 'hmtb', 'halb'];
  function placeRows() {
    const row = p => `<li><a class="go" href="${esc(mapsLink(p.id))}" target="_blank" rel="noopener"><span><b>${esc(p.n)}</b>${me ? `<small>${kmText(dist([me.lat, me.lon], p.at))} from you in a straight line</small>` : ''}</span><span class="end">Directions</span></a></li>`;
    return mapPlaces().map(row).join('') + helpHere().map(id => row({ id, ...T.PLACES[id] })).join('');
  }
  function vMap() {
    return `${dayTabs(mapDay, 'mday')}<div class="map"><canvas tabindex="0" role="img" aria-label="Map of ${esc(planOn(mapDay).n)}. The places are listed below."></canvas><div class="zoom"><button class="btn" data-a="zin" aria-label="Zoom in">+</button><button class="btn" data-a="zout" aria-label="Zoom out">−</button></div></div>
      <div class="row me"><button class="btn" data-a="locate" data-fk="loc">${watch !== null ? 'Hide me' : 'Where am I?'}</button><button class="btn" data-a="fit">Whole route</button></div><p class="quiet" id="memsg" style="margin-top:8px">${esc(meMsg || 'Works offline. It is a sketch for getting your bearings, not for turn-by-turn driving.')}</p>
      <section class="block"><h2>Places</h2><p class="quiet">Directions opens ${S.maps === 'apple' ? 'Apple Maps' : 'Google Maps'}. Without signal, that needs the offline maps on your to-do list.</p><ul class="rows" id="places" style="margin-top:8px">${placeRows()}</ul></section>
      <p class="quiet" style="margin-top:14px">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> and Natural Earth.</p>`;
  }
  function startMap() { map = new TripMap(view.querySelector('canvas'), {}); map.me = me; const ps = mapPlaces(), have = new Set(ps.map(p => p.id)); ps.push(...['den', 'mtb', 'alb', 'koj', 'wil', 'perth'].filter(k => !have.has(k)).map(k => ({ id: k, extra: true, ...T.PLACES[k] })), ...helpHere().map(id => ({ id, ...T.PLACES[id] }))); map.set(planOn(mapDay).route, ps); }
  function stopWatch() { if (watch !== null) navigator.geolocation.clearWatch(watch); watch = null; }

  const goFresh = () => { if (S.go.at && nowMs() - S.go.at > 14 * 36e5) S.go = { at: 0, ok: {} }; return S.go.ok; };
  function goPanel() {
    const ok = goFresh(), n = T.GO.filter(g => ok[g[0]]).length;
    return `<ul class="rows keep">${T.GO.map(([k, a, b]) => `<li class="item"><button class="tick" role="checkbox" aria-checked="${!!ok[k]}" data-a="go" data-k="${k}" data-fk="g-${k}">${tickbox()}<span>${esc(a)}<small>${esc(b)}</small></span></button></li>`).join('')}</ul>
      <p class="${n === 5 ? 'note' : 'warn'}" style="margin-top:12px">${n === 5 ? '<b>Go.</b> All five are clear. Check the alerts once more before you leave.' : `${n} of 5 clear. Don’t go until all five are.`}</p><p class="quiet" style="margin-top:8px">These need signal to check, and clear themselves after 14 hours.</p>`;
  }
  const links = () => `<ul class="rows">${T.LINKS.map(([n, u, s]) => `<li><a class="go" href="${u}" target="_blank" rel="noopener"><span><b>${n}</b><small>${s}</small></span><span class="end">Open</span></a></li>`).join('')}</ul>`;

  let openInfo = new Set(['sos']);
  function vInfo() {
    const D = (id, n, body) => `<details data-id="${id}" ${openInfo.has(id) ? 'open' : ''}><summary data-fk="s-${id}">${n}${ICON.down}</summary><div>${body}</div></details>`;
    const num = ([n, t, s]) => `<li><a class="go" href="${tel(t)}"><span><b>${n}</b>${s ? `<small>${s}</small>` : ''}</span><span class="end">${t}</span></a></li>`;
    return `<h1 style="margin-bottom:14px">Info</h1>
    ${D('sos', 'Emergency', `<a class="sos" href="tel:000"><span>Call Triple Zero</span><span>000</span></a><p>Say where you are first. 000 can use any phone network in range. An iPhone 14 or later can text 000 by satellite when there is no signal: call 000 and follow the prompts.</p>
      <h3>Hospitals with emergency care</h3><ul class="rows">${T.HOSPITALS.map(([n, t, s]) => num([n, t, s])).join('')}</ul><h3>Other numbers</h3><ul class="rows">${T.NUMBERS.slice(1).map(num).join('')}</ul>`)}
    ${D('stay', 'House and bookings', `<ul class="rows"><li><div class="go"><b>Check in</b><span class="end">Sat 2 Jan, from 3:00 pm</span></div></li><li><div class="go"><b>Check out</b><span class="end">Wed 6 Jan, by 10:00 am</span></div></li><li><div class="go"><b>Booked for</b><span class="end">5 guests, 4 nights</span></div></li></ul>
      <h3>Your private notes</h3><p class="quiet">Saved on this phone only. They are not on the website and nobody else can see them.</p>${T.PRIVATE.map(([k, n, t]) => `<label>${n}${t === 'area' ? `<textarea data-priv="${k}" data-fk="p-${k}">${esc(S.priv[k])}</textarea>` : `<input type="${t}" data-priv="${k}" data-fk="p-${k}" value="${esc(S.priv[k])}" autocomplete="off">`}</label>`).join('')}
      <h3>Park pass</h3><p>One 5-day pass covers the car for the Stirling Range, Porongurup, Little Beach and The Gap. Bluff Knoll and the Granite Skywalk need no other ticket or booking. Print it and leave it on the dashboard. William Bay is free.</p>`)}
    ${D('bluff', 'Bluff Knoll: go or not', goPanel())}
    ${D('live', 'Live checks', `<p class="quiet">These need signal.</p>${links()}`)}
    ${D('safe', 'Staying safe', T.SAFETY.map(([n, a]) => `<h3>${n}</h3><ul class="bul">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join(''))}
    ${D('sun', 'Sunrise and sunset', `<table><thead><tr><th>Denmark</th><th>Sunrise</th><th>Sunset</th></tr></thead><tbody>${T.SUN.map((s, i) => `<tr><td>${T.DAYS[i]} ${i + 2} Jan</td><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}</tbody></table>`)}
    ${D('app', 'This app', `<div class="stack"><p><b>${offlineLine()}</b></p>${saveOK ? '' : '<p class="warn">This browser is blocking storage, so ticks won’t be kept.</p>'}${installed() ? '' : installCard()}
      <p>Each phone keeps its own ticks, times and lists. Changes here don’t show on anyone else’s phone.</p>
      <div class="row"><button class="btn" data-a="share">Share the link</button>${pre ? '' : '<button class="btn" data-a="preview">Try a trip time</button>'}</div>
      <label>Appearance<select data-set="theme" data-fk="theme">${[['auto', 'Match the phone'], ['light', 'Light, best in sun'], ['dark', 'Dark, best at night']].map(([v, n]) => `<option value="${v}" ${S.theme === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label>Directions open in<select data-set="maps" data-fk="maps"><option value="google" ${S.maps === 'google' ? 'selected' : ''}>Google Maps</option><option value="apple" ${S.maps === 'apple' ? 'selected' : ''}>Apple Maps</option></select></label>
      <button class="link" data-a="reset">Clear everything on this phone</button></div>`)}`;
  }

  function drawPreview() {
    const el = $('#preview'); el.hidden = !pre; if (!pre) { el.innerHTML = ''; return; }
    if (el.firstChild) { el.querySelector('output').textContent = hm(pre.min); return; }
    el.innerHTML = `<div><div class="line"><span>Trying a trip time. Nothing is saved.</span><button class="btn" data-a="unpreview">Exit</button></div><div class="set"><select aria-label="Day" data-pre="day">${T.DAYS.map((d, i) => `<option value="${i}" ${pre.day === i ? 'selected' : ''}>${d} ${i + 2}</option>`).join('')}</select><input type="range" min="0" max="1435" step="5" value="${pre.min}" aria-label="Time" data-pre="min"><output style="white-space:nowrap;font-weight:800;min-width:76px;text-align:right">${hm(pre.min)}</output></div></div>`;
  }

  function header() {
    const c = clock(); $('#topday').textContent = phoneDate();
    const other = !pre && new Date().getTimezoneOffset() !== -480;
    $('#topclock').innerHTML = `${other ? '<small>Perth time</small>' : ''}${hm(c.min)}`;
  }
  function theme() { const dark = S.theme === 'dark' || (S.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.toggleAttribute('data-dark', dark); document.querySelectorAll('meta[name=theme-color]').forEach(m => { m.content = dark ? '#1c1f21' : '#ffffff'; }); }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { theme(); if (map) map.draw(); });

  function render(top) {
    header(); theme(); drawPreview();
    if ($('#tabs').dataset.on !== tab) $('#tabs').innerHTML = `<ul>${TABS.map(([k, n]) => `<li><button data-a="tab" data-k="${k}" data-fk="tab-${k}" ${tab === k ? 'aria-current="page"' : ''}>${ICON[k]}<span>${n}</span></button></li>`).join('')}</ul>`;
    $('#tabs').dataset.on = tab;
    const fk = document.activeElement?.dataset?.fk;
    if (map) { map.destroy(); map = null; }
    view.innerHTML = { now: vNow, plan: vPlan, lists: vLists, map: vMap, info: vInfo }[tab]();
    if (tab === 'map') startMap();
    if (top) scrollTo(0, 0);
    if (fk) document.querySelector(`[data-fk="${CSS.escape(fk)}"]`)?.focus({ preventScroll: true });
  }
  function go(t) { if (t !== 'map') { stopWatch(); me = null; meMsg = ''; } tab = t; if (location.hash.slice(1) !== t) location.hash = t; render(true); }
  addEventListener('hashchange', () => { const t = location.hash.slice(1); if (t !== tab && TABS.some(x => x[0] === t)) { if (sheet.open) sheet.close(); go(t); } });

  /* ---------- Sheets ---------- */
  function openSheet(title, body, sub = '') {
    sheet.innerHTML = `<div class="sheet"><div class="sheethead"><div><h2 id="sheet-title">${esc(title)}</h2>${sub ? `<p class="quiet">${sub}</p>` : ''}</div><button class="x" data-a="close" aria-label="Close">${ICON.x}</button></div>${body}</div>`;
    if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0;
  }
  sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener('close', () => { sheet.innerHTML = ''; sheetItem = null; });
  let sheetItem = null;
  function itemSheet(day, id) {
    const x = dayItems(day).find(y => y.id === id); if (!x) return sheet.close(); sheetItem = [day, id];
    const m = x.meal !== undefined ? T.MEALS[x.meal].rows.findIndex(r => r[0] === 'Dinner') : -1, own = m >= 0 && (S.meals[x.meal] || {})[m];
    openSheet(x.n, `${x.s ? `<p>${esc(x.s)}</p>` : ''}${m >= 0 ? `<p><b>${esc(own || T.MEALS[x.meal].rows[m][1])}</b></p>${!own ? `<p class="quiet">${esc(T.MEALS[x.meal].rows[m][2])}</p>` : ''}` : ''}${x.x ? `<ul class="bul">${x.x.map(y => `<li>${esc(y)}</li>`).join('')}</ul>` : ''}${x.go ? `<div style="margin-top:12px">${goPanel()}</div><h3 style="margin-top:18px">Where to look</h3>${links()}` : ''}
      <div class="acts"><button class="btn main" data-a="toggle" data-day="${day}" data-id="${id}" data-close="1">${x.done ? 'Not done yet' : 'Done'}</button>${x.to ? dirBtn(x.to) : ''}${x.list ? `<button class="btn" data-a="list" data-k="${x.list}">Open the meal plan</button>` : ''}</div>`, `${T.DAYS[day]}, ${hm(x.start)} to ${hm(x.end)}`);
  }
  function changeSheet(i) {
    const o = options(i), cur = missing(S.plans);
    const effect = p => { const ch = p.map((v, n) => v !== S.plans[n] ? n : -1).filter(n => n >= 0), lost = missing(p).filter(x => !cur.includes(x)), got = cur.filter(x => !missing(p).includes(x)); return `<p class="quiet">${ch.map(n => `${T.DAYS_LONG[n]}: ${esc(planOn(n, p[n]).n)}.`).join(' ')}${lost.length ? ` Leaves out ${listing(lost)}.` : ''}${got.length ? ` Brings back ${listing(got)}.` : ''}</p>`; };
    const back = !T.START.every((p, n) => p === S.plans[n]);
    openSheet(`Change ${T.DAYS_LONG[i]}`, `<ul class="rows" style="margin-top:12px">${o.map(({ b, p }) => `<li class="opt"><h3>${esc(b.q)}</h3><p>${esc(b.a)}</p>${b.w ? `<p><b>${esc(b.w)}</b></p>` : ''}${effect(p)}<button class="btn" data-a="switch" data-id="${b.id}" data-day="${i}">Switch to this</button></li>`).join('')}${back ? `<li class="opt"><h3>Go back to the original plan</h3>${effect(T.START)}<button class="btn" data-a="original">Use the original plan</button></li>` : ''}${!o.length && !back ? '<li class="opt">There is no backup for this day.</li>' : ''}</ul>`, `Now: ${esc(planOn(i).n)}`);
  }
  // Switching during the day keeps the ticks and the delay for the part both plans share.
  function carry(c, was) {
    const now = dayItems(c.day), same = was.filter(x => x.start <= c.min).map(x => [x, now.find(y => y.n === x.n && y.base === x.base)]).filter(a => a[1]);
    if (!same.length) return;
    const done = S.done[c.day] = S.done[c.day] || {}; for (const [x, y] of same) if (x.done) done[y.id] = 1;
    const late = Math.max(0, ...was.filter(x => x.start >= same[same.length - 1][0].start).map(x => x.late)), used = new Set(same.map(a => a[1].id)), next = now.find(y => !y.pin && !used.has(y.id) && y.start + late > c.min);
    if (late && next) S.shift[c.day] = [{ from: next.id, min: late }];
  }
  function setPlans(p, msg) {
    const old = copyOf([S.plans, S.shift, S.done]), c = clock(), was = onTrip(c) && p[c.day] !== S.plans[c.day] && dayItems(c.day);
    p.forEach((v, n) => { if (v !== S.plans[n]) delete S.shift[n]; }); S.plans = p; if (was) carry(c, was); save(); sheet.close(); render();
    toast(msg, () => { [S.plans, S.shift, S.done] = old; save(); render(); });
  }
  function editSheet(n, id) {
    const s = S.lists[list][n], x = id ? s.items.find(y => y.id === id) : { n: '', q: '' };
    const lab = list === 'food' ? 'Amount' : list === 'packing' ? (n === 1 ? 'Who is bringing it' : 'Amount or note') : 'Note';
    openSheet(id ? 'Edit item' : `Add to ${s.s}`, `<form data-form="item" data-n="${n}" data-id="${id || ''}"><label>Item<input type="text" name="n" value="${esc(x.n)}" required maxlength="120" autocomplete="off"></label><label>${lab}<input type="text" name="q" value="${esc(x.q)}" maxlength="80" autocomplete="off"></label><div class="acts"><button class="btn main">${id ? 'Save' : 'Add'}</button>${id ? `<button type="button" class="btn" data-a="del" data-n="${n}" data-id="${id}">Delete</button>` : ''}</div></form>`);
    if (!id) sheet.querySelector('input').focus();
  }

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg, undo) {
    const el = $('#toast'); el.innerHTML = `<div><span>${esc(msg)}</span>${undo ? '<button>Undo</button>' : ''}</div>`; clearTimeout(toastT);
    if (undo) el.querySelector('button').onclick = () => { el.innerHTML = ''; undo(); };
    toastT = setTimeout(() => { el.innerHTML = ''; }, undo ? 7000 : 4000);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch { openSheet('Copy this text', `<textarea style="min-height:240px" readonly>${esc(text)}</textarea>`); const t = sheet.querySelector('textarea'); t.focus(); t.select(); }
  }

  /* ---------- Actions ---------- */
  const setDone = (day, id, on) => { S.done[day] = S.done[day] || {}; if (on) S.done[day][id] = 1; else delete S.done[day][id]; save(); };
  const find = (n, id) => S.lists[list][n].items.find(x => x.id === id);
  const ACT = {
    tab: d => { const c = clock(); if (d.k === 'plan' && tab !== 'plan') planDay = onTrip(c) ? c.day : planDay; if (d.k === 'map' && tab !== 'map') mapDay = onTrip(c) ? c.day : mapDay; go(d.k); },
    close: () => sheet.close(),
    open: d => itemSheet(+d.day, d.id),
    done: d => { setDone(d.day, d.id, true); render(); toast('Ticked off', () => { setDone(d.day, d.id, false); render(); }); },
    doneall: () => { const c = clock(), m = moment(c).missed; m.forEach(x => setDone(c.day, x.id, true)); render(); toast('All ticked', () => { m.forEach(x => setDone(c.day, x.id, false)); render(); }); },
    toggle: d => { const on = !(S.done[d.day] || {})[d.id]; setDone(d.day, d.id, on); if (d.close) sheet.close(); render(); },
    late: d => {
      const c = clock(), n = moment(c).next.find(x => !x.pin); if (!n) return;
      (S.shift[c.day] = S.shift[c.day] || []).push({ from: n.id, min: +d.m }); save(); render(); toast(`Moved ${d.m} min later`);
    },
    unlate: () => { const c = clock(), a = S.shift[c.day] || []; a.pop(); if (!a.length) delete S.shift[c.day]; save(); render(); },
    resetlate: d => { delete S.shift[d.day]; save(); render(); },
    change: d => changeSheet(+d.day),
    switch: d => { const o = options(+d.day).find(x => x.b.id === d.id); if (o) setPlans(o.p, 'Plan changed'); },
    original: () => setPlans(T.START.slice(), 'Back to the original plan'),
    fullday: () => { planDay = clock().day; go('plan'); },
    pday: d => { planDay = +d.day; render(); },
    mday: d => { mapDay = +d.day; render(); },
    daymap: () => { mapDay = planDay; go('map'); },
    list: d => { list = d.k; if (sheet.open) sheet.close(); if (tab === 'lists') render(true); else go('lists'); },
    tick: d => { const x = find(+d.n, d.id); x.done = !x.done; save(); render(); },
    edit: d => editSheet(+d.n, d.id),
    add: d => editSheet(+d.n),
    del: d => { const s = S.lists[list][+d.n], i = s.items.findIndex(x => x.id === d.id), [x] = s.items.splice(i, 1); save(); sheet.close(); render(); toast('Deleted', () => { s.items.splice(i, 0, x); save(); render(); }); },
    hide: () => { S.hide = !S.hide; save(); render(); },
    untick: () => { const was = S.lists[list].flatMap(s => s.items.filter(x => x.done)); if (!was.length) return toast('Nothing is ticked'); was.forEach(x => { x.done = false; }); save(); render(); toast('All unticked', () => { was.forEach(x => { x.done = true; }); save(); render(); }); },
    copylist: () => copy(`${T.LISTS[list].n}\n\n${S.lists[list].map(s => `${s.s}\n${s.items.map(x => `${x.done ? '[x]' : '[ ]'} ${x.n}${x.q ? ` (${x.q})` : ''}`).join('\n')}`).join('\n\n')}`, 'List copied. Paste it into the group chat.'),
    meal: d => { const r = T.MEALS[+d.day].rows[+d.n], own = (S.meals[d.day] || {})[d.n]; openSheet(`${T.DAYS_LONG[d.day]} ${r[0].toLowerCase()}`, `<form data-form="meal" data-day="${d.day}" data-n="${d.n}"><label>What you’re having<input type="text" name="n" value="${esc(own || r[1])}" maxlength="140" autocomplete="off"></label><div class="acts"><button class="btn main">Save</button>${own ? '<button class="btn" name="back" value="1">Use the suggestion</button>' : ''}</div></form>`); },
    go: d => { const ok = goFresh(); if (ok[d.k]) delete ok[d.k]; else ok[d.k] = 1; if (!S.go.at || Object.keys(ok).length === 1) S.go.at = nowMs(); save(); if (sheet.open && sheetItem) { const y = sheet.scrollTop; itemSheet(...sheetItem); sheet.scrollTop = y; sheet.querySelector(`[data-fk="g-${d.k}"]`)?.focus({ preventScroll: true }); } else render(); },
    needaddr: () => { if (sheet.open) sheet.close(); openInfo.add('stay'); go('info'); toast('Add the house address first'); view.querySelector('[data-priv=address]')?.focus(); },
    zin: () => map?.zoom(1.6), zout: () => map?.zoom(1 / 1.6), fit: () => { map?.fit(); map?.draw(); },
    locate: () => {
      if (watch !== null) { stopWatch(); me = null; meMsg = ''; return render(); }
      if (!navigator.geolocation) { meMsg = 'This browser can’t share your location.'; return render(); }
      meMsg = 'Finding you. Without signal this can take a minute outdoors.'; let first = true;
      watch = navigator.geolocation.watchPosition(p => {
        me = { lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy }; meMsg = `Within about ${kmText(Math.max(me.acc, 10) / 1000)}.`;
        if (!map) return; map.me = me; if (first) { first = false; const c = [me.lon, me.lat]; if (me.lat < -31 && me.lat > -36 && me.lon > 114 && me.lon < 121) { map.fit(c); } else meMsg = 'You are outside the area this map covers.'; }
        map.draw(); $('#memsg').textContent = meMsg; $('#places').innerHTML = placeRows();
      }, e => { stopWatch(); me = null; meMsg = e.code === 1 ? 'Location is turned off for this app. Allow it in your phone’s settings.' : 'Couldn’t find your location. Try again outdoors.'; if (tab === 'map') render(); }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 90000 });
      render();
    },
    preview: () => { real = S; pre = { day: 1, min: 530 }; S = copyOf(real); go('now'); },
    unpreview: () => { pre = null; S = real; if (sheet.open) sheet.close(); go('now'); },
    install: async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); },
    share: async () => { const url = location.origin + location.pathname.replace(/index\.html$/, ''); if (navigator.share) { try { await navigator.share({ title: 'Great Southern trip', url }); } catch { } } else copy(url, 'Link copied'); },
    reset: () => openSheet('Clear everything?', '<p>This removes your ticks, list changes, plan changes and private notes from this phone. It can’t be undone.</p><div class="acts"><button class="btn main" data-a="reset2">Clear everything</button><button class="btn" data-a="close">Keep it</button></div>'),
    reset2: () => { if (pre) pre = null; S = real = fresh(); save(); sheet.close(); go('now'); toast('Cleared'); },
    update: () => { waiting?.postMessage('skip'); },
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) ACT[b.dataset.a]?.(b.dataset); });
  document.addEventListener('submit', e => {
    const f = e.target, d = f.dataset; if (!d.form) return; e.preventDefault(); const v = new FormData(f), n = String(v.get('n') || '').trim();
    if (d.form === 'item') { if (!n) return; const q = String(v.get('q') || '').trim(); if (d.id) Object.assign(find(+d.n, d.id), { n, q }); else S.lists[list][+d.n].items.push({ id: uid(), n, q, done: false }); }
    if (d.form === 'meal') { const m = S.meals[d.day] = S.meals[d.day] || {}; if (!n || e.submitter?.name === 'back' || n === T.MEALS[+d.day].rows[+d.n][1]) delete m[d.n]; else m[d.n] = n; }
    save(); sheet.close(); render();
  });
  document.addEventListener('input', e => {
    const d = e.target.dataset; if (d.priv) { S.priv[d.priv] = e.target.value; save(); }
    if (d.pre && pre) { pre[d.pre] = +e.target.value; if (d.pre === 'day') { planDay = pre.day; mapDay = pre.day; } render(); }
  });
  document.addEventListener('change', e => { const d = e.target.dataset; if (d.set) { S[d.set] = e.target.value; save(); render(); } });
  view.addEventListener('toggle', e => { const id = e.target.dataset?.id; if (id) e.target.open ? openInfo.add(id) : openInfo.delete(id); }, true);

  /* ---------- Ticking clock ---------- */
  // Don't redraw while a finger is down, or the tap would be lost.
  let last = '', down = false;
  addEventListener('pointerdown', () => { down = true; }, true);
  for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, () => { setTimeout(() => { down = false; }, 50); }, true);
  function beat() {
    const c = clock(), k = c.day + ':' + c.min; if (k === last || down) return; last = k; header();
    const typing = document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((tab === 'now' || tab === 'plan') && !sheet.open && !typing) render();
  }
  setInterval(beat, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = ''; beat(); checkOffline(); if (navigator.onLine) navigator.serviceWorker?.getRegistration().then(r => r?.update()).catch(() => {}); } });

  /* ---------- Offline copy ---------- */
  const NEED = ['index.html', 'app.css', 'app.js', 'data.js', 'map.js', 'mapdata.js', 'fonts/overpass-latin-wght-normal.woff2'];
  async function checkOffline() {
    let s = 'off';
    try {
      const reg = 'serviceWorker' in navigator && await navigator.serviceWorker.getRegistration();
      if (reg && !reg.active) s = 'checking';
      if (reg && reg.active) {
        const names = (await caches.keys()).filter(k => k.startsWith('gsrt-')); s = 'off';
        for (const k of names) { const c = await caches.open(k); if ((await Promise.all(NEED.map(f => c.match(f)))).every(Boolean)) s = 'ready'; }
        if (s === 'off' && navigator.onLine) { s = 'checking'; reg.active.postMessage('refill'); setTimeout(checkOffline, 4000); }
      }
    } catch { }
    if (s !== offline) { if (down) return setTimeout(checkOffline, 300); offline = s; if ((tab === 'now' || tab === 'info') && !sheet.open && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) render(); }
  }
  if ('serviceWorker' in navigator) {
    const had = !!navigator.serviceWorker.controller; let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloading) { reloading = true; location.reload(); } });
    navigator.serviceWorker.register('sw.js').then(reg => {
      const offer = w => { waiting = w; const el = $('#toast'); clearTimeout(toastT); el.innerHTML = '<div><span>A newer version is ready</span><button data-a="update">Update</button></div>'; };
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); if (w.state === 'activated') checkOffline(); }); });
      checkOffline();
    }).catch(() => { offline = 'off'; render(); });
    navigator.serviceWorker.ready.then(checkOffline);
  } else offline = 'off';
  try { navigator.storage?.persist?.(); } catch { }

  const c0 = clock(); if (onTrip(c0)) planDay = mapDay = c0.day;
  const h0 = location.hash.slice(1); if (TABS.some(x => x[0] === h0)) tab = h0;
  render();
  if (news) toast(news);
  document.fonts?.ready.then(() => map?.draw());
})();
