'use client';

import { useEffect, useRef } from 'react';

// Live cosmic background canvas: multi-layer drifting starfield, subtle
// constellation filaments, interactive pointer starlight links, drifting nebula
// motes, and periodic shooting stars. Reads active theme tokens dynamically.
const TAU = Math.PI * 2;
const DEFAULT_PALETTE = [
  '52, 211, 153',
  '56, 189, 248',
  '129, 140, 248',
  '226, 232, 240',
];

function readThemePalette() {
  const styles = getComputedStyle(document.documentElement);
  const c1 = styles.getPropertyValue('--accent-csv').trim() || DEFAULT_PALETTE[0];
  const c2 = styles.getPropertyValue('--accent-2-csv').trim() || DEFAULT_PALETTE[1];
  const c3 = styles.getPropertyValue('--accent-3-csv').trim() || DEFAULT_PALETTE[2];
  return [c1, c2, c3, '226, 232, 240'];
}

export default function Particles({
  className = 'fx-particles',
  density = 13500,
  min = 52,
  max = 135,
  speed = 1,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let stars = [];
    let motes = [];
    let meteors = [];
    let palette = readThemePalette();
    let frame = 0;
    let running = true;
    let nextMeteorAt = performance.now() + 280;
    const pointer = { x: -9999, y: -9999, active: false };

    const seed = () => {
      const count = Math.round(Math.min(max, Math.max(min, (w * h) / density)));
      stars = Array.from({ length: count }, (_, i) => {
        const depth = 0.6 + Math.random() * 1.25;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.42 * depth * speed,
          vy: (-0.12 - Math.random() * 0.28) * depth * speed,
          r: (0.85 + Math.random() * 1.35) * (0.65 + depth * 0.35),
          baseAlpha: 0.3 + Math.random() * 0.38,
          twinkleSpeed: 0.0024 + Math.random() * 0.0036,
          phase: Math.random() * TAU,
          slot: i % 4,
          sparkle: Math.random() > 0.72,
          hub: i % 3 === 0,
        };
      });

      const moteCount = w > 768 ? 5 : 3;
      motes = Array.from({ length: moteCount }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22 * speed,
        vy: (Math.random() - 0.5) * 0.18 * speed,
        r: 90 + Math.random() * 110,
        slot: i % 3,
        phase: Math.random() * TAU,
      }));
    };

    const spawnMeteor = () => {
      const fromRight = Math.random() > 0.3;
      const startX = fromRight ? w * (0.42 + Math.random() * 0.55) : w * (0.05 + Math.random() * 0.42);
      const startY = h * (0.03 + Math.random() * 0.38);
      const angle = fromRight ? Math.PI * (0.74 + Math.random() * 0.08) : Math.PI * (0.2 + Math.random() * 0.08);
      const velocity = 6.2 + Math.random() * 3.2;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        length: 88 + Math.random() * 64,
        life: 0,
        maxLife: 42 + Math.random() * 20,
        slot: Math.random() > 0.45 ? 0 : 1,
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const paint = (time) => {
      ctx.clearRect(0, 0, w, h);

      // 1. Live drifting cosmic nebula motes
      for (const m of motes) {
        if (running) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.x < -m.r) m.x = w + m.r;
          if (m.x > w + m.r) m.x = -m.r;
          if (m.y < -m.r) m.y = h + m.r;
          if (m.y > h + m.r) m.y = -m.r;
        }
        const mRgb = palette[m.slot];
        const pulse = 0.78 + 0.22 * Math.sin(time * 0.0007 + m.phase);
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
        grad.addColorStop(0, `rgba(${mRgb}, ${0.065 * pulse})`);
        grad.addColorStop(0.55, `rgba(${mRgb}, ${0.025 * pulse})`);
        grad.addColorStop(1, `rgba(${mRgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, TAU);
        ctx.fill();
      }

      // 2. Update & draw stars
      for (const s of stars) {
        if (running) {
          const sway = Math.sin(time * 0.0008 + s.phase) * 0.08;
          s.x += s.vx + sway;
          s.y += s.vy;
          if (s.x < -16) s.x = w + 16;
          if (s.x > w + 16) s.x = -16;
          if (s.y < -16) s.y = h + 16;
          if (s.y > h + 16) s.y = -16;
        }

        const twinkle = 0.6 + 0.4 * Math.sin(time * s.twinkleSpeed + s.phase);
        let alpha = s.baseAlpha * twinkle;

        // Brighten near cursor
        if (pointer.active) {
          const dx = pointer.x - s.x;
          const dy = pointer.y - s.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 25600) {
            const boost = 1 - Math.sqrt(d2) / 160;
            alpha = Math.min(0.85, alpha + boost * 0.32);
          }
        }

        const sRgb = palette[s.slot];

        // Soft halo
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.2, 0, TAU);
        ctx.fillStyle = `rgba(${sRgb},${alpha * 0.22})`;
        ctx.fill();

        // Crisp star core
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, TAU);
        ctx.fillStyle = `rgba(${sRgb},${alpha})`;
        ctx.fill();

        // 4-point star flare
        if (s.sparkle && alpha > 0.26) {
          const arm = s.r * 4.6;
          ctx.strokeStyle = `rgba(${sRgb},${alpha * 0.52})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }

      // 3. Subtle shifting constellation filaments + pointer starlight links
      const linkDist = 96;
      const linkDistSq = linkDist * linkDist;
      ctx.lineWidth = 0.7;

      for (let i = 0; i < stars.length; i += 1) {
        const a = stars[i];
        if (!a.hub) continue;

        if (pointer.active) {
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pd2 = pdx * pdx + pdy * pdy;
          if (pd2 < 22500) {
            const pAlpha = (1 - Math.sqrt(pd2) / 150) * 0.24;
            ctx.strokeStyle = `rgba(${palette[0]}, ${pAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < stars.length; j += 1) {
          const b = stars[j];
          if (!b.hub) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const lineAlpha = (1 - Math.sqrt(d2) / linkDist) * 0.11;
            ctx.strokeStyle = `rgba(${palette[1]}, ${lineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 4. Live shooting stars / meteors
      if (running) {
        if (time >= nextMeteorAt && meteors.length < 3) {
          spawnMeteor();
          nextMeteorAt = time + 1200 + Math.random() * 1500;
        }

        for (let i = meteors.length - 1; i >= 0; i -= 1) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;

          const progress = m.life / m.maxLife;
          const fade = Math.sin(Math.min(1, progress) * Math.PI);
          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;

          const metRgb = palette[m.slot];
          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${0.78 * fade})`);
          grad.addColorStop(0.22, `rgba(${metRgb}, ${0.58 * fade})`);
          grad.addColorStop(0.55, `rgba(${palette[1]}, ${0.24 * fade})`);
          grad.addColorStop(1, `rgba(${metRgb}, 0)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.8, 0, TAU);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.88 * fade})`;
          ctx.fill();

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
          }
        }
      }
    };

    const loop = (time) => {
      if (!running) return;
      paint(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    const onTheme = () => {
      palette = readThemePalette();
    };

    const onResize = () => {
      resize();
      paint(performance.now());
    };
    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running) start();
      else cancelAnimationFrame(frame);
    };

    resize();
    start();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('themechange', onTheme);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('themechange', onTheme);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [density, min, max, speed]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
