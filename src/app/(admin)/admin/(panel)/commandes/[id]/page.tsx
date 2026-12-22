import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConfirmSubmit from "@/components/admin/ConfirmSubmit";
import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";
import { wilayas } from "@/data/wilayas";
import { dateTime, price } from "@/lib/format";
import { ACTION_LABEL, isStatus, NEXT, STATUS } from "@/lib/order-status";
import { requireUser } from "@/lib/session";
import { changeStatus } from "../actions";

export const metadata: Metadata = { title: "Commande" };

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1 || id > 2_147_483_647) notFound();

  const [order] = await db.select().from(orders).where(eq(orders.id, id));
  if (!order) notFound();
  const items = await db
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, id));
  const status = isStatus(order.status) ? order.status : "nouvelle";
  const next = NEXT[status];

  const info: [string, React.ReactNode][] = [
    ["Client", order.nom],
    [
      "Téléphone",
      <a key="t" className="link-u" href={`tel:+213${order.tel.slice(1)}`}>
        {order.tel}
      </a>,
    ],
    [
      "Livraison",
      `${order.mode === "domicile" ? "À domicile" : "Au bureau du livreur"} - ${order.commune}, ${wilayas[order.wilaya - 1]}`,
    ],
    ...(order.adresse ? [["Adresse", order.adresse] as [string, string]] : []),
    ...(order.note ? [["Note du client", order.note] as [string, string]] : []),
    ["Paiement", "À la livraison, en espèces"],
    [
      "Consentement",
      `CGV « ${order.cgvVersion} » acceptées le ${dateTime(order.consentAt)}`,
    ],
  ];

  return (
    <>
      <Link href="/admin/commandes" className="eyebrow link-u pb-1">
        ← Commandes
      </Link>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <h1 className="font-sans text-4xl font-thin tracking-[0.12em]">
          {order.reference}
        </h1>
        <p className="eyebrow border-b-2 border-orange pb-1">
          {STATUS[status]}
        </p>
      </div>
      <p className="mt-2 text-sm text-violet/70">
        Reçue le {dateTime(order.createdAt)}
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <dl className="grid gap-4 border border-violet/15 p-6 text-sm">
            {info.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-4">
                <dt className="text-violet/70">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          {next.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {next.map((s) => (
                <form key={s} action={changeStatus.bind(null, id, s)}>
                  {s === "annulee" ? (
                    <ConfirmSubmit message="Annuler cette commande ? Les produits seront remis en stock.">
                      {ACTION_LABEL[s]}
                    </ConfirmSubmit>
                  ) : (
                    <button type="submit" className="btn bg-violet text-creme">
                      {ACTION_LABEL[s]}
                    </button>
                  )}
                </form>
              ))}
            </div>
          )}
          {status === "retournee" && (
            <p className="mt-6 text-sm text-violet/70">
              Retour : le stock n’est pas remis automatiquement. Vérifiez l’état
              des produits, puis corrigez le stock dans Produits.
            </p>
          )}
        </div>

        <aside className="h-fit bg-violet/4 p-7">
          <p className="eyebrow">Récapitulatif</p>
          <ul className="mt-6 grid gap-4 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-4">
                <span>
                  {i.nom}{" "}
                  <span className="text-violet/70">
                    {i.contenance} × {i.qty}
                  </span>
                </span>
                <span className="shrink-0 font-sans">
                  {price(i.prix * i.qty)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 grid gap-2 border-t border-violet/15 pt-5 text-sm">
            <div className="flex justify-between">
              <dt>Sous-total</dt>
              <dd>{price(order.sousTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Livraison</dt>
              <dd>{price(order.frais)}</dd>
            </div>
            <div className="mt-2 flex justify-between font-sans text-lg">
              <dt>À encaisser</dt>
              <dd>{price(order.total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  );
}
