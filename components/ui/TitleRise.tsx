import type { ReactNode } from "react";

type Line = { text: string; accent?: boolean };

/**
 * Titre dont chaque mot se lève derrière un masque, en cascade.
 * Le texte complet reste lisible par les lecteurs d'écran (aria-label).
 */
export default function TitleRise({
  lines,
  as: Tag = "h1",
  className = "",
  startDelay = 150,
  step = 90,
}: {
  lines: Line[];
  as?: "h1" | "h2";
  className?: string;
  startDelay?: number;
  step?: number;
}) {
  let i = 0;
  const label = lines.map((l) => l.text).join(" ");
  const content: ReactNode[] = lines.map((line, li) => (
    <span key={li} className={`block ${line.accent ? "text-accent-fort [text-shadow:0_0_28px_rgb(34_211_238/0.35)]" : ""}`}>
      {line.text.split(" ").map((word, wi) => {
        const delay = startDelay + i++ * step;
        return (
          <span key={wi} className="mot-masque">
            <span style={{ animationDelay: `${delay}ms` }}>{word}&nbsp;</span>
          </span>
        );
      })}
    </span>
  ));

  return (
    <Tag className={className} aria-label={label}>
      <span aria-hidden>{content}</span>
    </Tag>
  );
}
