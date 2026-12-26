import { asc, count, desc, eq, lte } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { gammes, orders, products } from "@/db/schema";
import { wilayas } from "@/data/wilayas";
import { dateTime, price } from "@/lib/format";
import { isStatus, STATUS } from "@/lib/order-status";
import { requireUser } from "@/lib/session";

const section =
  "eyebrow flex h-9 items-start justify-between border-b-2 border-violet text-violet/70";

export default async function Dashboard() {
  const user = await requireUser();
  const [[fresh], [total], [ranges], recent, low] = await Promise.all([
    db.select({ n: count() }).from(orders).where(eq(orders.status, "nouvelle")),
    db.select({ n: count() }).from(products),
    db.select({ n: count() }).from(gammes),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(6),
    db
      .select({ id: products.id, nom: products.nom, stock: products.stock })
      .from(products)
      .where(lte(products.stock, 3))
      .orderBy(asc(products.stock))
      .limit(8),
  ]);
  const cards = [
    ["Commandes à traiter", fresh!.n, "/admin/commandes?statut=nouvelle"],
    ["Produits", total!.n, "/admin/produits"],
    ["Stock faible (3 ou moins)", low.length, "/admin/produits"],
    ["Gammes", ranges!.n, null],
  ] as const;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow text-violet/70">Administration</p>
          <h1 className="mt-3 text-5xl font-thin">Tableau de bord</h1>
        </div>
        {user.role === "admin" && (
          <Link
            href="/admin/statistiques"
            className="btn border border-violet hover:text-creme"
            style={{ "--fill": "var(--color-violet)" } as React.CSSProperties}
          >
            Voir les statistiques
          </Link>
        )}
      </div>

      <dl className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value, href]) => {
          const body = (
            <>
              <dt className="eyebrow text-violet/70">{label}</dt>
              <dd className="mt-4 font-sans text-5xl font-thin">{value}</dd>
            </>
          );
          const box = "block h-full border-t-2 border-orange bg-violet/5 p-7";
          return href ? (
            <Link
              key={label}
              href={href}
              className={`${box} transition-colors hover:bg-violet/10`}
            >
              {body}
            </Link>
          ) : (
            <div key={label} className={box}>
              {body}
            </div>
          );
        })}
      </dl>

      <div className="mt-16 grid items-start gap-14 lg:grid-cols-[1.6fr_1fr]">
        <section aria-labelledby="recentes">
          <h2 id="recentes" className={section}>
            Dernières commandes
            <Link href="/admin/commandes" className="link-u text-violet">
              Tout voir
            </Link>
          </h2>
          {recent.length === 0 ? (
            <p className="mt-5 text-sm text-violet/70">
              Aucune commande pour le moment.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-xl text-left text-sm">
                <thead className="sr-only">
                  <tr>
                    <th>Référence</th>
                    <th>Client</th>
                    <th>Total</th>
                    <th>Statut</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((o) => (
                    <tr
                      key={o.id}
                      className="border-b border-violet/10 transition-colors hover:bg-violet/5 [&>td]:py-4"
                    >
                      <td className="pr-4 font-sans tracking-[0.08em]">
                        <Link
                          href={`/admin/commandes/${o.id}`}
                          className="link-u"
                        >
                          {o.reference}
                        </Link>
                      </td>
                      <td className="pr-4">
                        {o.nom}
                        <span className="block text-xs text-violet/70">
                          {wilayas[o.wilaya - 1]}
                        </span>
                      </td>
                      <td className="pr-4 whitespace-nowrap">
                        {price(o.total)}
                      </td>
                      <td className="pr-4">
                        <span
                          className={
                            o.status === "nouvelle"
                              ? "border-b-2 border-orange"
                              : "text-violet/70"
                          }
                        >
                          {isStatus(o.status) ? STATUS[o.status] : o.status}
                        </span>
                      </td>
                      <td className="text-right text-xs whitespace-nowrap text-violet/70">
                        {dateTime(o.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section aria-labelledby="stock">
          <h2 id="stock" className={section}>
            À réapprovisionner
          </h2>
          {low.length === 0 ? (
            <p className="mt-5 text-sm text-violet/70">
              Tous les stocks sont suffisants.
            </p>
          ) : (
            <ul className="text-sm">
              {low.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between gap-4 border-b border-violet/10 py-4"
                >
                  <Link href={`/admin/produits/${p.id}`} className="link-u">
                    {p.nom}
                  </Link>
                  <span
                    className={`shrink-0 ${p.stock === 0 ? "border-b-2 border-orange" : "text-violet/70"}`}
                  >
                    {p.stock === 0 ? "Épuisé" : `${p.stock} restant(s)`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
