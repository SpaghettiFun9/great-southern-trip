// Offline sketch map: coast, main roads, today's route and a GPS dot, drawn on one canvas.
window.TripMap = class {
  constructor(canvas, opts) {
    this.c = canvas; this.x = canvas.getContext('2d'); this.opts = opts;
    this.me = null; this.route = []; this.places = []; this.pts = new Map();
    this.on = new AbortController(); const o = { signal: this.on.signal };
    canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); this.pts.set(e.pointerId, [e.offsetX, e.offsetY]); }, o);
    canvas.addEventListener('pointermove', e => this.move(e), o);
    for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, e => this.pts.delete(e.pointerId), o);
    canvas.addEventListener('wheel', e => { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.offsetX, e.offsetY); }, { passive: false, ...o });
    canvas.addEventListener('dblclick', e => this.zoom(2, e.offsetX, e.offsetY), o);
    canvas.addEventListener('keydown', e => {
      const k = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
      if (k) { this.ox += k[0]; this.oy += k[1]; this.draw(); e.preventDefault(); }
      if (e.key === '+' || e.key === '=') this.zoom(1.4); if (e.key === '-') this.zoom(1 / 1.4);
    }, o);
    this.ro = new ResizeObserver(() => { const first = !this.w; this.size(); if (first) this.fit(); this.draw(); });
    this.ro.observe(canvas);
  }
  destroy() { this.on.abort(); this.ro.disconnect(); }
  size() { const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 3); this.w = r.width; this.h = r.height; this.c.width = r.width * d; this.c.height = r.height * d; this.d = d; }
  // Local flat projection. Good to well under 1% over this area.
  p(lon, lat) { return [(lon - 117) * 0.827 * this.s + this.ox, (-34 - lat) * this.s + this.oy]; }
  set(route, places) { this.route = route; this.places = places; if (this.w) { this.fit(); this.draw(); } }
  fit(extra) {
    const pts = this.places.filter(p => p.at && p.kind !== 'help' && !p.extra).map(p => [p.at[1], p.at[0]]);
    this.route.forEach(k => pts.push(...MAPDATA.roads[k])); if (extra) pts.push(extra); if (!pts.length || !this.w) return;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), L = 34, R = 66, V = 40;
    this.s = Math.min((this.w - L - R) / Math.max((b - a) * 0.827, 0.01), (this.h - V * 2) / Math.max(d - c, 0.01));
    this.ox = (this.w + L - R) / 2 - ((a + b) / 2 - 117) * 0.827 * this.s; this.oy = this.h / 2 - (-34 - (c + d) / 2) * this.s;
  }
  zoom(f, x = this.w / 2, y = this.h / 2) { const n = Math.min(Math.max(this.s * f, 60), 60000); f = n / this.s; this.s = n; this.ox = x + (this.ox - x) * f; this.oy = y + (this.oy - y) * f; this.draw(); }
  centre(lon, lat, s) { if (s) this.s = Math.max(this.s, s); const [x, y] = this.p(lon, lat); this.ox += this.w / 2 - x; this.oy += this.h / 2 - y; this.draw(); }
  move(e) {
    if (!this.pts.has(e.pointerId)) return; const was = [...this.pts.values()].map(p => p.slice()); const old = this.pts.get(e.pointerId);
    this.pts.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (this.pts.size === 1) { this.ox += e.offsetX - old[0]; this.oy += e.offsetY - old[1]; this.draw(); }
    else if (this.pts.size === 2) {
      const now = [...this.pts.values()], len = q => Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]), mid = q => [(q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2];
      const m0 = mid(was), m1 = mid(now); this.ox += m1[0] - m0[0]; this.oy += m1[1] - m0[1]; this.zoom(len(now) / Math.max(len(was), 1), m1[0], m1[1]);
    }
  }
  line(pts, close) { const x = this.x; x.beginPath(); pts.forEach((q, i) => { const [a, b] = this.p(q[0], q[1]); i ? x.lineTo(a, b) : x.moveTo(a, b); }); if (close) x.closePath(); }
  // Same as line(), with the corners rounded off, for roads.
  road(pts) {
    const x = this.x, q = pts.map(c => this.p(c[0], c[1])), n = q.length; x.beginPath(); x.moveTo(...q[0]);
    for (let i = 1; i < n - 1; i++) x.quadraticCurveTo(...q[i], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2);
    x.lineTo(...q[n - 1]);
  }
  draw() {
    if (!this.w || !this.s) return; const x = this.x, css = getComputedStyle(this.c), v = n => css.getPropertyValue(n).trim();
    x.setTransform(this.d, 0, 0, this.d, 0, 0); x.lineJoin = x.lineCap = 'round';
    x.fillStyle = v('--sea'); x.fillRect(0, 0, this.w, this.h);
    x.fillStyle = v('--land'); this.line(MAPDATA.land, 1); x.fill(); x.strokeStyle = v('--shore'); x.lineWidth = 1; x.stroke();
    MAPDATA.islands.forEach(i => { this.line(i, 1); x.fill(); x.stroke(); });
    x.fillStyle = v('--bush'); MAPDATA.parks.forEach(k => { this.line(k, 1); x.fill(); });
    x.fillStyle = v('--sea'); this.line(MAPDATA.inlet, 1); x.fill(); x.stroke();
    x.strokeStyle = v('--road'); x.lineWidth = 2; for (const k in MAPDATA.roads) { this.road(MAPDATA.roads[k]); x.stroke(); }
    x.strokeStyle = v('--route'); x.lineWidth = 6; this.route.forEach(k => { this.road(MAPDATA.roads[k]); x.stroke(); });
    x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.setLineDash([7, 7]); this.route.forEach(k => { this.road(MAPDATA.roads[k]); x.stroke(); }); x.setLineDash([]);
    const col = { town: v('--ink'), sight: v('--brown'), stop: v('--blue'), help: v('--blue') }, boxes = [];
    const ps = this.places.filter(p => p.at).map(p => ({ ...p, xy: this.p(p.at[1], p.at[0]) })).filter(p => p.xy[0] > -40 && p.xy[1] > -20 && p.xy[0] < this.w + 40 && p.xy[1] < this.h + 20)
      .filter((p, i, a) => p.kind !== 'help' || !a.some(q => q.kind === 'town' && Math.hypot(q.xy[0] - p.xy[0], q.xy[1] - p.xy[1]) < 22));
    ps.forEach(p => { const [a, b] = p.xy; boxes.push([a - 8, b - 8, a + 8, b + 8]); });
    ps.forEach(p => {
      const [a, b] = p.xy; x.lineWidth = 2; x.strokeStyle = v('--ground'); x.fillStyle = col[p.kind]; x.beginPath();
      if (p.kind === 'help') { x.rect(a - 8, b - 8, 16, 16); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.fillRect(a - 1.5, b - 5, 3, 10); x.fillRect(a - 5, b - 1.5, 10, 3); }
      else { x.arc(a, b, p.kind === 'town' ? 5 : 7, 0, 7); x.fill(); x.stroke(); }
    });
    x.textBaseline = 'middle';
    ps.sort((a, b) => (a.kind === 'help') - (b.kind === 'help')).forEach(p => {
      if (p.kind === 'help' && this.s < 900) return;
      const [a, b] = p.xy; x.font = `${p.kind === 'town' ? 700 : 600} 14px Overpass, sans-serif`; const w = x.measureText(p.n).width;
      const spots = [[a + 12, b], [a - 12 - w, b], [a - w / 2, b - 18], [a - w / 2, b + 18]];
      for (const [lx, ly] of spots) {
        const box = [lx - 2, ly - 9, lx + w + 2, ly + 9];
        if (box[0] < 2 || box[2] > this.w - 2 || box[1] < 2 || box[3] > this.h - 2) continue;
        if (boxes.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])) continue;
        boxes.push(box); x.lineWidth = 4; x.strokeStyle = v('--ground'); x.strokeText(p.n, lx, ly); x.fillStyle = v('--ink'); x.fillText(p.n, lx, ly); break;
      }
    });
    if (this.me) {
      const [a, b] = this.p(this.me.lon, this.me.lat), r = this.me.acc / 111320 * this.s;
      x.fillStyle = 'rgba(11,78,162,.18)'; x.beginPath(); x.arc(a, b, Math.max(r, 14), 0, 7); x.fill();
      x.fillStyle = '#0b4ea2'; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.arc(a, b, 8, 0, 7); x.fill(); x.stroke();
    }
    const steps = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100], km = steps.filter(k => k / 111.32 * this.s < 110).pop() || 0.1, px = km / 111.32 * this.s;
    x.strokeStyle = v('--ink'); x.lineWidth = 2; x.beginPath(); x.moveTo(12, this.h - 18); x.lineTo(12, this.h - 12); x.lineTo(12 + px, this.h - 12); x.lineTo(12 + px, this.h - 18); x.stroke();
    x.font = '600 13px Overpass, sans-serif'; x.fillStyle = v('--ink'); x.fillText(km < 1 ? km * 1000 + ' m' : km + ' km', 18, this.h - 24);
  }
};
