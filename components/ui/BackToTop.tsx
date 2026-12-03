/**
 * Bouton « retour en haut » : apparaît dès qu'on défile (html[data-defile="1"], posé par ScrollEffects)
 * et son anneau doré se remplit avec la progression de lecture (--progression).
 */
export default function BackToTop() {
  return (
    <a
      href="#haut"
      aria-label="Revenir en haut de la page"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 translate-y-4 place-items-center rounded-full bg-surface/90 text-texte opacity-0 shadow-moyenne backdrop-blur pointer-events-none transition-all duration-700 hover:bg-surface hover:text-accent-fort [html[data-defile='1']_&]:pointer-events-auto [html[data-defile='1']_&]:translate-y-0 [html[data-defile='1']_&]:opacity-100"
    >
      <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="28" cy="28" r="26" fill="none" stroke="rgb(56 189 248 / 0.25)" strokeWidth="1.5" />
        <circle
          cx="28"
          cy="28"
          r="26"
          fill="none"
          stroke="var(--color-halo)"
          strokeWidth="1.5"
          pathLength={1}
          strokeDasharray="1"
          style={{ strokeDashoffset: "calc(1 - var(--progression, 0))" }}
        />
      </svg>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
