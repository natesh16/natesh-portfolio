// Minimal celestial telemetry and orbital accents in the page margins.
// Thin strokes, low contrast, and slow motion add atmospheric depth without
// competing with content.
export default function LineAccents() {
  return (
    <div className="accents" aria-hidden="true">
      <span className="acc acc-line-v" />
      <span className="acc acc-line-h" />
      <span className="acc acc-plus">+</span>
      <span className="acc acc-cross">✦</span>
      <span className="acc acc-square" />

      <svg className="acc acc-ring" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="52" stroke="currentColor" strokeDasharray="2 10" strokeWidth="1" />
        <circle cx="60" cy="60" r="36" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="18 14" strokeWidth="0.8" />
        <circle cx="60" cy="8" r="2.4" fill="var(--mint)" />
        <circle cx="24" cy="60" r="1.8" fill="var(--nebula-cyan)" />
      </svg>
    </div>
  );
}
