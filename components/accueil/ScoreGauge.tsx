import Reveal from "@/components/ui/Reveal";
import { zones } from "./content";

const C = 160; // centre
const R = 130; // rayon

function xy(pct: number, r = R) {
  const a = Math.PI * (1 - pct / 100);
  return [C + r * Math.cos(a), C - r * Math.sin(a)];
}

function point(pct: number) {
  return xy(pct).map((n) => n.toFixed(2)).join(" ");
}

const strokes = ["var(--color-succes)", "var(--color-alerte)", "var(--color-danger)"];

/**
 * Jauge du score de danger : trois zones, une aiguille qui balaie jusqu'à la valeur d'exemple
 * quand la jauge entre dans l'écran. Exemple réel : 26 échecs en 5 min → 26 / 30 ≈ 87 %.
 */
export default function ScoreGauge({ value = 87 }: { value?: number }) {
  const angle = (value / 100 - 0.5) * 180;

  return (
    <Reveal className="relative mx-auto w-full max-w-md">
      <svg viewBox="-10 -14 340 204" className="w-full" role="img" aria-label={`Jauge du score de danger : ${value} %`}>
        <path d={`M ${point(0)} A ${R} ${R} 0 0 1 ${point(100)}`} stroke="var(--color-surface-2)" strokeWidth="22" fill="none" strokeLinecap="round" />
        {zones.map((z, i) => (
          <path
            key={z.label}
            d={`M ${point(z.from + (i ? 0.8 : 0))} A ${R} ${R} 0 0 1 ${point(z.to - (i < 2 ? 0.8 : 0))}`}
            stroke={strokes[i]}
            strokeOpacity="0.85"
            strokeWidth="22"
            fill="none"
            pathLength={1}
            className="trace"
            style={{ transitionDelay: `${300 + i * 350}ms` }}
          />
        ))}
        {[50, 80].map((t) => (
          <text
            key={t}
            x={xy(t, R + 27)[0]}
            y={xy(t, R + 27)[1] + 4}
            textAnchor="middle"
            className="fill-texte-doux font-mono text-[11px]"
          >
            {t} %
          </text>
        ))}
        <g className="aiguille" style={{ ["--angle" as string]: `${angle}deg` }}>
          <path d={`M ${C - 4} ${C} L ${C} ${C - R + 22} L ${C + 4} ${C} Z`} fill="var(--color-texte)" />
        </g>
        <circle cx={C} cy={C} r="11" fill="var(--color-texte)" />
        <circle cx={C} cy={C} r="4" fill="var(--color-halo)" />
      </svg>
      <p className="-mt-2 text-center font-titre text-5xl text-texte">
        {value}
        <span className="text-2xl text-accent-fort"> %</span>
      </p>
      <p className="mt-1 text-center text-sm text-texte-doux">Exemple : 26 échecs en cinq minutes</p>
    </Reveal>
  );
}
