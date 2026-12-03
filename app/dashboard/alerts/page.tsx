import Link from "next/link";
import { prisma } from "@/lib/prisma";
import Badge from "@/components/ui/Badge";
import PageHeader from "@/components/ui/PageHeader";
import Panel, { EmptyState } from "@/components/ui/Panel";
import ScoreBar from "@/components/ui/ScoreBar";
import { dateTime } from "@/components/ui/format";

export default async function AlertsPage() {
  const alerts = await prisma.alert.findMany({
    orderBy: { createdAt: "desc" },
  });

  // Pour chaque alerte, on vérifie s'il existe une proposition en attente pour la même IP
  const alertsWithProposal = await Promise.all(
    alerts.map(async (a) => {
      const proposal = await prisma.proposal.findFirst({
        where: { ip: a.ip, status: "en_attente" },
      });
      return { ...a, hasProposal: !!proposal };
    })
  );

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Détection"
        title="Alertes"
        description="Déclenchées quand le score d'une IP dépasse 50 %."
      />

      <Panel className="animate-fondu [animation-delay:200ms]">
        {alertsWithProposal.length === 0 ? (
          <EmptyState>Aucune alerte pour le moment.</EmptyState>
        ) : (
          <div className="table-zone">
            <table className="table-chaude">
              <thead>
                <tr>
                  <th>Heure</th>
                  <th>IP</th>
                  <th>Type</th>
                  <th>Score</th>
                  <th>Niveau</th>
                  <th>
                    <span className="sr-only">Proposition</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {alertsWithProposal.map((a) => (
                  <tr key={a.id}>
                    <td data-label="Heure" className="whitespace-nowrap font-mono text-xs text-texte-doux">{dateTime(a.createdAt)}</td>
                    <td data-label="IP" className="ip">{a.ip}</td>
                    <td data-label="Type" className="whitespace-nowrap text-texte-doux">{a.type}</td>
                    <td data-label="Score">
                      <ScoreBar score={a.score} />
                    </td>
                    <td data-label="Niveau">
                      {a.level === "alerte_et_proposition" ? (
                        <Badge tone="danger">Alerte + proposition</Badge>
                      ) : (
                        <Badge tone="alerte">Alerte simple</Badge>
                      )}
                    </td>
                    <td data-label="" className="text-right">
                      {a.hasProposal && (
                        <Link href="/dashboard/proposals" className="link-or whitespace-nowrap text-sm text-accent-fort">
                          Voir la proposition →
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>
    </div>
  );
}
