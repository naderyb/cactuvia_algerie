"use client";
import Link from "next/link";
import { contact } from "@/data/brand";
import { dateTime, price } from "@/lib/format";
import type { Receipt } from "@/lib/receipt";
import { Brand } from "./Text";

/** Bon de commande : affiché après la confirmation, imprimable ou enregistrable en PDF. */
export default function OrderReceipt({ receipt: r }: { receipt: Receipt }) {
  const rows: [string, string][] = [
    ["Client", r.nom],
    ["Téléphone", r.tel],
    [
      "Livraison",
      `${r.mode === "domicile" ? "À domicile" : "Au bureau du livreur"} - ${r.commune}, ${r.wilaya}`,
    ],
    ...(r.adresse ? [["Adresse", r.adresse] as [string, string]] : []),
    ...(r.note ? [["Note", r.note] as [string, string]] : []),
    ["Paiement", "À la livraison, en espèces"],
  ];

  return (
    <div className="mx-auto mt-12 max-w-2xl">
      <p className="no-print eyebrow text-center text-violet">
        Commande enregistrée
      </p>
      <p className="no-print mt-3 text-center font-sans text-4xl font-thin">
        Merci.
      </p>
      <p className="no-print mt-4 text-center text-sm leading-6 text-violet/75">
        Conservez ce bon de commande et votre référence : ils vous seront utiles
        pour toute question sur votre livraison.
      </p>

      <article
        aria-label="Bon de commande"
        className="mt-10 border border-violet/20 bg-creme p-6 sm:p-10"
      >
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-violet/15 pb-6">
          <Brand
            kind="logo"
            className="h-12 text-violet"
            label="Cactuvia - Soins Naturels"
          />
          <div className="text-right">
            <p className="eyebrow text-violet/70">Bon de commande</p>
            <p className="mt-2 font-sans text-2xl tracking-[0.15em]">
              {r.reference}
            </p>
            <p className="mt-1 text-sm text-violet/70">
              {dateTime(new Date(r.createdAt))}
            </p>
          </div>
        </header>

        <dl className="mt-6 grid gap-3 text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7rem_1fr] gap-4">
              <dt className="text-violet/70">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        <table className="mt-8 w-full text-left text-sm">
          <thead>
            <tr className="eyebrow border-b-2 border-violet text-violet/70">
              <th className="py-2">Produit</th>
              <th className="text-right">Qté</th>
              <th className="text-right">Prix</th>
              <th className="text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {r.items.map((i, k) => (
              <tr
                key={k}
                className="border-b border-violet/10 align-top [&>td]:py-3"
              >
                <td>
                  {i.nom} <span className="text-violet/70">{i.contenance}</span>
                </td>
                <td className="text-right">{i.qty}</td>
                <td className="text-right">{price(i.prix)}</td>
                <td className="text-right font-sans">
                  {price(i.prix * i.qty)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <dl className="mt-6 ml-auto grid max-w-xs gap-2 text-sm">
          <div className="flex justify-between">
            <dt>Sous-total</dt>
            <dd>{price(r.sousTotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Livraison</dt>
            <dd>{price(r.frais)}</dd>
          </div>
          <div className="mt-1 flex justify-between border-t border-violet/15 pt-3 font-sans text-lg">
            <dt>À payer à la livraison</dt>
            <dd>{price(r.total)}</dd>
          </div>
        </dl>
        <p className="mt-2 text-right text-xs text-violet/70">
          Prix en dinars algériens, toutes taxes comprises.
        </p>

        <footer className="mt-10 border-t border-violet/15 pt-5 text-xs leading-6 text-violet/70">
          <p>{contact.address}</p>
          <p>
            {contact.email} · {contact.phones.join(" · ")}
          </p>
        </footer>
      </article>

      <div className="no-print mt-8 flex flex-wrap items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => window.print()}
          className="btn bg-violet text-creme"
        >
          Imprimer / Enregistrer en PDF
        </button>
        <Link href="/boutique" className="eyebrow link-u pb-1">
          Continuer mes achats
        </Link>
      </div>
    </div>
  );
}
