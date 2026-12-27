import Link from "next/link";
import LogoutButton from "@/components/admin/LogoutButton";
import { Brand, Frieze } from "@/components/Text";
import { requireUser } from "@/lib/session";

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return (
    <>
      <header className="bg-violet text-creme">
        <div className="mx-auto flex h-18 max-w-375 items-center justify-between gap-6 px-5 md:px-10">
          <Link href="/admin" aria-label="Tableau de bord" className="shrink-0">
            <Brand kind="logo" className="h-11 text-sauge" />
          </Link>
          <nav
            aria-label="Administration"
            className="eyebrow mr-auto flex gap-6"
          >
            <Link href="/admin/commandes" className="link-u pb-1">
              Commandes
            </Link>
            <Link href="/admin/produits" className="link-u pb-1">
              Produits
            </Link>
            <Link href="/admin/livraison" className="link-u pb-1">
              Livraison
            </Link>
            <Link href="/admin/promotions" className="link-u pb-1">
              Promotions
            </Link>
            {user.role === "admin" && (
              <Link href="/admin/statistiques" className="link-u pb-1">
                Statistiques
              </Link>
            )}
            {user.role === "admin" && (
              <Link href="/admin/utilisateurs" className="link-u pb-1">
                Comptes
              </Link>
            )}
          </nav>
          <div className="flex items-center gap-6">
            <span className="hidden font-sans text-sm sm:inline">
              {user.name} ·{" "}
              {user.role === "admin" ? "Administrateur" : "Gestionnaire"}
            </span>
            <LogoutButton />
          </div>
        </div>
        <Frieze className="text-sauge/60 [--h:8px]" />
      </header>
      <main className="mx-auto max-w-375 px-5 py-14 md:px-10">{children}</main>
    </>
  );
}
