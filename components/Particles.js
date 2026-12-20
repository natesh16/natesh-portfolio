'use client';

import { useEffect, useRef } from 'react';

// Cosmic starfield canvas: multi-depth twinkling stars in aurora mint,
// celestial cyan, nebula indigo, and crisp starlight, paired with occasional
// slow meteor streaks. Respects prefers-reduced-motion and pauses off-tab.
const TAU = Math.PI * 2;
const STAR_PALETTE = [
  '52, 211, 153',  // aurora mint
  '56, 189, 248',  // celestial cyan
  '165, 180, 252', // nebula indigo
  '226, 232, 240', // starlight
];

export default function Particles({
  className = 'fx-particles',
  density = 24000,
  min = 24,
  max = 64,
  speed = 1,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let stars = [];
    let meteors = [];
    let frame = 0;
    let running = true;
    let lastPaint = 0;
    let nextMeteorAt = performance.now() + 2600;

    const seed = () => {
      const count = Math.round(Math.min(max, Math.max(min, (w * h) / density)));
      stars = Array.from({ length: count }, (_, i) => {
        const depth = 0.45 + Math.random() * 0.95;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.08 * depth * speed,
          vy: (Math.random() - 0.5) * 0.08 * depth * speed,
          r: (0.7 + Math.random() * 1.15) * depth,
          baseAlpha: 0.14 + Math.random() * 0.24,
          twinkleSpeed: 0.001 + Math.random() * 0.0022,
          phase: Math.random() * TAU,
          rgb: STAR_PALETTE[i % STAR_PALETTE.length],
          sparkle: Math.random() > 0.82,
        };
      });
    };

    const spawnMeteor = () => {
      const fromRight = Math.random() > 0.35;
      const startX = fromRight ? w * (0.45 + Math.random() * 0.5) : w * (0.1 + Math.random() * 0.4);
      const startY = h * (0.04 + Math.random() * 0.32);
      const angle = fromRight ? Math.PI * 0.78 : Math.PI * 0.24;
      const velocity = 4.6 + Math.random() * 2.4;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        length: 68 + Math.random() * 48,
        life: 0,
        maxLife: 48 + Math.random() * 22,
        rgb: Math.random() > 0.45 ? '52, 211, 153' : '56, 189, 248',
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
      const reduced = media.matches;
      const drift = reduced ? 0.2 : 1;

      for (const s of stars) {
        if (running) {
          s.x += s.vx * drift;
          s.y += s.vy * drift;
          if (s.x < -12) s.x = w + 12;
          if (s.x > w + 12) s.x = -12;
          if (s.y < -12) s.y = h + 12;
          if (s.y > h + 12) s.y = -12;
        }

        const twinkle = reduced ? 1 : 0.65 + 0.35 * Math.sin(time * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        // Soft atmospheric halo
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 3.1, 0, TAU);
        ctx.fillStyle = `rgba(${s.rgb},${alpha * 0.22})`;
        ctx.fill();

        // Crisp star core
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, TAU);
        ctx.fillStyle = `rgba(${s.rgb},${alpha})`;
        ctx.fill();

        // Subtle 4-point diffraction spikes on bright stars
        if (s.sparkle && alpha > 0.22) {
          const arm = s.r * 4.2;
          ctx.strokeStyle = `rgba(${s.rgb},${alpha * 0.48})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }

      if (!reduced && running) {
        if (time >= nextMeteorAt && meteors.length < 2) {
          spawnMeteor();
          nextMeteorAt = time + 3800 + Math.random() * 4400;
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

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(${m.rgb},${0.55 * fade})`);
          grad.addColorStop(0.35, `rgba(56, 189, 248,${0.26 * fade})`);
          grad.addColorStop(1, `rgba(${m.rgb}, 0)`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.6, 0, TAU);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.72 * fade})`;
          ctx.fill();

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1);
          }
        }
      }
    };

    const loop = (time) => {
      if (!running) return;
      if (!media.matches || time - lastPaint > 48) {
        paint(time);
        lastPaint = time;
      }
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      paint(performance.now());
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running) start();
      else cancelAnimationFrame(frame);
    };

    resize();
    start();
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [density, min, max, speed]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
