"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmptyState } from "@/components/ui/Panel";

type Entry = { id: number; ip: string; addedBy: string; createdAt: string };

export default function WhitelistManager({ entries }: { entries: Entry[] }) {
  const router = useRouter();
  const [ip, setIp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function ajouter(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/whitelist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ip }),
    });
    setLoading(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Erreur");
      return;
    }
    setIp("");
    router.refresh();
  }

  async function retirer(id: number) {
    await fetch(`/api/whitelist/${id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div>
      <form onSubmit={ajouter} className="flex flex-wrap gap-3 border-b border-halo/30 p-6 md:px-8">
        <label htmlFor="ip-confiance" className="sr-only">
          Adresse IP à ajouter
        </label>
        <input
          id="ip-confiance"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          placeholder="Ex. 192.168.1.10"
          required
          className="champ min-w-0 flex-1 font-mono"
        />
        <button disabled={loading} className="btn btn-primary">
          Ajouter
        </button>
        {error && (
          <p role="alert" className="w-full rounded-2xl bg-danger-voile px-4 py-3 text-sm text-danger animate-fondu">
            {error}
          </p>
        )}
      </form>

      {entries.length === 0 ? (
        <EmptyState>Aucune IP en liste blanche pour le moment.</EmptyState>
      ) : (
        <div className="table-zone">
          <table className="table-chaude">
            <thead>
              <tr>
                <th>IP</th>
                <th>Ajoutée par</th>
                <th>Date</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e) => (
                <tr key={e.id}>
                  <td data-label="IP" className="ip">{e.ip}</td>
                  <td data-label="Ajoutée par" className="text-texte-doux">{e.addedBy}</td>
                  <td data-label="Date" className="text-texte-doux">{new Date(e.createdAt).toLocaleDateString("fr-FR")}</td>
                  <td data-label="" className="text-right">
                    <button
                      onClick={() => retirer(e.id)}
                      className="link-or text-sm text-danger"
                    >
                      Retirer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
