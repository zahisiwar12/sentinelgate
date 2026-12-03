import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import DashboardSidebar from "@/components/DashboardSidebar";
import type { NavLink } from "@/components/DashboardNav";

const links: NavLink[] = [
  { href: "/dashboard", label: "Vue d'ensemble", icon: "maison" },
  { href: "/dashboard/attempts", label: "Tentatives", icon: "activite" },
  { href: "/dashboard/alerts", label: "Alertes", icon: "cloche" },
  { href: "/dashboard/proposals", label: "Propositions", icon: "balance" },
  { href: "/dashboard/rules", label: "Règles actives", icon: "bouclier" },
  { href: "/dashboard/whitelist", label: "Liste blanche", icon: "confiance" },
  { href: "/dashboard/audit", label: "Journal d'audit", icon: "livre" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <DashboardSidebar links={links} />
      <main className="min-w-0 flex-1 px-5 py-10 md:px-10 lg:px-14 lg:py-14">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
