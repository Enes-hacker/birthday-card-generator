// Animated canvas environments. One engine, five moods.
const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const GLYPHS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789HAPPYBIRTHDAY";

export class FX {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {string} mode  vice | matrix | pana | party | cyber
   * @param {{scale?: number, intensity?: number}} opts
   */
  constructor(canvas, mode, opts = {}) {
    this.c = canvas;
    this.ctx = canvas.getContext("2d");
    this.mode = mode;
    this.intensity = opts.intensity ?? 1;
    this.t = 0;
    this.raf = 0;
    this.running = false;
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.onVis = () => (document.hidden ? this.pause() : this.play());
    document.addEventListener("visibilitychange", this.onVis);
    this.resize();
  }

  setMode(mode) {
    this.mode = mode;
    this.init();
    if (!this.running) this.frame();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = this.c.getBoundingClientRect();
    this.w = Math.max(1, r.width);
    this.h = Math.max(1, r.height);
    this.c.width = Math.round(this.w * dpr);
    this.c.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.init();
    if (!this.running) this.frame();
  }

  init() {
    const { w, h } = this;
    const rnd = Math.random;
    if (this.mode === "matrix") {
      this.fs = Math.max(12, Math.min(18, w / 60));
      const cols = Math.ceil(w / this.fs);
      this.drops = Array.from({ length: cols }, () => ({
        y: rnd() * -h,
        v: 0.6 + rnd() * 1.4,
        len: 8 + Math.floor(rnd() * 22),
        chars: Array.from({ length: 40 }, () => GLYPHS[(rnd() * GLYPHS.length) | 0]),
      }));
    } else if (this.mode === "party") {
      this.bubbles = Array.from({ length: Math.round((w * h) / 26000) + 8 }, () => this.bubble(true));
    } else if (this.mode === "cyber") {
      this.rain = Array.from({ length: Math.round((w * h) / 5000) + 20 }, () => ({
        x: rnd() * w, y: rnd() * h, v: 6 + rnd() * 10, l: 8 + rnd() * 22,
      }));
    } else if (this.mode === "pana") {
      this.dust = [];
    } else if (this.mode === "blocks") {
      const B = Math.max(28, Math.round(w / 40));
      this.B = B;
      this.clouds = Array.from({ length: 6 }, () => ({ x: rnd() * w, y: rnd() * h * 0.35, n: 3 + ((rnd() * 4) | 0), v: 0.15 + rnd() * 0.3 }));
      this.ground = Array.from({ length: Math.ceil(w / B) + 1 }, (_, i) => Math.round(3 + Math.sin(i * 0.4) * 1.2 + Math.sin(i * 0.13) * 1.5));
      this.stars = Array.from({ length: 80 }, () => ({ x: rnd() * w, y: rnd() * h * 0.6, s: rnd() }));
      this.cubes = Array.from({ length: 10 }, () => ({ x: rnd() * w, y: rnd() * h, s: 10 + rnd() * 18, v: 0.2 + rnd() * 0.5, c: ["#5fbf3a", "#8b5a2b", "#7d7d7d", "#4fe3e0", "#ffd54a"][(rnd() * 5) | 0] }));
    } else if (this.mode === "bricks") {
      const cols = ["#d01012", "#0055bf", "#f2cd37", "#237841", "#fe8a18", "#c870a0", "#36aebf"];
      this.bricks = Array.from({ length: Math.round((w * h) / 30000) + 10 }, () => ({
        x: rnd() * w, y: rnd() * h, u: 14 + rnd() * 16, wN: [1, 2, 2, 4][(rnd() * 4) | 0], hN: [1, 2][(rnd() * 2) | 0],
        r: rnd() * 6, vr: (rnd() - 0.5) * 0.01, v: 0.25 + rnd() * 0.6, c: cols[(rnd() * cols.length) | 0],
      }));
    } else if (this.mode === "fight") {
      this.dust = Array.from({ length: 70 }, () => ({ x: rnd() * w, y: rnd() * h, r: rnd() * 2 + 0.4, v: rnd() * 0.3 + 0.05 }));
    } else if (this.mode === "vice") {
      this.stars = Array.from({ length: 70 }, () => ({ x: rnd(), y: rnd() * 0.5, s: rnd() }));
    }
  }

  bubble(anyY) {
    const cols = ["255,62,165", "62,240,255", "198,255,62", "255,224,62", "163,91,255"];
    return {
      x: Math.random() * this.w,
      y: anyY ? Math.random() * this.h : this.h + 60,
      r: 6 + Math.random() * 38,
      v: 0.2 + Math.random() * 0.6,
      c: cols[(Math.random() * cols.length) | 0],
      p: Math.random() * Math.PI * 2,
    };
  }

  play() {
    if (this.running || reduceMotion()) return this.frame();
    this.running = true;
    let last = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const dt = Math.min(50, now - last);
      last = now;
      this.t += dt / 1000;
      this.frame(dt / 16.67);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  pause() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.pause();
    this.ro.disconnect();
    document.removeEventListener("visibilitychange", this.onVis);
  }

  frame(k = 1) {
    const fn = this["draw_" + this.mode];
    if (fn) fn.call(this, k);
  }

  /* ---------- VICE: synthwave sun, perspective grid, stars ---------- */
  draw_vice() {
    const { ctx, w, h, t } = this;
    const hz = h * 0.58;
    const sky = ctx.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, "#0b0018");
    sky.addColorStop(0.6, "#2a0638");
    sky.addColorStop(1, "#5a0a4a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, hz);
    for (const s of this.stars) {
      ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.5 * Math.abs(Math.sin(t * 1.5 + s.s * 9))})`;
      ctx.fillRect(s.x * w, s.y * h, 1.5, 1.5);
    }
    // sun
    const R = Math.min(w, h) * 0.2;
    const cx = w * 0.5;
    const cy = hz - R * 0.25;
    const sg = ctx.createLinearGradient(0, cy - R, 0, cy + R);
    sg.addColorStop(0, "#ffe14d");
    sg.addColorStop(0.5, "#ff8a3d");
    sg.addColorStop(1, "#ff2bd6");
    ctx.save();
    ctx.shadowColor = "#ff2bd6";
    ctx.shadowBlur = 60;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.restore();
    // sun stripes
    ctx.fillStyle = "#2a0638";
    for (let i = 0; i < 7; i++) {
      const y = cy + R * (0.05 + i * 0.14) + ((t * 8) % (R * 0.14));
      const hh = 2 + i * 1.6;
      if (y < cy + R) ctx.fillRect(cx - R, y, R * 2, hh);
    }
    // ground
    const g = ctx.createLinearGradient(0, hz, 0, h);
    g.addColorStop(0, "#1a0024");
    g.addColorStop(1, "#05000a");
    ctx.fillStyle = g;
    ctx.fillRect(0, hz, w, h - hz);
    ctx.strokeStyle = "rgba(255,43,214,.55)";
    ctx.lineWidth = 1.2;
    ctx.shadowColor = "#ff2bd6";
    ctx.shadowBlur = 8;
    const off = (t * 0.6) % 1;
    for (let i = 0; i < 18; i++) {
      const p = (i + off) / 18;
      const y = hz + (h - hz) * p * p;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    for (let i = -20; i <= 20; i++) {
      ctx.beginPath();
      ctx.moveTo(cx + i * (w / 40), hz);
      ctx.lineTo(cx + i * (w / 4), h);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    // palm silhouettes
    this.palm(w * 0.08, hz + 4, h * 0.42, -0.08);
    this.palm(w * 0.93, hz + 4, h * 0.5, 0.1);
    this.palm(w * 0.82, hz + 4, h * 0.3, 0.05);
  }

  palm(x, base, H, lean) {
    const { ctx, t } = this;
    ctx.save();
    ctx.fillStyle = "#0a0012";
    ctx.strokeStyle = "#0a0012";
    ctx.lineWidth = Math.max(4, H * 0.035);
    ctx.lineCap = "round";
    const topX = x + H * lean;
    const topY = base - H;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.quadraticCurveTo(x + H * lean * 0.2, base - H * 0.5, topX, topY);
    ctx.stroke();
    const sway = Math.sin(t * 0.8 + x) * 0.05;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.5 + sway;
      const L = H * 0.38;
      ctx.lineWidth = Math.max(2, H * 0.018);
      ctx.beginPath();
      ctx.moveTo(topX, topY);
      ctx.quadraticCurveTo(
        topX + Math.cos(a) * L * 0.6, topY + Math.sin(a) * L * 0.6 - L * 0.15,
        topX + Math.cos(a) * L, topY + Math.sin(a) * L + L * 0.45
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- MATRIX: digital rain ---------- */
  draw_matrix(k = 1) {
    const { ctx, w, h, fs } = this;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    ctx.font = `${fs}px "Share Tech Mono", monospace`;
    ctx.textBaseline = "top";
    this.drops.forEach((d, i) => {
      d.y += d.v * k * fs * 0.25 * this.intensity;
      if (d.y - d.len * fs > h) {
        d.y = Math.random() * -h * 0.5;
        d.v = 0.6 + Math.random() * 1.4;
      }
      if (Math.random() < 0.05) d.chars[(Math.random() * d.chars.length) | 0] = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      const x = i * fs;
      for (let j = 0; j < d.len; j++) {
        const y = d.y - j * fs;
        if (y < -fs || y > h) continue;
        const a = 1 - j / d.len;
        ctx.fillStyle = j === 0 ? "rgba(220,255,230,.95)" : `rgba(0,255,102,${a * 0.75})`;
        ctx.fillText(d.chars[(j + ((d.y / fs) | 0)) % d.chars.length], x, y);
      }
    });
  }

  /* ---------- PANAVISION: projector flicker, grain, dust, scratches ---------- */
  draw_pana() {
    const { ctx, w, h, t } = this;
    const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, Math.max(w, h) * 0.75);
    const f = 0.9 + Math.random() * 0.1;
    g.addColorStop(0, `rgba(70,38,20,${0.9 * f})`);
    g.addColorStop(0.6, "#1c0f0a");
    g.addColorStop(1, "#070403");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // projector beam
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const bx = w * 0.5 + Math.sin(t * 0.3) * w * 0.02;
    const beam = ctx.createLinearGradient(bx, 0, bx, h);
    beam.addColorStop(0, "rgba(255,220,150,.10)");
    beam.addColorStop(1, "rgba(255,220,150,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(bx - 20, 0);
    ctx.lineTo(bx + 20, 0);
    ctx.lineTo(bx + w * 0.45, h);
    ctx.lineTo(bx - w * 0.45, h);
    ctx.fill();
    ctx.restore();
    // grain
    const n = Math.round((w * h) / 900);
    for (let i = 0; i < n; i++) {
      const v = Math.random() > 0.5 ? 255 : 0;
      ctx.fillStyle = `rgba(${v},${v * 0.9},${v * 0.7},${Math.random() * 0.08})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
    // scratches
    if (Math.random() < 0.15) {
      ctx.strokeStyle = "rgba(255,240,210,.18)";
      ctx.lineWidth = 1;
      const x = Math.random() * w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (Math.random() - 0.5) * 20, h);
      ctx.stroke();
    }
    // dust
    if (Math.random() < 0.3) this.dust.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 3 + 0.5, life: 3 });
    this.dust = this.dust.filter((d) => d.life-- > 0);
    ctx.fillStyle = "rgba(255,245,220,.35)";
    for (const d of this.dust) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ---------- PARTY: floating neon bokeh ---------- */
  draw_party(k = 1) {
    const { ctx, w, h, t } = this;
    ctx.fillStyle = "#07020f";
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    this.bubbles.forEach((b, i) => {
      b.y -= b.v * k * this.intensity;
      const x = b.x + Math.sin(t * 0.7 + b.p) * 18;
      if (b.y < -60) this.bubbles[i] = this.bubble(false);
      const g = ctx.createRadialGradient(x, b.y, 0, x, b.y, b.r);
      g.addColorStop(0, `rgba(${b.c},.35)`);
      g.addColorStop(0.7, `rgba(${b.c},.08)`);
      g.addColorStop(1, `rgba(${b.c},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  /* ---------- FIGHT: swinging bare bulb, dust, grime ---------- */
  draw_fight(k = 1) {
    const { ctx, w, h, t } = this;
    ctx.fillStyle = "#0d0a07";
    ctx.fillRect(0, 0, w, h);
    const sway = Math.sin(t * 1.1) * 0.22;
    const len = h * 0.32;
    const bx = w * 0.5 + Math.sin(sway) * len, by = Math.cos(sway) * len;
    const flick = Math.random() < 0.04 ? 0.35 : 1;
    const g = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(w, h) * 0.65);
    g.addColorStop(0, `rgba(255,214,140,${0.42 * flick})`);
    g.addColorStop(0.35, `rgba(150,110,60,${0.16 * flick})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#2a2118";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 0);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.save();
    ctx.shadowColor = "#ffd28a";
    ctx.shadowBlur = 40 * flick;
    ctx.fillStyle = `rgba(255,236,190,${flick})`;
    ctx.beginPath();
    ctx.arc(bx, by + 10, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    for (const d of this.dust) {
      d.y -= d.v * k;
      d.x += Math.sin(t + d.y * 0.01) * 0.2;
      if (d.y < 0) d.y = h;
      const near = 1 - Math.min(1, Math.hypot(d.x - bx, d.y - by) / (w * 0.5));
      ctx.fillStyle = `rgba(255,230,180,${0.08 + near * 0.5})`;
      ctx.fillRect(d.x, d.y, d.r, d.r);
    }
    const n = Math.round((w * h) / 1400);
    for (let i = 0; i < n; i++) {
      ctx.fillStyle = `rgba(${Math.random() > 0.5 ? "255,240,200" : "0,0,0"},${Math.random() * 0.07})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
    if (Math.random() < 0.02) {
      // subliminal frame flash
      ctx.fillStyle = "rgba(244,167,185,.06)";
      ctx.fillRect(0, 0, w, h);
    }
  }

  /* ---------- BLOCKS: pixel night sky, drifting clouds, blocky hills ---------- */
  draw_blocks(k = 1) {
    const { ctx, w, h, t, B } = this;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#070b22");
    sky.addColorStop(0.7, "#14204f");
    sky.addColorStop(1, "#1d2c63");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    for (const s of this.stars) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.6 * Math.abs(Math.sin(t + s.s * 10))})`;
      ctx.fillRect(Math.round(s.x / 4) * 4, Math.round(s.y / 4) * 4, 4, 4);
    }
    ctx.fillStyle = "#e9ecff";
    ctx.fillRect(w * 0.78, h * 0.12, B * 2, B * 2);
    ctx.fillStyle = "rgba(160,170,210,.6)";
    ctx.fillRect(w * 0.78 + B * 0.4, h * 0.12 + B * 0.5, B * 0.5, B * 0.5);
    for (const c of this.clouds) {
      c.x += c.v * k;
      if (c.x > w + 200) c.x = -c.n * B;
      ctx.fillStyle = "rgba(220,225,255,.18)";
      ctx.fillRect(Math.round(c.x / 4) * 4, c.y, c.n * B, B * 0.6);
      ctx.fillRect(Math.round(c.x / 4) * 4 + B, c.y - B * 0.4, (c.n - 2) * B, B * 0.4);
    }
    for (const q of this.cubes) {
      q.y -= q.v * k;
      if (q.y < -40) { q.y = h + 40; q.x = Math.random() * w; }
      ctx.fillStyle = q.c;
      ctx.globalAlpha = 0.35;
      ctx.fillRect(q.x, q.y, q.s, q.s);
      ctx.fillStyle = "rgba(255,255,255,.4)";
      ctx.fillRect(q.x, q.y, q.s, q.s * 0.25);
      ctx.globalAlpha = 1;
    }
    this.ground.forEach((g, i) => {
      for (let j = 0; j < g; j++) {
        const y = h - (j + 1) * B;
        ctx.fillStyle = j === g - 1 ? "#2f6b23" : j === g - 2 ? "#4a3423" : "#2c2c33";
        ctx.fillRect(i * B, y, B - 1, B - 1);
      }
    });
    // torches
    [0.12, 0.45, 0.88].forEach((f, idx) => {
      const i = Math.round((w * f) / B);
      const y = h - (this.ground[i] || 3) * B;
      const fl = 0.8 + Math.sin(t * 9 + idx) * 0.1 + Math.random() * 0.1;
      const g = ctx.createRadialGradient(i * B + B / 2, y - B, 0, i * B + B / 2, y - B, B * 5);
      g.addColorStop(0, `rgba(255,180,60,${0.35 * fl})`);
      g.addColorStop(1, "rgba(255,180,60,0)");
      ctx.fillStyle = g;
      ctx.fillRect(i * B - B * 5, y - B * 6, B * 11, B * 11);
      ctx.fillStyle = "#6b4a2b";
      ctx.fillRect(i * B + B * 0.42, y - B * 0.9, B * 0.16, B * 0.9);
      ctx.fillStyle = "#ffd25a";
      ctx.fillRect(i * B + B * 0.38, y - B * 1.15, B * 0.24, B * 0.26);
    });
  }

  /* ---------- BRICKS: drifting toy bricks ---------- */
  draw_bricks(k = 1) {
    const { ctx, w, h } = this;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0b1030");
    g.addColorStop(1, "#05060f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (const b of this.bricks) {
      b.y += b.v * k;
      b.r += b.vr * k;
      if (b.y > h + 80) { b.y = -80; b.x = Math.random() * w; }
      const bw = b.wN * b.u, bh = b.hN * b.u;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.r);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = "rgba(0,0,0,.5)";
      ctx.fillRect(-bw / 2 + 3, -bh / 2 + 4, bw, bh);
      ctx.fillStyle = b.c;
      ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
      for (let i = 0; i < b.wN; i++) for (let j = 0; j < b.hN; j++) {
        const cx = -bw / 2 + i * b.u + b.u / 2, cy = -bh / 2 + j * b.u + b.u / 2;
        ctx.fillStyle = "rgba(0,0,0,.28)";
        ctx.beginPath();
        ctx.arc(cx + 1.5, cy + 2, b.u * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.arc(cx, cy, b.u * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.35)";
        ctx.beginPath();
        ctx.arc(cx - b.u * 0.1, cy - b.u * 0.1, b.u * 0.12, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  /* ---------- CYBER: rain, skyline, glitch bars ---------- */
  draw_cyber(k = 1) {
    const { ctx, w, h, t } = this;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#03040f");
    g.addColorStop(1, "#14061f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // skyline
    if (!this.city || this.city.w !== w) {
      const b = [];
      let x = 0;
      while (x < w) {
        const bw = 30 + Math.random() * 70;
        b.push({ x, bw, bh: h * (0.15 + Math.random() * 0.4), lit: Math.random() });
        x += bw + 4;
      }
      this.city = { w, b };
    }
    for (const b of this.city.b) {
      ctx.fillStyle = "#0a0b1c";
      ctx.fillRect(b.x, h - b.bh, b.bw, b.bh);
      ctx.fillStyle = b.lit > 0.5 ? "rgba(0,240,255,.25)" : "rgba(255,42,109,.22)";
      for (let y = h - b.bh + 8; y < h - 6; y += 12)
        for (let x = b.x + 5; x < b.x + b.bw - 5; x += 10)
          if (((x * 7 + y * 13) | 0) % 5 === 0) ctx.fillRect(x, y, 4, 5);
    }
    // rain
    ctx.strokeStyle = "rgba(120,220,255,.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const r of this.rain) {
      r.y += r.v * k;
      r.x -= r.v * k * 0.12;
      if (r.y > h) { r.y = -r.l; r.x = Math.random() * w * 1.1; }
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - r.l * 0.12, r.y + r.l);
    }
    ctx.stroke();
    // glitch
    if (Math.sin(t * 3) > 0.96) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(0,240,255,.12)" : "rgba(255,42,109,.12)";
      ctx.fillRect(0, Math.random() * h, w, 2 + Math.random() * 18);
    }
  }
}

/* ---------- Confetti burst (one-shot) ---------- */
export function confetti(colors, { count = 160, origin } = {}) {
  if (reduceMotion()) return;
  const c = document.createElement("canvas");
  c.className = "confetti-layer";
  c.setAttribute("aria-hidden", "true");
  document.body.appendChild(c);
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = innerWidth, H = innerHeight;
  c.width = W * dpr;
  c.height = H * dpr;
  const ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  const ox = origin?.x ?? W / 2, oy = origin?.y ?? H * 0.45;
  const parts = Array.from({ length: count }, () => {
    const a = Math.random() * Math.PI * 2;
    const s = 4 + Math.random() * 10;
    return {
      x: ox, y: oy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6,
      w: 5 + Math.random() * 7, h: 8 + Math.random() * 10,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      c: colors[(Math.random() * colors.length) | 0],
    };
  });
  let life = 0;
  const step = () => {
    life++;
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.vy += 0.22; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.shadowColor = p.c;
      ctx.shadowBlur = 8;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)));
      ctx.restore();
    }
    if (life < 220) requestAnimationFrame(step);
    else c.remove();
  };
  requestAnimationFrame(step);
}
