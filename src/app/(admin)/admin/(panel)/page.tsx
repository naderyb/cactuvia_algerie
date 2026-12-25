import { count, eq, lte } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { gammes, orders, products } from "@/db/schema";
import { requireUser } from "@/lib/session";

export default async function Dashboard() {
  await requireUser();
  const [[fresh], [total], [ranges], [low]] = await Promise.all([
    db.select({ n: count() }).from(orders).where(eq(orders.status, "nouvelle")),
    db.select({ n: count() }).from(products),
    db.select({ n: count() }).from(gammes),
    db.select({ n: count() }).from(products).where(lte(products.stock, 3)),
  ]);
  const cards = [
    ["Commandes à traiter", fresh!.n, "/admin/commandes?statut=nouvelle"],
    ["Produits", total!.n, "/admin/produits"],
    ["Stock faible (3 ou moins)", low!.n, "/admin/produits"],
    ["Gammes", ranges!.n, null],
  ] as const;

  return (
    <>
      <p className="eyebrow text-violet/70">Administration</p>
      <h1 className="mt-3 text-5xl font-thin">Tableau de bord</h1>
      <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value, href]) => {
          const body = (
            <>
              <dt className="eyebrow text-violet/70">{label}</dt>
              <dd className="mt-4 font-sans text-5xl font-thin">{value}</dd>
            </>
          );
          return href ? (
            <Link
              key={label}
              href={href}
              className="block border-t-2 border-orange bg-violet/5 p-7 transition-colors hover:bg-violet/10"
            >
              {body}
            </Link>
          ) : (
            <div
              key={label}
              className="border-t-2 border-orange bg-violet/5 p-7"
            >
              {body}
            </div>
          );
        })}
      </dl>
    </>
  );
}
