import { getSettings } from "@/lib/settings";
import SettingsForm from "@/components/SettingsForm";
import PageHeader from "@/components/ui/PageHeader";
import Panel from "@/components/ui/Panel";

export default async function SettingsPage() {
  const settings = await getSettings();

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Détection"
        title="Réglages de détection"
        description="Le seuil de blocage doit toujours être supérieur ou égal au seuil d'alerte."
      />

      <Panel padded className="max-w-2xl animate-fondu [animation-delay:200ms]">
        <SettingsForm seuilAlerte={settings.seuilAlerte} seuilBlocage={settings.seuilBlocage} />
      </Panel>
    </div>
  );
}
