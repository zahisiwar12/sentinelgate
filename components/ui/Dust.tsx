// Poussière dorée en suspension. Positions fixes (pas de hasard) pour un rendu identique serveur/client.
const grains = [
  [8, 72, 5, 13, 0, 18],
  [17, 40, 3, 11, 2.5, -12],
  [26, 85, 6, 15, 5, 24],
  [34, 22, 4, 12, 1, 10],
  [45, 64, 3, 10, 7, -20],
  [52, 90, 5, 14, 3.5, 14],
  [61, 35, 4, 16, 6, -8],
  [70, 78, 6, 12, 0.5, 22],
  [78, 50, 3, 11, 4, -16],
  [86, 18, 5, 15, 8, 12],
  [92, 66, 4, 13, 2, -24],
  [40, 8, 3, 12, 9, 16],
];

export default function Dust({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {grains.map(([left, top, size, duree, retard, dx], i) => (
        <span
          key={i}
          className="poussiere"
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              width: size * 2,
              height: size * 2,
              "--duree": `${duree}s`,
              "--retard": `${retard}s`,
              "--dx": `${dx}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
