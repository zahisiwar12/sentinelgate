import type { ReactNode } from "react";
import Emblem from "./Emblem";

/** Carte de contenu : en-tête optionnel (titre, sous-titre, élément à droite) puis corps. */
export default function Panel({
  title,
  subtitle,
  aside,
  children,
  padded = false,
  className = "",
}: {
  title?: string;
  subtitle?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
  padded?: boolean;
  className?: string;
}) {
  return (
    <section className={`carte overflow-hidden ${className}`}>
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-halo/30 px-6 py-5 md:px-8">
          <div>
            <h2 className="text-2xl text-texte">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-texte-doux">{subtitle}</p>}
          </div>
          {aside}
        </div>
      )}
      <div className={padded ? "p-6 md:p-8" : ""}>{children}</div>
    </section>
  );
}

/** État vide chaleureux. */
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <span className="block animate-pulsation" aria-hidden>
        <Emblem id="etat-vide" className="h-14 w-14" glow />
      </span>
      <p className="font-titre text-lg text-texte-doux">{children}</p>
    </div>
  );
}
