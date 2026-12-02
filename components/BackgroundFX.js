// Ambient decoration layer: a dot grid, drifting editorial shapes and a few
// page-edge labels. The particle constellation now lives in <Particles /> and
// covers the whole viewport, so this component stays purely CSS-driven.
export default function BackgroundFX() {
  return (
    <div className="fx" aria-hidden="true">
      <div className="fx-orb fx-orb-a" />
      <div className="fx-orb fx-orb-b" />
      <div className="fx-orb fx-orb-c" />
    </div>
  );
}
