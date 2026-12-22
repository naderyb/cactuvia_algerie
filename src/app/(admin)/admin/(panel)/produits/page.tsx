import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { gammes, products } from "@/db/schema";
import { price } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { updateStock } from "./actions";

export const metadata: Metadata = { title: "Produits" };

export default async function ProductsPage() {
  await requireUser();
  const rows = await db
    .select({ p: products, gamme: gammes.titre })
    .from(products)
    .innerJoin(gammes, eq(products.gammeId, gammes.id))
    .orderBy(asc(gammes.ordre), asc(products.nom));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-5xl font-thin">Produits</h1>
        <Link
          href="/admin/produits/nouveau"
          className="btn bg-violet text-creme"
        >
          Nouveau produit
        </Link>
      </div>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-2xl text-left text-sm">
          <thead>
            <tr className="eyebrow border-b-2 border-violet text-violet/70">
              <th className="py-3">Produit</th>
              <th>Gamme</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>État</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ p, gamme }) => (
              <tr key={p.id} className="border-b border-violet/10">
                <td className="py-4">
                  <Link
                    href={`/admin/produits/${p.id}`}
                    className="link-u font-sans tracking-[0.08em]"
                  >
                    {p.nom}
                  </Link>
                </td>
                <td>{gamme}</td>
                <td>{price(p.prix)}</td>
                <td>
                  <form
                    action={updateStock.bind(null, p.id)}
                    className="flex items-center gap-2"
                  >
                    <input
                      key={p.stock}
                      name="stock"
                      type="number"
                      min={0}
                      defaultValue={p.stock}
                      aria-label={`Stock de ${p.nom}`}
                      className={`w-20 border bg-creme px-2 py-1 ${p.stock <= 3 ? "border-orange" : "border-violet/20"}`}
                    />
                    <button type="submit" className="link-u">
                      OK
                    </button>
                  </form>
                </td>
                <td>{p.publie ? "Publié" : "Brouillon"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
