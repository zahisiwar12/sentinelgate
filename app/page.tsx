import Link from "next/link";
import BackToTop from "@/components/ui/BackToTop";
import CountUp from "@/components/ui/CountUp";
import Dust from "@/components/ui/Dust";
import Magnetic from "@/components/ui/Magnetic";
import Tilt from "@/components/ui/Tilt";
import PointerGlow from "@/components/ui/PointerGlow";
import Reveal from "@/components/ui/Reveal";
import ScrollEffects from "@/components/ui/ScrollEffects";
import CyberHud from "@/components/ui/CyberHud";
import Guilloche from "@/components/ui/Guilloche";
import Photo from "@/components/ui/Photo";
import ScoreGauge from "@/components/accueil/ScoreGauge";
import SiteHeader, { Logo } from "@/components/accueil/SiteHeader";
import {
  figures,
  materials,
  method,
  nav,
  pillars,
  site,
  stats,
  thresholdNote,
  zones,
} from "@/components/accueil/content";


// Une texture par « matière », associée à chaque section du tableau de bord.
// Textures numériques des six modules : grilles, halos et lignes de circuit en cyan sur bleu nuit.
const swatches = [
  "bg-[linear-gradient(rgb(56_189_248/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(56_189_248/0.12)_1px,transparent_1px),radial-gradient(circle_at_30%_30%,rgb(34_211_238/0.45),transparent_55%),linear-gradient(135deg,#0e2a47,#070f1e)] [background-size:16px_16px,16px_16px,auto,auto]",
  "bg-[repeating-linear-gradient(0deg,rgb(94_230_247/0.14)_0_1px,transparent_1px_6px),radial-gradient(ellipse_at_70%_40%,rgb(251_191_36/0.35),transparent_50%),linear-gradient(160deg,#132540,#070f1e)]",
  "bg-[radial-gradient(circle_at_50%_50%,rgb(94_230_247/0.5)_0_2px,transparent_3px),radial-gradient(circle_at_50%_50%,rgb(34_211_238/0.35),transparent_60%),linear-gradient(135deg,#102b4c,#06101f)] [background-size:22px_22px,auto,auto]",
  "bg-[repeating-linear-gradient(90deg,rgb(56_189_248/0.18)_0_2px,transparent_2px_18px),repeating-linear-gradient(0deg,rgb(56_189_248/0.1)_0_2px,transparent_2px_18px),radial-gradient(circle_at_80%_20%,rgb(251_113_133/0.3),transparent_45%),linear-gradient(135deg,#0d1a2e,#040a15)]",
  "bg-[radial-gradient(circle_at_25%_75%,rgb(74_222_128/0.35),transparent_50%),repeating-radial-gradient(circle_at_25%_75%,rgb(94_230_247/0.12)_0_1px,transparent_1px_10px),linear-gradient(135deg,#0b2236,#070f1e)]",
  "bg-[repeating-linear-gradient(135deg,rgb(56_189_248/0.12)_0_1px,transparent_1px_8px),radial-gradient(ellipse_at_50%_110%,rgb(34_211_238/0.4),transparent_60%),linear-gradient(180deg,#132540,#070f1e)]",
];

const zoneTones = ["bg-succes", "bg-alerte", "bg-danger"];

export default function Home() {
  return (
    <div id="haut" className="overflow-x-clip">
      <ScrollEffects />
      <BackToTop />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      {/* barre de progression de lecture */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-50 h-0.5">
        <div data-progression className="h-full origin-left scale-x-0 bg-gradient-to-r from-halo via-accent to-halo" />
      </div>

      <SiteHeader />

      <main id="contenu">
        {/* ——— HÉROS ——— */}
        <PointerGlow className="isolate">
          <Dust />
          <section className="relative mx-auto flex max-w-page flex-col items-center px-gouttiere pb-section pt-6 text-center md:pt-10">
            {/* titre pour les lecteurs d'écran uniquement : le héros est visuel */}
            <h1 className="sr-only">{site.name} — supervision des accès administrateur</h1>

            <div className="relative w-full max-w-xl animate-fondu [animation-delay:200ms]">
              <Guilloche className="absolute inset-[-12%] -z-10" opacite={0.18} />
              <div className="parallaxe-lente">
                <CyberHud id="hud-heros" className="w-full" />
              </div>
              {/* fiches de statut flottantes, avec les vraies valeurs du système */}
              <div className="absolute -left-2 bottom-[12%] rounded-2xl border border-halo/30 bg-surface/80 px-4 py-3 text-left shadow-lueur backdrop-blur animate-flotter md:-left-10">
                <p className="label-caps text-[0.55rem]">Fenêtre d&apos;observation</p>
                <p className="font-mono text-lg text-accent-fort">5 min</p>
              </div>
              <div className="absolute -right-2 top-[10%] rounded-2xl border border-halo/30 bg-surface/80 px-4 py-3 text-left shadow-lueur backdrop-blur animate-flotter [animation-delay:-3s] md:-right-10">
                <p className="label-caps text-[0.55rem]">Seuil d&apos;alerte</p>
                <p className="font-mono text-lg text-alerte">50 %</p>
              </div>
            </div>

            <div className="mt-10 animate-fondu [animation-delay:700ms]">
              <Magnetic>
                <Link href={site.login.href} className="btn btn-primary">
                  {site.login.label}
                </Link>
              </Magnetic>
            </div>
            <dl className="mt-12 flex flex-wrap justify-center gap-x-12 gap-y-4 border-t border-halo/30 pt-6 animate-fondu [animation-delay:900ms]">
              {figures.slice(1, 3).map((f) => (
                <div key={f.label}>
                  <dt className="label-caps">{f.label}</dt>
                  <dd className="font-titre text-3xl text-texte">
                    {f.value}
                    <span className="text-lg text-accent-fort"> {f.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </PointerGlow>

        {/* ——— BANDEAU DÉFILANT ——— */}
        <div className="bandeau overflow-hidden border-y border-halo/30 bg-surface-2/50 py-5" aria-hidden>
          <div className="bandeau-piste flex w-max animate-defiler">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center">
                {[...pillars, ...pillars].map((p, i) => (
                  <span key={`${k}-${i}`} className="flex items-center gap-10 pr-10 font-mono text-xl uppercase tracking-[0.18em] text-texte-doux">
                    {p.title}
                    <span className="text-sm text-halo">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ——— MÉTHODE ——— */}
        <section id="methode" className="mx-auto max-w-page scroll-mt-28 px-gouttiere py-section">
          <Reveal className="mb-16 max-w-2xl">
            <p className="kicker mb-5">La méthode</p>
            <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)]">
              Quatre étapes, <em>du premier signe à la décision.</em>
            </h2>
          </Reveal>
          <Reveal className="relative">
            {/* filet qui relie les rituels et se dessine à l'apparition */}
            <svg aria-hidden viewBox="0 0 1000 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-6 hidden h-28 w-full lg:block">
              <path
                d="M40 60 C 180 0, 300 120, 500 60 S 820 0, 960 60"
                pathLength={1}
                className="trace"
                fill="none"
                stroke="var(--color-halo)"
                strokeWidth="1.4"
                strokeDasharray="1"
              />
            </svg>
            <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {method.map((m, i) => (
                <Reveal
                  as="li"
                  key={m.n}
                  delay={i * 160}
                  className={`reflet rounded-carte p-8 shadow-moyenne hover:-translate-y-1.5 ${
                    i % 2 ? "bg-surface-2 lg:translate-y-10 lg:hover:translate-y-8" : "bg-surface"
                  }`}
                >
                  <span className="mb-7 grid h-12 w-12 place-items-center rounded-full border border-halo bg-surface font-mono text-lg text-accent-fort">
                    {i + 1}
                  </span>
                  <h3 className="mb-3 text-2xl">{m.title}</h3>
                  <p className="text-[0.95rem] text-texte-doux">{m.text}</p>
                </Reveal>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* ——— SCORE DE DANGER ——— */}
        <section className="bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--color-surface-3)_35%,transparent)_18%,color-mix(in_srgb,var(--color-surface-3)_35%,transparent)_82%,transparent)]">
          <div className="mx-auto grid max-w-page items-center gap-14 px-gouttiere py-section lg:grid-cols-[1fr_1.1fr]">
            <ScoreGauge />
            <div>
              <Reveal>
                <p className="kicker mb-5">Le score de danger</p>
                <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)]">
                  Deux regards, <em>le plus prudent l&apos;emporte.</em>
                </h2>
                <p className="mt-5 max-w-xl text-texte-doux">
                  Les seuils comptent les échecs ; un modèle Isolation Forest repère les rythmes
                  anormaux. Le score retenu est le plus élevé des deux.
                </p>
              </Reveal>
              <ul className="mt-10 space-y-3">
                {zones.map((z, i) => (
                  <Reveal
                    as="li"
                    key={z.label}
                    delay={i * 150}
                    className="flex items-start gap-5 rounded-3xl border border-halo/25 bg-surface/70 p-5 hover:bg-surface"
                  >
                    <span className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${zoneTones[i]}`} aria-hidden />
                    <div className="flex-1">
                      <p className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-titre text-xl">{z.label}</span>
                        <span className="font-mono text-sm text-texte-doux">
                          {z.from} – {z.to} %
                        </span>
                      </p>
                      <p className="text-sm text-texte-doux">{z.text}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ——— ESPACES DU TABLEAU DE BORD ——— */}
        <section id="salons" className="mx-auto max-w-page scroll-mt-28 px-gouttiere py-section">
          <Reveal className="mb-14 grid items-end gap-6 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <div>
              <p className="kicker mb-5">Le tableau de bord</p>
              <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)]">
                Six modules, <em>un seul poste de contrôle.</em>
              </h2>
            </div>
            <p className="text-lg text-texte-doux">
              Une vue d&apos;ensemble claire — {stats.slice(0, 3).join(", ").toLowerCase()} — et
              tout ce qu&apos;il faut pour décider en confiance.
            </p>
          </Reveal>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.key} delay={(i % 3) * 130}>
                <Tilt className="group rounded-carte border border-halo/25 bg-surface/75 p-5 pb-8 shadow-douce hover:shadow-moyenne">
                  <span className="mb-6 block h-36 overflow-hidden rounded-[1.25rem]" aria-hidden>
                    <span className={`block h-full w-full transition-transform duration-[2500ms] ease-[var(--ease-doux)] group-hover:scale-110 ${swatches[i]}`} />
                  </span>
                  <p className="mb-2 flex items-center justify-between text-[0.66rem] font-medium tracking-[0.26em] uppercase text-accent-fort">
                    {materials[i]}
                    <span className="font-mono text-sm normal-case tracking-normal text-accent-texte">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </p>
                  <h3 className="mb-2 text-2xl">{p.title}</h3>
                  <p className="text-[0.95rem] text-texte-doux">{p.text}</p>
                </Tilt>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* ——— CITATION SUR FOND DE CODE ——— */}
        <section className="relative isolate overflow-hidden">
          <div aria-hidden className="absolute -inset-y-24 inset-x-0 -z-10 parallaxe-inverse">
            <Photo name="code" decorative position="50% 50%" />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(4_10_21/0.55),rgb(4_10_21/0.82))]" />
          <Dust className="-z-10 opacity-70" />
          <Reveal className="mx-auto max-w-4xl px-gouttiere py-section text-center">
            <span className="text-halo" aria-hidden>
              ✦
            </span>
            <blockquote className="mt-6 font-titre text-[clamp(2rem,5vw,3.8rem)] font-light leading-tight text-clair [text-shadow:0_0_30px_rgb(34_211_238/0.35)]">
              « Rien n&apos;est bloqué sans décision humaine. »
            </blockquote>
            <p className="mt-8 text-[0.7rem] tracking-[0.3em] uppercase text-texte-doux">Chaque blocage passe par vous</p>
          </Reveal>
        </section>

        {/* ——— SEUILS ——— */}
        <section id="seuils" className="mx-auto max-w-page scroll-mt-28 px-gouttiere py-section">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="kicker mb-5">Les seuils de détection actuels</p>
            <p className="font-titre text-[clamp(1.4rem,2.6vw,2rem)] leading-snug">{thresholdNote}</p>
          </Reveal>
          <dl className="mx-auto mt-14 grid max-w-md grid-cols-2 gap-4 sm:gap-6 lg:max-w-none lg:grid-cols-4">
            {figures.map((f, i) => (
              <Reveal
                key={f.label}
                delay={i * 130}
                className="flex aspect-square flex-col-reverse items-center justify-center rounded-full border border-halo/45 bg-[radial-gradient(circle_at_50%_30%,var(--color-surface),var(--color-surface-2))] p-4 text-center shadow-moyenne hover:scale-[1.03]"
              >
                <dt className="mt-2 max-w-40 text-[0.6rem] font-medium tracking-[0.16em] uppercase text-texte-doux sm:text-[0.65rem]">
                  {f.label}
                </dt>
                <dd className="font-titre text-[clamp(2.4rem,4.6vw,3.8rem)] leading-none">
                  <CountUp value={Number(f.value)} />
                  <span className="text-[0.42em] text-accent-fort"> {f.unit}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* ——— APPEL À L'ACTION ——— */}
        <section className="px-3 pb-section md:px-8">
          <Reveal className="group relative isolate mx-auto grid max-w-page overflow-hidden rounded-[2.75rem] border border-halo/25 bg-[linear-gradient(135deg,#0e2a47,#0b1a30_60%,#06101f)] text-clair shadow-profonde md:grid-cols-[1.1fr_0.9fr]">
            <Guilloche className="absolute -left-40 -top-40 -z-10 h-[36rem] w-[36rem]" couleur="#5ee6f7" opacite={0.16} sens="inverse" />
            <div className="p-10 md:p-16">
              <p className="kicker mb-5 text-accent-texte">Accès administrateur</p>
              <h2 className="text-[clamp(2.2rem,4.4vw,3.5rem)] text-clair">{site.loginTitle}</h2>
              <p className="mt-5 text-lg text-texte-doux">{site.loginText}</p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <Magnetic>
                  <Link href={site.login.href} className="btn btn-light">
                    {site.login.label}
                  </Link>
                </Magnetic>
              </div>
            </div>
            <div className="zoom-media relative min-h-72">
              <Photo name="clavier" decorative position="65% 55%" sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative isolate overflow-hidden rounded-t-[2.75rem] bg-nuit px-gouttiere pb-10 pt-16 text-clair/80">
        <Guilloche className="absolute -right-32 -bottom-40 -z-10 h-[32rem] w-[32rem]" couleur="#38bdf8" opacite={0.14} />
        <div className="mx-auto grid max-w-page gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Logo id="logo-pied" className="text-clair" />
            <p className="mt-4 max-w-sm text-sm text-texte-doux">
              Détection de force brute et de credential stuffing, score de danger et décisions humaines.
            </p>
          </div>
          <nav aria-label="Pied de page" className="grid grid-cols-2 content-start gap-x-12 gap-y-3 text-xs tracking-[0.2em] uppercase md:justify-end">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors duration-700 hover:text-accent-fort">
                {l.label}
              </a>
            ))}
            <Link href={site.login.href} className="transition-colors duration-700 hover:text-accent-fort">
              {site.login.label}
            </Link>
          </nav>
        </div>
        {/* signature : le nom en très grand, comme gravé dans le bois */}
        <Reveal className="mx-auto mt-14 max-w-page overflow-hidden" >
          <p
            aria-hidden
            className="select-none bg-[linear-gradient(180deg,rgb(94_230_247/0.22),rgb(94_230_247/0.02))] bg-clip-text text-center font-titre text-[clamp(3.5rem,15vw,13rem)] font-light leading-[0.85] tracking-[-0.04em] text-transparent"
          >
            {site.name}
          </p>
        </Reveal>
        <p className="mx-auto mt-6 max-w-page border-t border-clair/20 pt-6 text-xs text-texte-doux">
          © {site.name} · Né d&apos;un « {site.origin} »
        </p>
      </footer>
    </div>
  );
}
