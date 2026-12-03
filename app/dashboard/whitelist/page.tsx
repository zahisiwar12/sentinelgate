import { prisma } from "@/lib/prisma";
import WhitelistManager from "@/components/WhitelistManager";
import PageHeader from "@/components/ui/PageHeader";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

const SEUIL_ALERTE = 0.5;
const SEUIL_BLOCAGE = 0.8;

export default async function WhitelistPage() {
  const entries = await prisma.whitelistEntry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const seuils = [
    { label: "Seuil d'alerte", value: SEUIL_ALERTE, tone: "text-alerte", bar: "bg-alerte" },
    { label: "Seuil de blocage proposé", value: SEUIL_BLOCAGE, tone: "text-danger", bar: "bg-danger" },
  ];

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Confiance"
        title="Liste blanche"
        description="Ces adresses IP ne sont jamais proposées au blocage, quel que soit leur score."
      />

      <section aria-labelledby="titre-seuils">
        <h2 id="titre-seuils" className="label-caps mb-4">
          Seuils de détection actuels
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {seuils.map((s, i) => (
            <Reveal key={s.label} delay={i * 120} className="carte p-6">
              <p className="text-sm text-texte-doux">{s.label}</p>
              <p className={`mt-2 font-titre text-5xl ${s.tone}`}>{(s.value * 100).toFixed(0)} %</p>
              <span className="mt-5 block h-1 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                <span
                  className={`block h-full origin-left rounded-full ${s.bar} animate-[jauge_1.6s_var(--ease-doux)_both]`}
                  style={{ width: `${s.value * 100}%` }}
                />
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      <Panel title="Adresses de confiance" className="animate-fondu [animation-delay:250ms]">
        <WhitelistManager
          entries={entries.map((e) => ({
            ...e,
            createdAt: e.createdAt.toISOString(),
          }))}
        />
      </Panel>
    </div>
  );
}
