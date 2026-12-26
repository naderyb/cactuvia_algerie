import "server-only";
import { and, count, desc, eq, gte, notInArray, sql, sum } from "drizzle-orm";
import { db } from "@/db";
import { orderItems, orders } from "@/db/schema";

export const PERIODS = [7, 30, 90] as const;
const DAY = 24 * 60 * 60 * 1000;

/** Statistiques de vente sur `days` jours. Les commandes annulées ou retournées ne comptent pas comme ventes. */
export async function getStats(days: number) {
  const since = new Date(Date.now() - days * DAY);
  const period = gte(orders.createdAt, since);
  const sold = and(period, notInArray(orders.status, ["annulee", "retournee"]));
  const day = sql<string>`to_char(${orders.createdAt} at time zone 'Africa/Algiers', 'YYYY-MM-DD')`;

  const [byStatus, daily, topProducts, topWilayas] = await Promise.all([
    db
      .select({ status: orders.status, n: count(), total: sum(orders.total) })
      .from(orders)
      .where(period)
      .groupBy(orders.status),
    db
      .select({ day, n: count(), total: sum(orders.total) })
      .from(orders)
      .where(sold)
      .groupBy(day)
      .orderBy(day),
    db
      .select({
        nom: orderItems.nom,
        qty: sum(orderItems.qty),
        ca: sql<string>`sum(${orderItems.prix} * ${orderItems.qty})`,
      })
      .from(orderItems)
      .innerJoin(orders, eq(orderItems.orderId, orders.id))
      .where(sold)
      .groupBy(orderItems.nom)
      .orderBy(desc(sum(orderItems.qty)))
      .limit(5),
    db
      .select({ wilaya: orders.wilaya, n: count() })
      .from(orders)
      .where(sold)
      .groupBy(orders.wilaya)
      .orderBy(desc(count()))
      .limit(5),
  ]);

  const of = (...s: string[]) => byStatus.filter((r) => s.includes(r.status));
  const sumOf = (rows: typeof byStatus) =>
    rows.reduce((n, r) => n + Number(r.total ?? 0), 0);
  const countOf = (rows: typeof byStatus) => rows.reduce((n, r) => n + r.n, 0);

  const delivered = of("livree");
  const inProgress = of("nouvelle", "confirmee", "expediee");
  const lost = of("annulee", "retournee");
  const all = countOf(byStatus);
  const kept = all - countOf(lost);

  // Un point par jour, même sans commande, à l’heure d’Alger.
  const perDay = new Map(
    daily.map((d) => [d.day, { n: d.n, total: Number(d.total ?? 0) }]),
  );
  const series = Array.from({ length: days }, (_, i) => {
    const key = new Date(Date.now() - (days - 1 - i) * DAY).toLocaleDateString(
      "sv-SE",
      { timeZone: "Africa/Algiers" },
    );
    return { day: key, ...(perDay.get(key) ?? { n: 0, total: 0 }) };
  });

  return {
    days,
    revenueDelivered: sumOf(delivered),
    revenueInProgress: sumOf(inProgress),
    orders: all,
    basket: kept ? Math.round((sumOf(byStatus) - sumOf(lost)) / kept) : 0,
    lostRate: all ? Math.round((countOf(lost) / all) * 100) : 0,
    series,
    topProducts: topProducts.map((p) => ({
      nom: p.nom,
      qty: Number(p.qty ?? 0),
      ca: Number(p.ca ?? 0),
    })),
    topWilayas,
  };
}
