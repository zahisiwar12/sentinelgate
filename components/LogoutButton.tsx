"use client";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="group flex w-full items-center gap-3 rounded-full border border-clair/20 px-4 py-2.5 text-sm text-clair/80 transition-colors duration-700 hover:border-halo hover:text-clair"
    >
      <Icon name="sortie" className="h-4 w-4 transition-transform duration-700 group-hover:-translate-x-0.5" />
      Se déconnecter
    </button>
  );
}
