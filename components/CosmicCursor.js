'use client';

import { useEffect, useRef } from 'react';

// Cosmic cursor animation: spring-smoothed orbital reticle, soft nebula aura,
// interactive hover ring morphing, stardust particle trail, and click ripple.
// Active only on fine-pointer (mouse/trackpad) devices; completely non-blocking.
const TAU = Math.PI * 2;
const DEFAULT_COLORS = [
  '52, 211, 153',
  '56, 189, 248',
  '129, 140, 248',
  '255, 255, 255',
];

function readCursorPalette() {
  const styles = getComputedStyle(document.documentElement);
  const c1 = styles.getPropertyValue('--accent-csv').trim() || DEFAULT_COLORS[0];
  const c2 = styles.getPropertyValue('--accent-2-csv').trim() || DEFAULT_COLORS[1];
  const c3 = styles.getPropertyValue('--accent-3-csv').trim() || DEFAULT_COLORS[2];
  return [c1, c2, c3, '255, 255, 255'];
}

export default function CosmicCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const auraRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const aura = auraRef.current;
    const canvas = canvasRef.current;
    if (!ring || !dot || !aura || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let palette = readCursorPalette();
    let raf = 0;
    let visible = false;
    let hovering = false;
    let pressing = false;

    const target = { x: w / 2, y: h / 2 };
    const current = { x: w / 2, y: h / 2 };
    const auraPos = { x: w / 2, y: h / 2 };
    let lastSpawn = { x: w / 2, y: h / 2 };

    const sparks = [];
    const ripples = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnSparks = (x, y, count, speedScale = 1) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * TAU;
        const speed = (0.5 + Math.random() * 1.9) * speedScale;
        sparks.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          r: 1.1 + Math.random() * 1.9,
          life: 0,
          maxLife: 24 + Math.random() * 18,
          rgb: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      if (sparks.length > 90) sparks.splice(0, sparks.length - 90);
    };

    const setVisibility = (show) => {
      visible = show;
      const op = show ? '1' : '0';
      ring.style.opacity = op;
      dot.style.opacity = op;
      aura.style.opacity = show ? '1' : '0';
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        current.x = target.x;
        current.y = target.y;
        auraPos.x = target.x;
        auraPos.y = target.y;
        lastSpawn.x = target.x;
        lastSpawn.y = target.y;
        setVisibility(true);
      }

      const dist = Math.hypot(target.x - lastSpawn.x, target.y - lastSpawn.y);
      if (dist > 10) {
        spawnSparks(target.x, target.y, Math.min(3, Math.ceil(dist / 14)), 0.85);
        lastSpawn.x = target.x;
        lastSpawn.y = target.y;
      }

      const el = e.target instanceof Element ? e.target : null;
      const isInteractive = Boolean(
        el?.closest('a, button, input, textarea, select, [role="button"], summary')
      );
      if (isInteractive !== hovering) {
        hovering = isInteractive;
        ring.classList.toggle('is-hover', hovering);
        dot.classList.toggle('is-hover', hovering);
      }
    };

    const onDown = (e) => {
      pressing = true;
      ring.classList.add('is-press');
      spawnSparks(e.clientX, e.clientY, 12, 1.8);
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 6,
        maxR: 46,
        life: 0,
        maxLife: 28,
      });
    };

    const onUp = () => {
      pressing = false;
      ring.classList.remove('is-press');
    };

    const onLeave = () => {
      setVisibility(false);
    };

    const tick = () => {
      const ease = 0.22;
      const auraEase = 0.1;

      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      auraPos.x += (target.x - auraPos.x) * auraEase;
      auraPos.y += (target.y - auraPos.y) * auraEase;

      dot.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) scale(${
        pressing ? 0.84 : hovering ? 1.45 : 1
      })`;
      aura.style.transform = `translate3d(${auraPos.x}px, ${auraPos.y}px, 0)`;

      ctx.clearRect(0, 0, w, h);

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life += 1;

        const alpha = 1 - s.life / s.maxLife;
        if (alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 2.4, 0, TAU);
        ctx.fillStyle = `rgba(${s.rgb}, ${alpha * 0.24})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * alpha, 0, TAU);
        ctx.fillStyle = `rgba(${s.rgb}, ${alpha * 0.92})`;
        ctx.fill();
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.life += 1;
        const p = rp.life / rp.maxLife;
        if (p >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const radius = rp.r + (rp.maxR - rp.r) * (1 - Math.pow(1 - p, 2));
        const alpha = (1 - p) * 0.65;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, radius, 0, TAU);
        ctx.strokeStyle = `rgba(${palette[0]}, ${alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      raf = requestAnimationFrame(tick);
    };

    const onTheme = () => {
      palette = readCursorPalette();
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('themechange', onTheme);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('themechange', onTheme);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="cosmic-cursor-layer" aria-hidden="true">
      <div ref={auraRef} className="cosmic-cursor-aura" />
      <canvas ref={canvasRef} className="cosmic-cursor-canvas" />
      <div ref={ringRef} className="cosmic-cursor-ring">
        <span className="cosmic-cursor-orbit" />
      </div>
      <div ref={dotRef} className="cosmic-cursor-dot" />
    </div>
  );
}
