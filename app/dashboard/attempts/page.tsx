import { prisma } from "@/lib/prisma";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import PageHeader from "@/components/ui/PageHeader";
import Panel, { EmptyState } from "@/components/ui/Panel";
import { dateTime } from "@/components/ui/format";

export default async function AttemptsPage({
  searchParams,
}: {
  searchParams: Promise<{ ip?: string }>;
}) {
  const { ip } = await searchParams;

  const attempts = await prisma.logEntry.findMany({
    where: ip ? { ip } : undefined,
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Journaux de connexion"
        title="Tentatives"
        description="Historique complet des tentatives de connexion reçues des journaux."
      />

      {/* Filtre */}
      <form className="flex flex-wrap items-center gap-3 animate-fondu [animation-delay:150ms]" role="search">
        <label htmlFor="filtre-ip" className="sr-only">
          Filtrer par adresse IP
        </label>
        <div className="relative w-full max-w-sm">
          <Icon name="recherche" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-texte-doux" />
          <input
            id="filtre-ip"
            type="text"
            name="ip"
            defaultValue={ip ?? ""}
            placeholder="Filtrer par IP, ex. 203.45.67.100"
            className="champ rounded-full pl-11 font-mono text-sm"
          />
        </div>
        <button className="btn btn-primary">Filtrer</button>
        {ip && (
          <a href="/dashboard/attempts" className="btn btn-ghost">
            Réinitialiser
          </a>
        )}
      </form>

      {/* Tableau */}
      <Panel
        className="animate-fondu [animation-delay:250ms]"
        title="Historique"
        subtitle={ip ? `Résultats pour ${ip}` : "Toutes les sources"}
        aside={
          <Badge tone="neutre" dot={false}>
            {attempts.length} {attempts.length > 1 ? "tentatives" : "tentative"}
          </Badge>
        }
      >
        {attempts.length === 0 ? (
          <EmptyState>Aucune tentative trouvée.</EmptyState>
        ) : (
          <div className="table-zone">
            <table className="table-chaude">
              <thead>
                <tr>
                  <th>Heure</th>
                  <th>Source (IP)</th>
                  <th>Système</th>
                  <th>Compte visé</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id}>
                    <td data-label="Heure" className="whitespace-nowrap font-mono text-xs text-texte-doux">{dateTime(a.createdAt)}</td>
                    <td data-label="Source (IP)" className="ip">{a.ip}</td>
                    <td data-label="Système" className="text-texte-doux">{a.system}</td>
                    <td data-label="Compte visé" className="text-texte-doux">{a.account}</td>
                    <td data-label="Résultat">
                      <Badge tone={a.success ? "succes" : "danger"}>{a.success ? "Réussie" : "Échec"}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {attempts.length === 200 && (
              <p className="border-t border-halo/25 px-6 py-4 text-xs text-texte-doux">
                Affichage limité aux 200 tentatives les plus récentes.
              </p>
            )}
          </div>
        )}
      </Panel>
    </div>
  );
}
