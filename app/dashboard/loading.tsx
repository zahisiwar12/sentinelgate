/** Affiché pendant le chargement des données d'une page du tableau de bord. */
export default function DashboardLoading() {
  return (
    <div className="space-y-12" role="status" aria-live="polite">
      <span className="sr-only">Chargement…</span>

      {/* En-tête */}
      <div className="space-y-4" aria-hidden>
        <div className="squelette h-3 w-28" />
        <div className="squelette h-12 w-72 max-w-full" />
        <div className="squelette h-4 w-96 max-w-full" />
      </div>

      {/* Indicateurs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="carte space-y-5 p-6" style={{ animationDelay: `${i * 120}ms` }}>
            <div className="squelette h-11 w-11 rounded-full" />
            <div className="squelette h-9 w-20" />
            <div className="squelette h-3 w-32 max-w-full" />
          </div>
        ))}
      </div>

      {/* Tableau */}
      <div className="carte overflow-hidden" aria-hidden>
        <div className="space-y-2 border-b border-halo/30 px-8 py-6">
          <div className="squelette h-6 w-48" />
          <div className="squelette h-3 w-64 max-w-full" />
        </div>
        <div className="divide-y divide-halo/15">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="flex items-center gap-6 px-8 py-5">
              <div className="squelette h-3 w-32" />
              <div className="squelette h-3 w-28" />
              <div className="squelette hidden h-3 w-20 md:block" />
              <div className="squelette hidden h-3 w-24 md:block" />
              <div className="squelette ml-auto h-6 w-20 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
