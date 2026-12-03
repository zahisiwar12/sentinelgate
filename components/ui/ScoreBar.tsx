/** Score de danger (0–1) : jauge qui se remplit doucement, teinte selon le seuil franchi. */
export default function ScoreBar({ score }: { score: number }) {
  const pct = Math.round(score * 100);
  const fill = score >= 0.8 ? "bg-danger" : score >= 0.5 ? "bg-alerte" : "bg-succes";
  return (
    <div className="flex items-center gap-3">
      <span
        className="relative h-1.5 w-24 overflow-hidden rounded-full bg-surface-2"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Score de danger"
      >
        <span
          className={`absolute inset-y-0 left-0 origin-left rounded-full ${fill} animate-[jauge_1.6s_var(--ease-doux)_both]`}
          style={{ width: `${pct}%` }}
        />
      </span>
      <span className="font-mono text-sm tabular-nums text-texte">{pct} %</span>
    </div>
  );
}
