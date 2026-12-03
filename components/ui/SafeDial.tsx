import type { ReactNode } from "react";

// Cadran de coffre-fort (style interface lumineuse) : la couronne graduée « compose un code » (rotation, pause, retour),
// le centre reste fixe et peut afficher une valeur. Purement décoratif.

const graduations = Array.from({ length: 100 }, (_, i) => {
  const a = (i / 100) * Math.PI * 2 - Math.PI / 2;
  const long = i % 10 === 0;
  const moyen = i % 5 === 0;
  const r1 = 88;
  const r2 = long ? 76 : moyen ? 80 : 83;
  return {
    x1: 100 + r1 * Math.cos(a),
    y1: 100 + r1 * Math.sin(a),
    x2: 100 + r2 * Math.cos(a),
    y2: 100 + r2 * Math.sin(a),
    largeur: long ? 1.4 : 0.7,
  };
});

const chiffres = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
  return { v: i * 10, x: 100 + 66 * Math.cos(a), y: 100 + 66 * Math.sin(a) + 3 };
});

export default function SafeDial({ id, children, className = "" }: { id: string; children?: ReactNode; className?: string }) {
  // positionné en relatif sauf si l'appelant le place lui-même (absolute/fixed)
  const position = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  return (
    <div className={`${position} grid place-items-center ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`${id}-laiton`} cx="0.35" cy="0.3" r="0.9">
            <stop offset="0" stopColor="#1e3a5f" />
            <stop offset="0.5" stopColor="#132540" />
            <stop offset="1" stopColor="#0b1a30" />
          </radialGradient>
          <radialGradient id={`${id}-centre`} cx="0.4" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#0d1a2e" />
            <stop offset="1" stopColor="#070f1e" />
          </radialGradient>
        </defs>
        {/* couronne fixe */}
        <circle cx="100" cy="100" r="98" fill={`url(#${id}-laiton)`} />
        <circle cx="100" cy="100" r="92" fill="none" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="0.8" />
        {/* repère fixe en haut */}
        <path d="M100 2 L95 10 L105 10 Z" fill="#5ee6f7" />
        {/* couronne graduée qui compose le code */}
        <g className="animate-[composer_16s_var(--ease-doux)_infinite]" style={{ transformOrigin: "100px 100px" }}>
          {graduations.map((g, i) => (
            <line key={i} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} stroke="#7dd3fc" strokeWidth={g.largeur} strokeLinecap="round" />
          ))}
          {chiffres.map((c) => (
            <text key={c.v} x={c.x} y={c.y} textAnchor="middle" fontSize="9" fill="#7dd3fc" fontFamily="var(--font-mono)">
              {c.v}
            </text>
          ))}
        </g>
        {/* centre fixe */}
        <circle cx="100" cy="100" r="50" fill={`url(#${id}-centre)`} stroke="#38bdf8" strokeWidth="1" />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}
