import type { ReactNode } from "react";

export type Tone = "succes" | "alerte" | "danger" | "neutre";

const tones: Record<Tone, { box: string; dot: string }> = {
  succes: { box: "bg-succes-voile text-succes ring-succes/25", dot: "bg-succes" },
  alerte: { box: "bg-alerte-voile text-alerte ring-alerte/25", dot: "bg-alerte" },
  danger: { box: "bg-danger-voile text-danger ring-danger/25", dot: "bg-danger" },
  neutre: { box: "bg-surface-2 text-texte-doux ring-ligne/20", dot: "bg-ligne" },
};

export default function Badge({
  tone = "neutre",
  dot = true,
  children,
}: {
  tone?: Tone;
  dot?: boolean;
  children: ReactNode;
}) {
  const t = tones[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${t.box}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} aria-hidden />}
      {children}
    </span>
  );
}
