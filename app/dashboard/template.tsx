/** Rejoué à chaque navigation : chaque page du tableau de bord entre en fondu. */
export default function DashboardTemplate({ children }: { children: React.ReactNode }) {
  return <div className="animate-fondu">{children}</div>;
}
