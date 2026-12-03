import type { Metadata } from "next";
import Link from "next/link";
import Dust from "@/components/ui/Dust";
import TitleRise from "@/components/ui/TitleRise";
import Photo from "@/components/ui/Photo";
import SafeDial from "@/components/ui/SafeDial";

export const metadata: Metadata = {
  title: "Page introuvable — SentinelGate",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {/* cadenas et clavier en fond, fondus vers le haut */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[32vh] opacity-90 [mask-image:linear-gradient(to_bottom,transparent_25%,black_85%)]">
        <Photo name="clavier" decorative position="50% 70%" />
      </div>
      <Dust className="-z-10" />

      <p className="kicker mb-6 animate-fondu">Erreur 404</p>
      {/* le « 0 » est un cadran de coffre qui cherche la combinaison */}
      <div aria-hidden className="flex items-center justify-center gap-[0.08em] font-titre text-[clamp(6rem,22vw,14rem)] font-light leading-none text-accent-fort/90 animate-fondu">
        4
        <SafeDial id="cadran-404" className="h-[0.72em] w-[0.72em] rounded-full shadow-profonde" />
        4
      </div>
      <TitleRise
        as="h1"
        className="mt-4 text-[clamp(2rem,4.5vw,3.2rem)] text-texte"
        lines={[{ text: "Cette porte reste" }, { text: "fermée à clé.", accent: true }]}
        startDelay={300}
      />
      <p className="mt-6 max-w-md text-texte-doux animate-fondu [animation-delay:900ms]">
        L&apos;adresse demandée n&apos;existe pas ou a été déplacée.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4 animate-fondu [animation-delay:1100ms]">
        <Link href="/" className="btn btn-primary">
          Retour à l&apos;accueil
        </Link>
        <Link href="/dashboard" className="btn btn-ghost bg-surface/70">
          Tableau de bord
        </Link>
      </div>
    </main>
  );
}
