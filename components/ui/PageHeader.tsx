import type { ReactNode } from "react";
import TitleRise from "./TitleRise";

/** En-tête de page du tableau de bord : label, titre serif qui se lève mot par mot, description, actions. */
export default function PageHeader({
  kicker,
  title,
  description,
  actions,
}: {
  kicker?: string;
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        {kicker && <p className="kicker mb-3 animate-fondu">{kicker}</p>}
        <TitleRise as="h1" className="text-4xl text-texte md:text-5xl" lines={[{ text: title }]} startDelay={100} step={70} />
        {description && <p className="mt-3 text-texte-doux animate-fondu [animation-delay:400ms]">{description}</p>}
        <svg aria-hidden viewBox="0 0 120 10" className="mt-5 h-2.5 w-28 text-halo">
          <path d="M1 6 C 30 1, 60 9, 119 4" pathLength={1} className="plume [animation-delay:600ms]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3 animate-fondu [animation-delay:500ms]">{actions}</div>}
    </header>
  );
}
