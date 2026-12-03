import { prisma } from "@/lib/prisma";
import ProposalActions from "@/components/ProposalActions";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import Panel, { EmptyState } from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import ScoreBar from "@/components/ui/ScoreBar";
import { dateTime } from "@/components/ui/format";

export default async function ProposalsPage() {
  const proposals = await prisma.proposal.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Décisions"
        title="Propositions de blocage"
        description="Approuvez ou rejetez chaque proposition."
      />

      {proposals.length === 0 ? (
        <Panel>
          <EmptyState>Aucune proposition pour le moment.</EmptyState>
        </Panel>
      ) : (
        <ul className="space-y-4">
          {proposals.map((p, i) => {
            const pending = p.status === "en_attente";
            return (
              <Reveal
                as="li"
                key={p.id}
                delay={Math.min(i, 8) * 80}
                className={`carte flex flex-wrap items-center justify-between gap-6 p-6 md:px-8 ${
                  pending ? "en-attente border-l-4 border-l-accent" : "bg-surface-2/60"
                }`}
              >
                <div className="space-y-2">
                  <p className="font-mono text-lg text-texte">{p.ip}</p>
                  <p className="text-sm text-texte-doux">
                    {p.reason} · {dateTime(p.createdAt)}
                  </p>
                  <ScoreBar score={p.score} />
                </div>
                {pending ? (
                  <ProposalActions id={p.id} />
                ) : (
                  <Badge tone={p.status === "approuvee" ? "danger" : "neutre"}>
                    {p.status === "approuvee" ? "Bloquée" : "Rejetée"}
                  </Badge>
                )}
              </Reveal>
            );
          })}
        </ul>
      )}
    </div>
  );
}
