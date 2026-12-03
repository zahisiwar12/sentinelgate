"use client";

import Link from "next/link";
import { useState } from "react";
import DashboardNav, { type NavLink } from "@/components/DashboardNav";
import LogoutButton from "@/components/LogoutButton";
import Emblem from "@/components/ui/Emblem";
import Guilloche from "@/components/ui/Guilloche";

function Brand() {
  return (
    <Link href="/dashboard" className="inline-flex items-center gap-3 font-titre text-xl text-clair">
      <Emblem id="logo-tableau" glow />
      SentinelGate
    </Link>
  );
}

function Status() {
  return (
    <p className="flex items-center gap-2 text-[0.62rem] tracking-[0.24em] uppercase text-clair/70">
      <span className="pastille-vivante" aria-hidden />
      Système actif
    </p>
  );
}

/** Barre latérale en noyer (bureau) et menu déroulant (mobile). */
export default function DashboardSidebar({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Bureau */}
      <aside className="sticky top-0 isolate hidden h-screen w-72 shrink-0 flex-col gap-10 overflow-y-auto overflow-x-hidden bg-nuit bg-[radial-gradient(30rem_20rem_at_0%_0%,rgb(34_211_238/0.16),transparent_70%)] px-5 py-8 lg:flex">
        <Guilloche className="absolute -bottom-28 -left-28 -z-10 h-[26rem] w-[26rem]" couleur="#38bdf8" opacite={0.14} />
        <div className="space-y-3 px-3">
          <Brand />
          <Status />
        </div>
        <DashboardNav links={links} />
        <div className="mt-auto space-y-4">
          <span className="mx-3 block h-px bg-halo/30" aria-hidden />
          <LogoutButton />
        </div>
      </aside>

      {/* Mobile */}
      <div className="sticky top-0 z-40 bg-nuit px-5 py-4 lg:hidden">
        <div className="flex items-center justify-between">
          <Brand />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-dashboard"
            className="btn btn-sm border border-halo/50 text-clair"
          >
            {open ? "Fermer" : "Menu"}
          </button>
        </div>
        <div
          id="menu-dashboard"
          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-doux)] ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden" inert={!open}>
            <div className="space-y-6 pb-2 pt-6">
              <Status />
              <DashboardNav links={links} onNavigate={() => setOpen(false)} />
              <LogoutButton />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
