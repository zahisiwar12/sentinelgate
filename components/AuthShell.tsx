import Link from "next/link";
import type { ReactNode } from "react";
import TitleRise from "@/components/ui/TitleRise";
import Dust from "@/components/ui/Dust";
import Guilloche from "@/components/ui/Guilloche";
import CyberHud from "@/components/ui/CyberHud";
import { Logo } from "@/components/accueil/SiteHeader";

/** Mise en page de l'écran de connexion administrateur : visuel à gauche, formulaire à droite. */
export default function AuthShell({
  title,
  accent,
  description,
  children,
  footer,
}: {
  title: string;
  accent: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Panneau visuel */}
      <div className="relative hidden overflow-hidden bg-nuit lg:block">
        <div className="absolute inset-0 scale-105 animate-[fondu_2s_var(--ease-doux)_both]">
          <CyberHud id="hud-connexion" className="absolute left-1/2 top-[42%] w-[72%] -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(4_10_21/0.1),rgb(4_10_21/0.85))]" />
        <Dust />
        <div className="absolute inset-x-0 bottom-0 p-14 text-clair">
          <p className="mb-5 text-[0.7rem] tracking-[0.3em] uppercase text-accent-texte">Supervision des accès</p>
          <p className="max-w-md font-titre text-4xl font-light leading-tight [text-shadow:0_0_30px_rgb(34_211_238/0.35)] animate-fondu [animation-delay:600ms]">
            « Rien n&apos;est bloqué sans décision humaine. »
          </p>
        </div>
      </div>

      {/* Formulaire */}
      <div className="relative isolate flex items-center justify-center overflow-hidden px-6 py-16">
        <Guilloche className="absolute -right-48 top-1/2 -z-10 h-[40rem] w-[40rem] -translate-y-1/2" opacite={0.06} />
        <div className="w-full max-w-md">
          <div className="mb-12 flex items-center justify-between animate-fondu">
            <Link href="/" aria-label="SentinelGate, accueil">
              <Logo />
            </Link>
            <p className="kicker text-[0.62rem]">
              <span className="pastille-vivante" aria-hidden />
              Système actif
            </p>
          </div>

          <TitleRise className="text-5xl text-texte" lines={[{ text: title }, { text: accent, accent: true }]} />
          <p className="mt-4 text-texte-doux animate-fondu [animation-delay:500ms]">{description}</p>
          <svg aria-hidden viewBox="0 0 120 10" className="mt-6 h-2.5 w-28 text-halo">
            <path d="M1 6 C 30 1, 60 9, 119 4" pathLength={1} className="plume [animation-delay:700ms]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>

          <div className="carte mt-10 p-8 animate-fondu [animation-delay:650ms]">{children}</div>

          <div className="mt-8 space-y-3 text-center text-sm text-texte-doux animate-fondu [animation-delay:800ms]">
            {footer}
            <p>
              <Link href="/" className="link-or">
                ← Retour à l&apos;accueil
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
