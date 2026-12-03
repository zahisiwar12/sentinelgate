"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setLoading(false);
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Une erreur est survenue");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full flex-col gap-5">
      {mode === "register" && (
        <label className="flex flex-col gap-2">
          <span className="label-caps">Nom</span>
          <input name="name" placeholder="Votre nom" autoComplete="name" required className="champ" />
        </label>
      )}
      <label className="flex flex-col gap-2">
        <span className="label-caps">Email</span>
        <input
          name="email"
          type="email"
          placeholder="admin@exemple.fr"
          autoComplete="email"
          required
          className="champ"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="label-caps">Mot de passe</span>
        <input
          name="password"
          type="password"
          placeholder="••••••••"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          required
          className="champ"
        />
      </label>
      {error && (
        <p role="alert" className="rounded-2xl bg-danger-voile px-4 py-3 text-sm text-danger animate-fondu">
          {error}
        </p>
      )}
      <button disabled={loading} className="btn btn-primary mt-2 w-full">
        {loading ? (
          <>
            <span
              className="h-3.5 w-3.5 rounded-full border border-surface/40 border-t-surface animate-spin"
              aria-hidden
            />
            Patientez...
          </>
        ) : mode === "login" ? (
          "Se connecter"
        ) : (
          "S'inscrire"
        )}
      </button>
    </form>
  );
}
