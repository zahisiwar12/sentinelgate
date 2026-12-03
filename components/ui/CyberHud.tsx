import Icon, { type IconName } from "./Icon";

/**
 * Scène « interface de surveillance » : cadenas lumineux au centre, anneaux qui tournent
 * en sens opposés, balayage radar, ondes, et icônes de sécurité en orbite (elles restent droites).
 * Entièrement en SVG/CSS : aucune image à charger. Tout s'arrête si le mouvement réduit est demandé.
 */

const orbite: { icon: IconName; label: string }[] = [
  { icon: "globe", label: "Réseau" },
  { icon: "documents", label: "Journaux" },
  { icon: "courriel", label: "Alertes e-mail" },
  { icon: "bouclier", label: "Règles" },
  { icon: "oeil", label: "Surveillance" },
  { icon: "recherche", label: "Analyse" },
  { icon: "ecran", label: "Systèmes" },
  { icon: "nuage", label: "Services" },
];

// arcs segmentés de l'anneau intermédiaire
const segments = Array.from({ length: 24 }, (_, i) => i);

export default function CyberHud({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden>
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`${id}-coeur`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="0.6" stopColor="#0ea5e9" stopOpacity="0.08" />
            <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}-radar`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0.35" />
          </linearGradient>
          <filter id={`${id}-lueur`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="flou" />
            <feMerge>
              <feMergeNode in="flou" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* halo central */}
        <circle cx="250" cy="250" r="240" fill={`url(#${id}-coeur)`} />

        {/* anneau extérieur pointillé (lent) */}
        <g className="animate-[tourner_80s_linear_infinite]" style={{ transformOrigin: "250px 250px" }}>
          <circle cx="250" cy="250" r="232" fill="none" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 8" />
          <path d="M250 18 a232 232 0 0 1 164 68" fill="none" stroke="#5ee6f7" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M86 414 a232 232 0 0 1 -50 -70" fill="none" stroke="#5ee6f7" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* anneau segmenté (sens inverse) */}
        <g className="animate-[tourner_40s_linear_infinite_reverse]" style={{ transformOrigin: "250px 250px" }}>
          {segments.map((i) => (
            <path
              key={i}
              d="M250 72 a178 178 0 0 1 36 3.7"
              fill="none"
              stroke="#22d3ee"
              strokeOpacity={i % 3 === 0 ? 0.9 : 0.3}
              strokeWidth="6"
              transform={`rotate(${i * 15} 250 250)`}
            />
          ))}
        </g>

        {/* balayage radar */}
        <g className="animate-[tourner_6s_linear_infinite]" style={{ transformOrigin: "250px 250px" }}>
          <path d="M250 250 L250 110 A140 140 0 0 1 371 180 Z" fill={`url(#${id}-radar)`} />
        </g>

        {/* anneau gradué intérieur */}
        <g className="animate-[tourner_120s_linear_infinite]" style={{ transformOrigin: "250px 250px" }}>
          {Array.from({ length: 72 }, (_, i) => (
            <line
              key={i}
              x1="250"
              y1="112"
              x2="250"
              y2={i % 6 === 0 ? 124 : 118}
              stroke="#7dd3fc"
              strokeOpacity={i % 6 === 0 ? 0.8 : 0.35}
              strokeWidth="1.2"
              transform={`rotate(${i * 5} 250 250)`}
            />
          ))}
        </g>

        {/* arc de progression lumineux */}
        <circle
          cx="250"
          cy="250"
          r="100"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="68 32"
          transform="rotate(-90 250 250)"
          filter={`url(#${id}-lueur)`}
        />
        <circle cx="250" cy="250" r="100" fill="none" stroke="#38bdf8" strokeOpacity="0.15" strokeWidth="4" />

        {/* ondes qui partent du centre */}
        {[0, 1.3, 2.6].map((d) => (
          <circle
            key={d}
            cx="250"
            cy="250"
            r="84"
            fill="none"
            stroke="#5ee6f7"
            strokeWidth="1.2"
            className="animate-[onde_3.9s_ease-out_infinite]"
            style={{ transformOrigin: "250px 250px", animationDelay: `${d}s` }}
          />
        ))}

        {/* disque central et cadenas */}
        <circle cx="250" cy="250" r="78" fill="#0b1a30" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />
        <g filter={`url(#${id}-lueur)`} className="animate-[pulsation_4s_ease-in-out_infinite]" style={{ transformOrigin: "250px 250px" }}>
          <path d="M226 238 v-16 a24 24 0 0 1 48 0 v16" fill="none" stroke="#e0fbff" strokeWidth="9" strokeLinecap="round" />
          <rect x="212" y="236" width="76" height="58" rx="10" fill="#e0fbff" />
          <circle cx="250" cy="259" r="8" fill="#0b1a30" />
          <path d="M246 263 h8 l2 16 h-12 z" fill="#0b1a30" />
        </g>
      </svg>

      {/* icônes en orbite : l'anneau tourne, chaque icône tourne en sens inverse pour rester droite */}
      <div className="absolute inset-0 animate-[tourner_90s_linear_infinite]">
        {orbite.map((o, i) => {
          const a = (i / orbite.length) * Math.PI * 2;
          return (
            <span
              key={o.icon}
              title={o.label}
              className="absolute -ml-6 -mt-6 grid h-12 w-12 place-items-center rounded-full border border-halo/40 bg-surface/80 text-accent-fort shadow-lueur backdrop-blur-sm animate-[tourner_90s_linear_infinite_reverse]"
              style={{ left: `${50 + 46 * Math.sin(a)}%`, top: `${50 - 46 * Math.cos(a)}%` }}
            >
              <Icon name={o.icon} className="h-5 w-5" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
