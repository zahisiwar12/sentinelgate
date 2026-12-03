import { prisma } from "@/lib/prisma";
import RuleActions from "@/components/RuleActions";
import { expireOldRules } from "@/lib/rules";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import PageHeader from "@/components/ui/PageHeader";
import Panel, { EmptyState } from "@/components/ui/Panel";
import { dateTime } from "@/components/ui/format";

export default async function RulesPage() {
  await expireOldRules();
  const rules = await prisma.rule.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Pare-feu"
        title="Règles actives"
        description="Chaque règle expire automatiquement après 24 heures."
        actions={
          // Téléchargement d'un fichier généré par une route API : un lien classique est voulu ici.
          // eslint-disable-next-line @next/next/no-html-link-for-pages
          <a href="/api/rules/export" className="btn btn-dark">
            <Icon name="export" className="h-4 w-4" />
            Exporter pour le pare-feu
          </a>
        }
      />

      <Panel className="animate-fondu [animation-delay:200ms]">
        {rules.length === 0 ? (
          <EmptyState>Aucune règle pour le moment.</EmptyState>
        ) : (
          <div className="table-zone">
            <table className="table-chaude">
              <thead>
                <tr>
                  <th>IP</th>
                  <th>Statut</th>
                  <th>Créée le</th>
                  <th>Expire le</th>
                  <th>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rules.map((r) => (
                  <tr key={r.id}>
                    <td data-label="IP" className="ip">{r.ip}</td>
                    <td data-label="Statut">{r.active ? <Badge tone="danger">Active</Badge> : <Badge tone="neutre">Annulée</Badge>}</td>
                    <td data-label="Créée le" className="whitespace-nowrap font-mono text-xs text-texte-doux">{dateTime(r.createdAt)}</td>
                    <td data-label="Expire le" className="whitespace-nowrap font-mono text-xs text-texte-doux">{dateTime(r.expiresAt)}</td>
                    <td data-label="" className="text-right">{r.active && <RuleActions id={r.id} />}</td>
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
