/**
 * Emblème SentinelGate : bouclier lumineux percé d'une serrure.
 * `id` doit être unique dans la page (il nomme les dégradés SVG).
 */
export default function Emblem({ id, className = "h-7 w-7", glow = false }: { id: string; className?: string; glow?: boolean }) {
  return (
    <svg viewBox="0 0 32 36" className={`${className} ${glow ? "drop-shadow-[0_0_10px_rgb(34_211_238/0.6)]" : ""}`} aria-hidden>
      <defs>
        <linearGradient id={`${id}-or`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5f3fc" />
          <stop offset="0.45" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id={`${id}-fond`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e2a47" />
          <stop offset="1" stopColor="#061526" />
        </linearGradient>
      </defs>
      {/* bouclier */}
      <path d="M16 1 3 6v10c0 9 5.6 15.4 13 19 7.4-3.6 13-10 13-19V6L16 1z" fill={`url(#${id}-or)`} />
      <path d="M16 4 6 8v8c0 7.3 4.3 12.6 10 15.6 5.7-3 10-8.3 10-15.6V8L16 4z" fill={`url(#${id}-fond)`} />
      {/* filet intérieur */}
      <path d="M16 6.2 8 9.4V16c0 6 3.4 10.4 8 13.1 4.6-2.7 8-7.1 8-13.1V9.4l-8-3.2z" fill="none" stroke="#a5f3fc" strokeOpacity="0.45" strokeWidth="0.6" />
      {/* serrure */}
      <circle cx="16" cy="15" r="3.2" fill={`url(#${id}-or)`} />
      <path d="M14.6 17.2h2.8l1 6.2h-4.8l1-6.2z" fill={`url(#${id}-or)`} />
    </svg>
  );
}
