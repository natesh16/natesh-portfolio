// Live ambient cosmic layer: flowing aurora ribbons and drifting nebula glows
// that sit above section backgrounds (z-index: 1) and below content (.in, z-index: 2).
export default function BackgroundFX() {
  return (
    <div className="fx" aria-hidden="true">
      <div className="fx-aurora fx-aurora-a" />
      <div className="fx-aurora fx-aurora-b" />
      <div className="fx-orb fx-orb-a" />
      <div className="fx-orb fx-orb-b" />
      <div className="fx-orb fx-orb-c" />
    </div>
  );
}
