import type { Metadata } from "next";
import Link from "next/link";
import { wilayas } from "@/data/wilayas";
import { price } from "@/lib/format";
import { getStats, PERIODS } from "@/lib/stats";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Statistiques" };

export default async function StatsPage({
  searchParams,
}: {
  searchParams: Promise<{ jours?: string }>;
}) {
  await requireUser("admin"); // réservé aux administrateurs : un gestionnaire est renvoyé au tableau de bord
  const asked = Number((await searchParams).jours);
  const days = PERIODS.find((p) => p === asked) ?? 30;
  const s = await getStats(days);
  const max = Math.max(1, ...s.series.map((d) => d.n));

  const kpis = [
    ["Chiffre d’affaires livré", price(s.revenueDelivered)],
    ["En cours (non encore livré)", price(s.revenueInProgress)],
    ["Commandes", String(s.orders)],
    ["Panier moyen", price(s.basket)],
    ["Annulées ou retournées", `${s.lostRate} %`],
  ];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h1 className="text-5xl font-thin">Statistiques</h1>
        <nav aria-label="Période" className="flex gap-2">
          {PERIODS.map((p) => (
            <Link
              key={p}
              href={`/admin/statistiques?jours=${p}`}
              aria-current={p === days ? "page" : undefined}
              className={`rounded-full px-5 py-2.5 font-sans text-[0.7rem] tracking-[0.24em] uppercase ${p === days ? "bg-violet text-creme" : "hover:bg-violet/10"}`}
            >
              {p} jours
            </Link>
          ))}
        </nav>
      </div>

      <dl className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map(([label, value]) => (
          <div key={label} className="border-t-2 border-orange bg-violet/5 p-6">
            <dt className="eyebrow text-violet/70">{label}</dt>
            <dd className="mt-3 font-sans text-2xl font-light">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-14" aria-labelledby="par-jour">
        <h2 id="par-jour" className="eyebrow text-violet/70">
          Commandes par jour
        </h2>
        <div
          className="mt-6 flex h-48 items-end gap-px"
          role="img"
          aria-label={`Commandes par jour sur ${days} jours`}
        >
          {s.series.map((d) => (
            <div
              key={d.day}
              className="group relative flex h-full flex-1 items-end"
              title={`${d.day} : ${d.n} commande(s), ${price(d.total)}`}
            >
              <div
                className="w-full bg-violet transition-colors group-hover:bg-orange"
                style={{
                  height: `${d.n ? Math.max(4, (d.n / max) * 100) : 1}%`,
                  opacity: d.n ? 1 : 0.2,
                }}
              />
            </div>
          ))}
        </div>
        <p className="mt-2 flex justify-between text-xs text-violet/70">
          <span>{s.series[0]!.day}</span>
          <span>{s.series.at(-1)!.day}</span>
        </p>
      </section>

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <section aria-labelledby="top-produits">
          <h2 id="top-produits" className="eyebrow text-violet/70">
            Produits les plus vendus
          </h2>
          {s.topProducts.length === 0 ? (
            <p className="mt-4 text-sm text-violet/70">
              Pas encore de vente sur cette période.
            </p>
          ) : (
            <ol className="mt-4 divide-y divide-violet/10 text-sm">
              {s.topProducts.map((p) => (
                <li key={p.nom} className="flex justify-between gap-4 py-3">
                  <span>{p.nom}</span>
                  <span className="shrink-0 text-violet/70">
                    {p.qty} vendu(s) · {price(p.ca)}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>
        <section aria-labelledby="top-wilayas">
          <h2 id="top-wilayas" className="eyebrow text-violet/70">
            Wilayas qui commandent le plus
          </h2>
          {s.topWilayas.length === 0 ? (
            <p className="mt-4 text-sm text-violet/70">
              Pas encore de commande sur cette période.
            </p>
          ) : (
            <ol className="mt-4 divide-y divide-violet/10 text-sm">
              {s.topWilayas.map((w) => (
                <li key={w.wilaya} className="flex justify-between gap-4 py-3">
                  <span>{wilayas[w.wilaya - 1]}</span>
                  <span className="text-violet/70">{w.n} commande(s)</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>
    </>
  );
}
