import type { Metadata } from "next";
import { desc } from "drizzle-orm";
import CreateUserForm from "@/components/admin/CreateUserForm";
import { db } from "@/db";
import { user } from "@/db/auth-schema";
import { requireUser } from "@/lib/session";
import { createStaffUser } from "./actions";

export const metadata: Metadata = { title: "Comptes" };

export default async function UsersPage() {
  await requireUser("admin");
  const users = await db
    .select({
      name: user.name,
      email: user.email,
      role: user.role,
      mustChangePassword: user.mustChangePassword,
      createdAt: user.createdAt,
    })
    .from(user)
    .orderBy(desc(user.createdAt));

  return (
    <>
      <h1 className="text-5xl font-thin">Comptes</h1>
      <p className="mt-4 max-w-2xl text-violet/70">
        Créez des comptes pour l’équipe. Le mot de passe provisoire est affiché
        une seule fois et doit être changé à la première connexion.
      </p>

      <section className="mt-12 max-w-3xl border-t border-violet/20 pt-8">
        <h2 className="text-3xl font-thin">Ajouter un utilisateur</h2>
        <CreateUserForm action={createStaffUser} />
      </section>

      <section className="mt-16 border-t border-violet/20 pt-8">
        <h2 className="text-3xl font-thin">Comptes existants</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-150 border-collapse text-left">
            <thead>
              <tr className="eyebrow border-b border-violet/20 text-violet/70">
                <th className="py-3 pr-5">Nom</th>
                <th className="py-3 pr-5">E-mail</th>
                <th className="py-3 pr-5">Rôle</th>
                <th className="py-3">Accès</th>
              </tr>
            </thead>
            <tbody>
              {users.map((account) => (
                <tr
                  key={account.email}
                  className="border-b border-violet/10 align-top"
                >
                  <td className="py-4 pr-5">{account.name}</td>
                  <td className="py-4 pr-5">{account.email}</td>
                  <td className="py-4 pr-5">
                    {account.role === "admin" ? "Administrateur" : "Gestionnaire"}
                  </td>
                  <td className="py-4">
                    {account.mustChangePassword
                      ? "Changement du mot de passe requis"
                      : "Actif"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
