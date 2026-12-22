import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ChangePasswordForm from "@/components/admin/ChangePasswordForm";
import { getSession } from "@/lib/session";
import { changeTemporaryPassword } from "./actions";

export const metadata: Metadata = { title: "Changer le mot de passe" };

export default async function ChangePasswordPage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (!session.user.mustChangePassword) redirect("/admin");

  return (
    <main className="mx-auto grid min-h-dvh max-w-xl content-center px-5 py-16">
      <p className="eyebrow text-violet/70">Sécurité du compte</p>
      <h1 className="mt-3 text-4xl font-thin">Choisissez un nouveau mot de passe</h1>
      <p className="mt-4 text-violet/70">
        Le mot de passe provisoire ne peut pas être utilisé pour accéder à
        l’administration. Choisissez un mot de passe d’au moins 12 caractères.
      </p>
      <ChangePasswordForm action={changeTemporaryPassword} />
    </main>
  );
}
