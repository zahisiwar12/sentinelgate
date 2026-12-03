// Rosace guillochée, comme sur les billets de banque et les cadrans de montre :
// 36 courbes en rosette légèrement décalées qui créent un moiré.
// Le dessin est un fichier unique (public/images/guilloche.svg, mis en cache) utilisé comme masque,
// ce qui permet de le colorer librement. Purement décoratif ; tourne très lentement.

export default function Guilloche({
  className = "",
  couleur = "var(--color-halo)",
  opacite = 0.35,
  sens = "normal",
}: {
  className?: string;
  couleur?: string;
  opacite?: number;
  sens?: "normal" | "inverse";
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none ${className}`}
      style={{
        backgroundColor: couleur,
        opacity: opacite,
        WebkitMask: "url(/images/guilloche.svg) center / contain no-repeat",
        mask: "url(/images/guilloche.svg) center / contain no-repeat",
        animation: `tourner 180s linear infinite ${sens === "inverse" ? "reverse" : "normal"}`,
      }}
    />
  );
}
