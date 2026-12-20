'use client';

import { useEffect, useRef } from 'react';

// Layered cosmic orbital graphic for the hero section: an obsidian eclipse
// planet with atmospheric rim light, tilted telemetry rings, orbiting moons,
// constellation vector paths, and pulsing 4-point star flares.
export default function SpaceGraphics() {
  const stageRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      targetX = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.5)));
      targetY = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)));
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      el.style.setProperty('--px', `${(currentX * 14).toFixed(2)}px`);
      el.style.setProperty('--py', `${(currentY * 14).toFixed(2)}px`);
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={stageRef} className="space-stage" aria-hidden="true">
      {/* Ambient nebula & eclipse glow */}
      <div className="space-nebula space-nebula-emerald" />
      <div className="space-nebula space-nebula-cyan" />
      <div className="space-nebula space-nebula-indigo" />

      {/* Outer radar / telemetry orbit */}
      <div className="space-orbit space-orbit-outer">
        <span className="space-satellite space-satellite-cyan" />
        <span className="space-satellite space-satellite-indigo" />
      </div>

      {/* Mid tilted planetary ring */}
      <div className="space-orbit space-orbit-mid">
        <span className="space-satellite space-satellite-mint" />
      </div>

      {/* Core vector cosmic assembly */}
      <svg
        className="space-svg"
        viewBox="0 0 460 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="planetCore" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="var(--planet-hi)" />
            <stop offset="48%" stopColor="var(--planet-mid)" />
            <stop offset="84%" stopColor="var(--cosmos-end)" />
            <stop offset="100%" stopColor="#05070c" />
          </radialGradient>

          <radialGradient id="planetAtmosphere" cx="74%" cy="28%" r="65%">
            <stop offset="0%" stopColor="var(--mint)" stopOpacity="0.48" />
            <stop offset="45%" stopColor="var(--nebula-cyan)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0b0d12" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="ringMintCyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--mint)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="var(--nebula-cyan)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--nebula-indigo)" stopOpacity="0.15" />
          </linearGradient>

          <linearGradient id="ringFade" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--nebula-cyan)" stopOpacity="0.55" />
            <stop offset="60%" stopColor="var(--mint)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--nebula-indigo)" stopOpacity="0.45" />
          </linearGradient>

          <radialGradient id="coronaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="58%" stopColor="var(--mint)" stopOpacity="0.16" />
            <stop offset="78%" stopColor="var(--nebula-cyan)" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#0b0d12" stopOpacity="0" />
          </radialGradient>

          <clipPath id="planetClip">
            <circle cx="230" cy="230" r="88" />
          </clipPath>
        </defs>

        {/* Soft eclipse corona */}
        <circle cx="230" cy="230" r="148" fill="url(#coronaGlow)" />

        {/* Constellation vector lines */}
        <g className="space-constellation" stroke="var(--nebula-cyan)" strokeOpacity="0.22" strokeWidth="1">
          <path d="M58 118 L112 84 L164 110" strokeDasharray="3 4" />
          <path d="M324 72 L378 108 L404 166" strokeDasharray="3 4" />
          <path d="M72 328 L128 372 L192 384" strokeDasharray="3 4" />
          <circle cx="58" cy="118" r="2" fill="var(--mint)" stroke="none" />
          <circle cx="112" cy="84" r="2.5" fill="#e2e8f0" stroke="none" />
          <circle cx="164" cy="110" r="1.8" fill="var(--nebula-cyan)" stroke="none" />
          <circle cx="324" cy="72" r="2" fill="var(--nebula-indigo)" stroke="none" />
          <circle cx="378" cy="108" r="2.5" fill="var(--mint)" stroke="none" />
          <circle cx="404" cy="166" r="1.8" fill="#e2e8f0" stroke="none" />
          <circle cx="72" cy="328" r="2" fill="var(--nebula-cyan)" stroke="none" />
          <circle cx="128" cy="372" r="2.2" fill="var(--mint)" stroke="none" />
          <circle cx="192" cy="384" r="1.6" fill="var(--nebula-indigo)" stroke="none" />
        </g>

        {/* Outer dashed telemetry circle */}
        <g className="space-telemetry-ring">
          <circle
            cx="230"
            cy="230"
            r="192"
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1"
            strokeDasharray="2 10"
          />
          <circle
            cx="230"
            cy="230"
            r="172"
            stroke="url(#ringFade)"
            strokeWidth="1"
            strokeDasharray="48 18 10 24"
          />
        </g>

        {/* Back half of planetary rings */}
        <g transform="rotate(-22 230 230)">
          <path
            d="M 60 230 A 170 50 0 0 1 400 230"
            stroke="url(#ringMintCyan)"
            strokeWidth="1.4"
            strokeOpacity="0.45"
          />
          <path
            d="M 88 230 A 142 38 0 0 1 372 230"
            stroke="var(--nebula-cyan)"
            strokeWidth="1"
            strokeOpacity="0.32"
            strokeDasharray="4 6"
          />
        </g>

        {/* Planet sphere */}
        <g clipPath="url(#planetClip)">
          <circle cx="230" cy="230" r="88" fill="url(#planetCore)" />
          <circle cx="230" cy="230" r="88" fill="url(#planetAtmosphere)" />
          {/* Subtle orbital latitude arcs across planet surface */}
          <ellipse
            cx="230"
            cy="230"
            rx="94"
            ry="28"
            transform="rotate(-22 230 230)"
            stroke="var(--mint)"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <ellipse
            cx="230"
            cy="208"
            rx="78"
            ry="20"
            transform="rotate(-22 230 208)"
            stroke="var(--nebula-cyan)"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          {/* Subtle terminator highlight crescent */}
          <path
            d="M 185 152 A 88 88 0 0 1 304 276 A 76 76 0 0 0 185 152 Z"
            fill="var(--mint)"
            fillOpacity="0.12"
          />
        </g>

        {/* Planet crisp rim stroke */}
        <circle
          cx="230"
          cy="230"
          r="88"
          stroke="url(#ringMintCyan)"
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />

        {/* Front half of planetary rings */}
        <g transform="rotate(-22 230 230)">
          <path
            className="space-ring-flow"
            d="M 400 230 A 170 50 0 0 1 60 230"
            stroke="url(#ringMintCyan)"
            strokeWidth="1.8"
          />
          <path
            d="M 372 230 A 142 38 0 0 1 88 230"
            stroke="var(--mint-pale)"
            strokeWidth="1"
            strokeOpacity="0.45"
            strokeDasharray="6 8"
          />
        </g>

        {/* Pulsing 4-point starbursts */}
        <g className="space-starburst space-starburst-a" transform="translate(362 94)">
          <path
            d="M0 -10 L2.3 -2.3 L10 0 L2.3 2.3 L0 10 L-2.3 2.3 L-10 0 L-2.3 -2.3 Z"
            fill="var(--mint)"
          />
        </g>
        <g className="space-starburst space-starburst-b" transform="translate(92 152)">
          <path
            d="M0 -7 L1.6 -1.6 L7 0 L1.6 1.6 L0 7 L-1.6 1.6 L-7 0 L-1.6 -1.6 Z"
            fill="var(--nebula-cyan)"
          />
        </g>
        <g className="space-starburst space-starburst-c" transform="translate(342 356)">
          <path
            d="M0 -8 L1.8 -1.8 L8 0 L1.8 1.8 L0 8 L-1.8 1.8 L-8 0 L-1.8 -1.8 Z"
            fill="var(--nebula-indigo)"
          />
        </g>
      </svg>

      {/* Subtle telemetry badge */}
      <div className="space-hud-tag">
        <span className="space-hud-dot" />
        <span>ORBITAL SYSTEM // V2.6</span>
      </div>
    </div>
  );
}
