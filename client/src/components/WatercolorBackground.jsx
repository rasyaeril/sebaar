export default function WatercolorBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: -1 }}>
      <div style={{ position: 'absolute', width: 250, height: 250, background: 'radial-gradient(circle, rgba(244,160,160,0.44) 0%, transparent 60%)', borderRadius: '50%', top: 20, left: -40 }} />
      <div style={{ position: 'absolute', width: 180, height: 180, background: 'radial-gradient(circle, rgba(255,214,222,0.4) 0%, transparent 60%)', borderRadius: '50%', top: 140, right: -30 }} />
      <div style={{ position: 'absolute', width: 320, height: 320, background: 'radial-gradient(circle, rgba(201,122,138,0.25) 0%, transparent 55%)', borderRadius: '50%', bottom: -80, left: 60 }} />
    </div>
  );
}
