"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "@/components/ui/Icon";

export type NavLink = { href: string; label: string; icon: IconName };

/** Liens du tableau de bord avec repère doré animé sur la page courante. */
export default function DashboardNav({ links, onNavigate }: { links: NavLink[]; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Tableau de bord" className="flex flex-col gap-1">
      {links.map((l, i) => {
        const active = l.href === "/dashboard" ? pathname === l.href : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            style={{ animationDelay: `${150 + i * 60}ms` }}
            className={`group relative flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition-colors duration-700 animate-fondu ${
              active ? "bg-clair/10 text-clair" : "text-clair/75 hover:bg-clair/5 hover:text-clair"
            }`}
          >
            <span
              aria-hidden
              className={`absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-halo transition-transform duration-700 ease-[var(--ease-doux)] ${
                active ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50"
              }`}
            />
            <Icon
              name={l.icon}
              className={`h-4 w-4 shrink-0 transition-colors duration-700 ${active ? "text-halo" : "text-clair/50 group-hover:text-halo"}`}
            />
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
