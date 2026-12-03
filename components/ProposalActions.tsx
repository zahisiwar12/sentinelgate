"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProposalActions({ id }: { id: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function decide(decision: "approuver" | "rejeter") {
    setLoading(true);
    await fetch(`/api/proposals/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ decision }),
    });
    setLoading(false);
    router.refresh();
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button disabled={loading} onClick={() => decide("approuver")} className="btn btn-sm btn-danger">
        Approuver le blocage
      </button>
      <button disabled={loading} onClick={() => decide("rejeter")} className="btn btn-sm btn-ghost">
        Rejeter
      </button>
    </div>
  );
}
