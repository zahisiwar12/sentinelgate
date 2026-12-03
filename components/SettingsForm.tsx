"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SettingsForm({
  seuilAlerte,
  seuilBlocage,
}: {
  seuilAlerte: number;
  seuilBlocage: number;
}) {
  const router = useRouter();
  const [alerte, setAlerte] = useState(Math.round(seuilAlerte * 100));
  const [blocage, setBlocage] = useState(Math.round(seuilBlocage * 100));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function enregistrer(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        seuilAlerte: alerte / 100,
        seuilBlocage: blocage / 100,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Erreur");
      return;
    }
    router.refresh();
  }

  return (
    <form onSubmit={enregistrer} className="space-y-8">
      {/* Aperçu : les deux seuils sur une même échelle */}
      <div aria-hidden className="relative h-3 overflow-hidden rounded-full bg-succes-voile">
        <span
          className="absolute inset-y-0 bg-alerte-voile transition-all duration-700"
          style={{ left: `${alerte}%`, right: `${100 - blocage}%` }}
        />
        <span
          className="absolute inset-y-0 right-0 bg-danger-voile transition-all duration-700"
          style={{ left: `${blocage}%` }}
        />
        <span className="absolute inset-y-0 w-0.5 bg-alerte transition-all duration-700" style={{ left: `${alerte}%` }} />
        <span className="absolute inset-y-0 w-0.5 bg-danger transition-all duration-700" style={{ left: `${blocage}%` }} />
      </div>

      <div>
        <label htmlFor="seuil-alerte" className="mb-3 flex items-baseline justify-between gap-4">
          <span className="label-caps">Seuil d&apos;alerte</span>
          <span className="font-titre text-3xl text-alerte tabular-nums">{alerte} %</span>
        </label>
        <input
          id="seuil-alerte"
          type="range"
          min={1}
          max={99}
          value={alerte}
          onChange={(e) => setAlerte(Number(e.target.value))}
          className="w-full"
        />
      </div>
      <div>
        <label htmlFor="seuil-blocage" className="mb-3 flex items-baseline justify-between gap-4">
          <span className="label-caps">Seuil de blocage proposé</span>
          <span className="font-titre text-3xl text-danger tabular-nums">{blocage} %</span>
        </label>
        <input
          id="seuil-blocage"
          type="range"
          min={1}
          max={99}
          value={blocage}
          onChange={(e) => setBlocage(Number(e.target.value))}
          className="w-full"
        />
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-danger-voile px-4 py-3 text-sm text-danger animate-fondu">
          {error}
        </p>
      )}
      <button disabled={loading} className="btn btn-primary">
        {loading ? "Enregistrement..." : "Enregistrer"}
      </button>
    </form>
  );
}
