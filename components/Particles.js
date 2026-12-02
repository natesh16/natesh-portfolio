'use client';

import { useEffect, useRef } from 'react';

// Very quiet dust field. No connecting lines and no cursor reactions: just a
// handful of slow, low-contrast dots so the background has depth without
// pulling attention away from the copy.
const TAU = Math.PI * 2;

export default function Particles({
  className = 'fx-particles',
  color = '16, 185, 129',
  density = 32000,
  min = 16,
  max = 44,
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
    let dots = [];
    let frame = 0;
    let running = true;
    let lastPaint = 0;

    const seed = () => {
      const count = Math.round(Math.min(max, Math.max(min, (w * h) / density)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12 * speed,
        vy: (Math.random() - 0.5) * 0.12 * speed,
        r: 0.9 + Math.random() * 1.1,
        a: 0.14 + Math.random() * 0.18,
        phase: Math.random() * TAU,
        wobble: 0.0005 + Math.random() * 0.0009,
      }));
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
      const drift = media.matches ? 0.35 : 1;

      for (const d of dots) {
        if (running) {
          d.x += (d.vx + Math.sin(time * d.wobble + d.phase) * 0.06) * drift;
          d.y += (d.vy + Math.cos(time * d.wobble + d.phase) * 0.06) * drift;
          if (d.x < -12) d.x = w + 12;
          if (d.x > w + 12) d.x = -12;
          if (d.y < -12) d.y = h + 12;
          if (d.y > h + 12) d.y = -12;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * 3, 0, TAU);
        ctx.fillStyle = `rgba(${color},${d.a * 0.28})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, TAU);
        ctx.fillStyle = `rgba(${color},${d.a})`;
        ctx.fill();
      }
    };

    const loop = (time) => {
      if (!running) return;
      if (!media.matches || time - lastPaint > 32) {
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
  }, [color, density, min, max, speed]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
