// Mindforward logo: the word "Mindforward" only (Marco 2026-12-13: the old mascot is gone everywhere).
// live: kept so existing callers still compile; it no longer adds anything.
export function MindforwardLogo({ className = "", size = 32 }: { className?: string; size?: number; live?: boolean }) {
  return (
    <span className={`flex items-center text-white ${className}`}>
      <span className="whitespace-nowrap font-extrabold leading-none tracking-[-0.03em]" style={{ fontSize: `min(${Math.round(size * 0.8)}px, 6vw)` }}>Mindforward</span>
    </span>
  );
}
