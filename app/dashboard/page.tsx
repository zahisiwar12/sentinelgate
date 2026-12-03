import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { expireOldRules } from "@/lib/rules";
import Badge from "@/components/ui/Badge";
import CountUp from "@/components/ui/CountUp";
import Icon, { type IconName } from "@/components/ui/Icon";
import PageHeader from "@/components/ui/PageHeader";
import Panel, { EmptyState } from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";
import Tilt from "@/components/ui/Tilt";
import { dateTime } from "@/components/ui/format";

export default async function DashboardPage() {
  await expireOldRules();
  const session = await getSession();
  const admin = await prisma.user.findUnique({
    where: { id: session!.userId },
    select: { name: true },
  });

  const [attemptsCount, pendingAlerts, activeRules, whitelistCount, blockedIps, latestAttempts] =
    await Promise.all([
      prisma.logEntry.count(),
      prisma.proposal.count({ where: { status: "en_attente" } }),
      prisma.rule.count({ where: { active: true } }),
      prisma.whitelistEntry.count(),
      prisma.rule.findMany({ where: { active: true }, select: { ip: true }, distinct: ["ip"] }),
      prisma.logEntry.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    ]);

  const attemptsDetailed = await Promise.all(
    latestAttempts.map(async (a) => {
      const [alert, pendingProposal, countLastMinute] = await Promise.all([
        prisma.alert.findFirst({ where: { ip: a.ip }, orderBy: { createdAt: "desc" } }),
        prisma.proposal.findFirst({ where: { ip: a.ip, status: "en_attente" } }),
        prisma.logEntry.count({
          where: { ip: a.ip, createdAt: { gte: new Date(a.createdAt.getTime() - 60_000), lte: a.createdAt } },
        }),
      ]);
      return {
        ...a,
        alertType: alert?.type ?? null,
        status: pendingProposal ? "À valider" : "Analysé",
        countLastMinute,
      };
    })
  );

  const stats: { label: string; value: number; icon: IconName; tone: string }[] = [
    { label: "Tentatives enregistrées", value: attemptsCount, icon: "activite", tone: "bg-surface-2 text-ligne" },
    { label: "Alertes en attente", value: pendingAlerts, icon: "cloche", tone: "bg-alerte-voile text-alerte" },
    { label: "Règles actives", value: activeRules, icon: "bouclier", tone: "bg-[color-mix(in_srgb,var(--color-accent)_18%,var(--color-surface))] text-accent-fort" },
    { label: "IP en liste blanche", value: whitelistCount, icon: "confiance", tone: "bg-succes-voile text-succes" },
    { label: "IP bloquées", value: blockedIps.length, icon: "bloque", tone: "bg-danger-voile text-danger" },
  ];

  return (
    <div className="space-y-12">
      <PageHeader kicker={`Bonjour ${admin?.name ?? ""}`} title="Vue d'ensemble" description="L'état de vos accès, d'un seul regard." />

      {/* Indicateurs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 110}>
            <Tilt className="carte group p-6 hover:shadow-profonde">
              <span className={`grid h-11 w-11 place-items-center rounded-full transition-transform duration-1000 group-hover:rotate-[-8deg] group-hover:scale-110 ${s.tone}`}>
                <Icon name={s.icon} />
              </span>
              <p className="mt-6 font-titre text-4xl tabular-nums text-texte">
                <CountUp value={s.value} />
              </p>
              <p className="mt-1 text-sm text-texte-doux">{s.label}</p>
            </Tilt>
          </Reveal>
        ))}
      </div>

      {/* Tableau */}
      <Reveal delay={200}>
        <Panel title="Dernières tentatives" subtitle="Les 10 événements les plus récents">
          {attemptsDetailed.length === 0 ? (
            <EmptyState>Aucune tentative reçue pour le moment.</EmptyState>
          ) : (
            <div className="table-zone">
              <table className="table-chaude">
                <thead>
                  <tr>
                    <th>Heure</th>
                    <th>Source</th>
                    <th>Système</th>
                    <th>Compte</th>
                    <th>Résultat</th>
                    <th>Type</th>
                    <th>Statut</th>
                    <th className="text-right">1 min</th>
                  </tr>
                </thead>
                <tbody>
                  {attemptsDetailed.map((a) => (
                    <tr key={a.id}>
                      <td data-label="Heure" className="whitespace-nowrap font-mono text-xs text-texte-doux">{dateTime(a.createdAt)}</td>
                      <td data-label="Source" className="ip">{a.ip}</td>
                      <td data-label="Système" className="text-texte-doux">{a.system}</td>
                      <td data-label="Compte" className="text-texte-doux">{a.account}</td>
                      <td data-label="Résultat">
                        <Badge tone={a.success ? "succes" : "danger"}>{a.success ? "Réussie" : "Échec"}</Badge>
                      </td>
                      <td data-label="Type" className="whitespace-nowrap text-texte-doux">{a.alertType ?? "—"}</td>
                      <td data-label="Statut">
                        <Badge tone={a.status === "À valider" ? "alerte" : "neutre"} dot={false}>
                          {a.status}
                        </Badge>
                      </td>
                      <td data-label="1 min" className="text-right font-mono tabular-nums text-texte">{a.countLastMinute}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>
      </Reveal>
    </div>
  );
}
