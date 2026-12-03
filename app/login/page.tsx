import AuthForm from "@/components/AuthForm";
import AuthShell from "@/components/AuthShell";

export default function LoginPage() {
  return (
    <AuthShell title="Connexion" accent="administrateur" description="Accédez au tableau de bord de supervision.">
      <AuthForm mode="login" />
    </AuthShell>
  );
}
