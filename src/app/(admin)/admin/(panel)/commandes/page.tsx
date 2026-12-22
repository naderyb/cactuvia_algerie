import { and, count, desc, eq, ilike, or } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { wilayas } from "@/data/wilayas";
import { dateTime, price } from "@/lib/format";
import { isStatus, STATUS } from "@/lib/order-status";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Commandes" };
const PER_PAGE = 30;

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ statut?: string; page?: string; q?: string }>;
}) {
  await requireUser();
  const { statut, page, q: rawQuery } = await searchParams;
  const status = isStatus(statut) ? statut : undefined;
  const query = typeof rawQuery === "string" ? rawQuery.trim() : "";
  const pattern = `%${query.replace(/[\\%_]/g, "\\$&")}%`;
  const phoneOnly = query.length > 0 && /^[\d\s()+.-]+$/.test(query);
  let phoneQuery = query.replace(/\D/g, "");
  if (phoneQuery.startsWith("213") && phoneQuery.length > 3) {
    phoneQuery = `0${phoneQuery.slice(3)}`;
  }
  const current = Math.max(1, Math.min(10_000, Number(page) || 1));
  const search = query
    ? or(
        ilike(orders.nom, pattern),
        ilike(orders.reference, pattern),
        ...(phoneOnly && phoneQuery ? [ilike(orders.tel, `%${phoneQuery}%`)] : []),
      )
    : undefined;
  const where = and(status ? eq(orders.status, status) : undefined, search);

  const [rows, [total], counts] = await Promise.all([
    db
      .select()
      .from(orders)
      .where(where)
      .orderBy(desc(orders.createdAt))
      .limit(PER_PAGE)
      .offset((current - 1) * PER_PAGE),
    db.select({ n: count() }).from(orders).where(where),
    db
      .select({ status: orders.status, n: count() })
      .from(orders)
      .where(search)
      .groupBy(orders.status),
  ]);
  const pages = Math.max(1, Math.ceil(total!.n / PER_PAGE));
  const n = (s: string) => counts.find((c) => c.status === s)?.n ?? 0;
  const all = counts.reduce((sum, c) => sum + c.n, 0);

  const ordersHref = (
    nextStatus: string | undefined,
    nextPage?: number,
    includeQuery = true,
  ) => {
    const params = new URLSearchParams();
    if (nextStatus) params.set("statut", nextStatus);
    if (includeQuery && query) params.set("q", query);
    if (nextPage) params.set("page", String(nextPage));
    const searchParams = params.toString();
    return searchParams ? `/admin/commandes?${searchParams}` : "/admin/commandes";
  };

  const tab = (label: string, value: string | undefined, qty: number) => (
    <Link
      key={label}
      href={ordersHref(value)}
      aria-current={status === value ? "page" : undefined}
      className={`rounded-full px-5 py-2.5 font-sans text-[0.7rem] tracking-[0.24em] uppercase transition-colors ${status === value ? "bg-violet text-creme" : "hover:bg-violet/10"}`}
    >
      {label} <span className="opacity-60">· {qty}</span>
    </Link>
  );

  return (
    <>
      <h1 className="text-5xl font-thin">Commandes</h1>
      <form
        action="/admin/commandes"
        method="get"
        role="search"
        className="mt-8 border border-violet/10 bg-violet/2 p-5 md:p-6"
      >
        <div className="flex flex-wrap items-end gap-3">
          <label className="eyebrow min-w-64 flex-1 text-violet/70">
            Rechercher par nom, téléphone ou référence
            <div className="relative mt-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-violet/55"
              >
                <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.5" />
                <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Ex. Amel, 0550 12 34 56, CV-AB12CD34"
                autoComplete="off"
                className="w-full border border-violet/20 bg-creme py-3 pr-4 pl-11 font-body text-base tracking-normal normal-case outline-none transition-colors placeholder:text-violet/40 focus:border-violet"
              />
            </div>
          </label>
          {status && <input type="hidden" name="statut" value={status} />}
          <button type="submit" className="btn bg-violet text-creme">
            Rechercher
          </button>
          {query && (
            <Link
              href={ordersHref(status, undefined, false)}
              className="link-u pb-3 text-sm"
            >
              Effacer
            </Link>
          )}
        </div>
        <p className="mt-3 text-xs text-violet/60">
          La recherche ignore les majuscules et accepte les numéros avec ou sans espaces.
        </p>
      </form>
      <nav
        aria-label="Statuts"
        className="mt-10 flex flex-wrap gap-2 border-y border-violet/10 py-4"
      >
        {tab("Toutes", undefined, all)}
        {Object.entries(STATUS).map(([key, label]) => tab(label, key, n(key)))}
      </nav>

      {query && (
        <p role="status" className="mt-8 text-sm text-violet/70">
          {total!.n} commande{total!.n === 1 ? "" : "s"} trouvée
          {total!.n === 1 ? "" : "s"} pour{" "}
          <span className="font-medium text-violet">« {query} »</span>
        </p>
      )}

      {rows.length === 0 ? (
        <p className="mt-12 text-violet/70">
          {query
            ? "Aucune commande ne correspond. Essayez un nom, un numéro de téléphone ou une référence."
            : "Aucune commande."}
        </p>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-3xl text-left text-sm">
            <thead>
              <tr className="eyebrow border-b-2 border-violet text-violet/70">
                <th className="py-3">Référence</th>
                <th>Date</th>
                <th>Client</th>
                <th>Téléphone</th>
                <th>Wilaya</th>
                <th>Total</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id} className="border-b border-violet/10">
                  <td className="py-4">
                    <Link
                      href={`/admin/commandes/${o.id}`}
                      className="link-u font-sans tracking-[0.12em]"
                    >
                      {o.reference}
                    </Link>
                  </td>
                  <td>{dateTime(o.createdAt)}</td>
                  <td>{o.nom}</td>
                  <td>
                    <a className="link-u" href={`tel:+213${o.tel.slice(1)}`}>
                      {o.tel}
                    </a>
                  </td>
                  <td>{wilayas[o.wilaya - 1]}</td>
                  <td>{price(o.total)}</td>
                  <td>
                    <span
                      className={
                        o.status === "nouvelle"
                          ? "border-b-2 border-orange"
                          : ""
                      }
                    >
                      {isStatus(o.status) ? STATUS[o.status] : o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pages > 1 && (
        <p className="mt-8 flex items-center gap-6 text-sm">
          {current > 1 && (
            <Link
              className="link-u"
              href={ordersHref(status, current - 1)}
            >
              ← Précédentes
            </Link>
          )}
          <span>
            Page {current} / {pages}
          </span>
          {current < pages && (
            <Link
              className="link-u"
              href={ordersHref(status, current + 1)}
            >
              Suivantes →
            </Link>
          )}
        </p>
      )}
    </>
  );
}
