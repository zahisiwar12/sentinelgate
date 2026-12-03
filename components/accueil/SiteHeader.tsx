import Link from "next/link";
import Emblem from "@/components/ui/Emblem";
import { site } from "./content";

export function Logo({ className = "", id = "logo" }: { className?: string; id?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 font-titre text-xl ${className}`}>
      <Emblem id={id} />
      {site.name}
    </span>
  );
}

/** En-tête réduit au strict nécessaire : le projet n'a qu'un accès administrateur, donc seulement « Se connecter ». */
export default function SiteHeader() {
  return (
    <header className="pointer-events-none sticky top-3 z-40 mx-3 mt-3 flex justify-end md:mx-8">
      <Link href={site.login.href} className="btn btn-sm btn-dark pointer-events-auto shadow-lueur">
        {site.login.label}
      </Link>
    </header>
  );
}
