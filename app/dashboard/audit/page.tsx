import { prisma } from "@/lib/prisma";
import PageHeader from "@/components/ui/PageHeader";
import Panel, { EmptyState } from "@/components/ui/Panel";
import { dateTime } from "@/components/ui/format";

export default async function AuditPage() {
  const logs = await prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
  });

  // On récupère le nom de chaque administrateur une seule fois
  const adminIds = [...new Set(logs.map((l) => l.adminId))];
  const admins = await prisma.user.findMany({
    where: { id: { in: adminIds } },
    select: { id: true, name: true },
  });
  const nomParId = new Map(admins.map((a) => [a.id, a.name]));

  return (
    <div className="space-y-10">
      <PageHeader kicker="Traçabilité" title="Journal d'audit" description="Qui a décidé quoi, et quand." />

      <Panel padded className="animate-fondu [animation-delay:200ms]">
        {logs.length === 0 ? (
          <EmptyState>Aucune action enregistrée pour le moment.</EmptyState>
        ) : (
          // Frise chronologique : un filet doré relie les décisions.
          <ol className="relative ml-2 border-l border-halo/50">
            {logs.map((l, i) => (
              <li
                key={l.id}
                className="relative pb-8 pl-8 last:pb-0 animate-fondu"
                style={{ animationDelay: `${250 + Math.min(i, 10) * 60}ms` }}
              >
                <span
                  aria-hidden
                  className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-surface bg-accent shadow-douce"
                />
                <p className="font-mono text-xs text-texte-doux">{dateTime(l.createdAt)}</p>
                <p className="mt-1 text-texte">
                  <span className="font-titre text-lg">{nomParId.get(l.adminId) ?? "Inconnu"}</span>
                  <span className="text-texte-doux"> — {l.action}</span>
                </p>
                <p className="mt-1 inline-block rounded-full bg-surface-2 px-3 py-0.5 font-mono text-sm text-ligne">{l.target}</p>
              </li>
            ))}
          </ol>
        )}
      </Panel>
    </div>
  );
}
