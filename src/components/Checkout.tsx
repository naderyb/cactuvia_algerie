"use client";
import Link from "next/link";
import { useState } from "react";
import { CHECKOUT_IS_MOCK } from "@/data/config";
import { deliveryFee, wilayas } from "@/data/wilayas";
import { cart, total, useCart } from "@/lib/cart";
import { price } from "@/lib/format";

/**
 * Three explicit steps (cf. loi 18-05 - article number to verify with the lawyer):
 *   1. the buyer sees the cart, prices TTC, delivery fees and the CGV
 *   2. the buyer fills and REVIEWS the recap
 *   3. the buyer confirms → order is recorded and a reference is shown
 * Loi 18-07 - only the data needed to deliver is collected (no e-mail, no birth date),
 * with a separate, unticked consent box and a link to the full notice.
 * MOCK: nothing leaves the browser yet. Replace `submit` with a Server Action once the DB exists.
 */
type Form = {
  nom: string;
  tel: string;
  wilaya: string;
  commune: string;
  adresse: string;
  mode: "domicile" | "bureau";
  note: string;
};
const EMPTY: Form = {
  nom: "",
  tel: "",
  wilaya: "",
  commune: "",
  adresse: "",
  mode: "domicile",
  note: "",
};
const PHONE = /^0[567]\d{8}$/;

const field =
  "w-full border-b border-violet/25 bg-transparent py-3 outline-none transition-colors placeholder:text-violet/70 focus:border-violet";
const label = "eyebrow text-violet/70";

const DEMO_NOTICE = "Commande de démonstration : aucune commande n’est enregistrée ni transmise.";

export default function Checkout() {
  const items = useCart();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [f, setF] = useState<Form>(EMPTY);
  const [cgv, setCgv] = useState(false);
  const [rgpd, setRgpd] = useState(false);
  const [ref, setRef] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});

  const wIndex = wilayas.indexOf(f.wilaya as (typeof wilayas)[number]);
  const fee = wIndex >= 0 ? deliveryFee(wIndex, f.mode) : 0;
  const sub = total(items);
  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setF((x) => ({ ...x, [k]: v }));

  const validate = () => {
    const e: typeof errors = {};
    if (f.nom.trim().length < 3) e.nom = "Indiquez votre nom et prénom.";
    if (!PHONE.test(f.tel.replace(/\s/g, "")))
      e.tel = "Numéro mobile algérien attendu (ex. 0550 00 00 00).";
    if (wIndex < 0) e.wilaya = "Choisissez votre wilaya.";
    if (!f.commune.trim()) e.commune = "Indiquez votre commune.";
    if (f.mode === "domicile" && f.adresse.trim().length < 6)
      e.adresse = "Indiquez votre adresse de livraison.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    // TODO(server): POST to a Server Action → insert order + order_items + consent log, decrement stock.
    setRef(`CV-${Date.now().toString(36).toUpperCase().slice(-6)}`);
    cart.clear();
    setStep(3);
  };

  if (step === 3 && ref)
    return (
      <div data-reveal className="mx-auto mt-16 max-w-xl text-center">
        <p className="eyebrow text-violet">{CHECKOUT_IS_MOCK ? "Démonstration" : "Commande enregistrée"}</p>
        <p className="mt-4 font-sans text-4xl font-thin">Merci.</p>
        {CHECKOUT_IS_MOCK ? (
          <p className="mt-6 leading-7 text-violet/75">{DEMO_NOTICE} Aucune donnée saisie n’a quitté votre navigateur.</p>
        ) : (
          <p className="mt-6 leading-7 text-violet/75">
            Votre référence :{" "}
            <strong className="font-sans tracking-[0.15em]">{ref}</strong>.
          </p>
        )}
        <Link
          href="/boutique"
          className="btn mt-10 border border-violet hover:text-creme"
          style={{ "--fill": "var(--color-violet)" } as React.CSSProperties}
        >
          Continuer mes achats
        </Link>
      </div>
    );

  if (items.length === 0)
    return (
      <div className="mt-16">
        <p className="text-violet/70">Votre panier est vide.</p>
        <Link href="/boutique" className="btn mt-8 bg-violet text-creme">
          Découvrir la boutique
        </Link>
      </div>
    );

  return (
    <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr]">
      <div>
        {CHECKOUT_IS_MOCK && (
          <p role="note" className="mb-8 border border-violet/30 bg-violet/5 px-4 py-3 text-sm leading-6">
            {DEMO_NOTICE}
          </p>
        )}
        <ol
          className="mb-10 flex gap-6 font-sans text-[0.7rem] tracking-[0.24em] uppercase"
          aria-label="Étapes"
        >
          {["Livraison", "Vérification", "Confirmation"].map((s, i) => (
            <li
              key={s}
              aria-current={step === i + 1 ? "step" : undefined}
              className={step >= i + 1 ? "text-violet" : "text-violet/70"}
            >
              <span className="mr-2 tabular-nums">0{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>

        {step === 1 ? (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (validate()) setStep(2);
            }}
            className="grid gap-8"
          >
            <Field id="nom" label="Nom et prénom" error={errors.nom}>
              <input
                id="nom"
                autoComplete="name"
                className={field}
                value={f.nom}
                onChange={(e) => set("nom", e.target.value)}
              />
            </Field>
            <Field id="tel" label="Téléphone" error={errors.tel}>
              <input
                id="tel"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="05 / 06 / 07 …"
                className={field}
                value={f.tel}
                onChange={(e) => set("tel", e.target.value)}
              />
            </Field>
            <div className="grid gap-8 sm:grid-cols-2">
              <Field id="wilaya" label="Wilaya" error={errors.wilaya}>
                <select
                  id="wilaya"
                  className={field}
                  value={f.wilaya}
                  onChange={(e) => set("wilaya", e.target.value)}
                >
                  <option value="">-</option>
                  {wilayas.map((w, i) => (
                    <option key={w} value={w}>
                      {String(i + 1).padStart(2, "0")} · {w}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="commune" label="Commune" error={errors.commune}>
                <input
                  id="commune"
                  autoComplete="address-level2"
                  className={field}
                  value={f.commune}
                  onChange={(e) => set("commune", e.target.value)}
                />
              </Field>
            </div>
            <fieldset>
              <legend className={label}>Mode de livraison</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {(["domicile", "bureau"] as const).map((m) => (
                  <label
                    key={m}
                    className={`flex cursor-pointer items-center justify-between border px-4 py-4 transition-colors ${f.mode === m ? "border-violet bg-violet/5" : "border-violet/20"}`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="mode"
                        value={m}
                        checked={f.mode === m}
                        onChange={() => set("mode", m)}
                        className="accent-violet"
                      />
                      {m === "domicile" ? "À domicile" : "Au bureau du livreur"}
                    </span>
                    <span className="text-sm text-violet/70">
                      {wIndex >= 0 ? price(deliveryFee(wIndex, m)) : "-"}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {f.mode === "domicile" && (
              <Field id="adresse" label="Adresse" error={errors.adresse}>
                <input
                  id="adresse"
                  autoComplete="street-address"
                  className={field}
                  value={f.adresse}
                  onChange={(e) => set("adresse", e.target.value)}
                />
              </Field>
            )}
            <Field id="note" label="Note pour le livreur (facultatif)">
              <textarea
                id="note"
                rows={2}
                maxLength={300}
                className={field}
                value={f.note}
                onChange={(e) => set("note", e.target.value)}
              />
            </Field>
            <button
              type="submit"
              className="btn bg-violet text-creme"
              style={{ "--fill": "var(--color-orange)" } as React.CSSProperties}
            >
              Vérifier ma commande
            </button>
          </form>
        ) : (
          <div className="grid gap-8">
            <dl className="grid gap-4 border border-violet/15 p-6 text-sm">
              {[
                ["Nom", f.nom],
                ["Téléphone", f.tel],
                [
                  "Livraison",
                  `${f.mode === "domicile" ? "À domicile" : "Au bureau du livreur"} - ${f.commune}, ${f.wilaya}`,
                ],
                ...(f.mode === "domicile" ? [["Adresse", f.adresse]] : []),
                ...(f.note ? [["Note", f.note]] : []),
                ["Paiement", "À la livraison, en espèces"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr] gap-4">
                  <dt className="text-violet/70">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="eyebrow link-u justify-self-start pb-1"
            >
              Modifier
            </button>

            <label className="flex items-start gap-3 text-sm leading-6">
              <input
                type="checkbox"
                checked={cgv}
                onChange={(e) => setCgv(e.target.checked)}
                className="mt-1 accent-violet"
              />
              <span>
                J’ai lu et j’accepte les{" "}
                <Link href="/cgv" target="_blank" className="underline">
                  conditions générales de vente
                </Link>
                .
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm leading-6">
              <input
                type="checkbox"
                checked={rgpd}
                onChange={(e) => setRgpd(e.target.checked)}
                className="mt-1 accent-violet"
              />
              <span>
                J’accepte que Cactuvia traite mes nom, téléphone et adresse
                uniquement pour préparer, livrer et suivre ma commande,
                conformément à la loi n° 18-07.{" "}
                <Link
                  href="/confidentialite"
                  target="_blank"
                  className="underline"
                >
                  En savoir plus et exercer mes droits
                </Link>
                .
              </span>
            </label>
            <button
              type="button"
              disabled={!cgv || !rgpd}
              onClick={submit}
              className="btn bg-violet text-creme"
              style={{ "--fill": "var(--color-orange)" } as React.CSSProperties}
            >
              {CHECKOUT_IS_MOCK ? "Terminer la démonstration" : "Confirmer la commande"} · {price(sub + fee)}
            </button>
          </div>
        )}
      </div>

      <aside className="h-fit bg-violet/[0.04] p-7 lg:sticky lg:top-28">
        <p className="eyebrow">Récapitulatif</p>
        <ul className="mt-6 grid gap-4 text-sm">
          {items.map((i) => (
            <li key={i.slug} className="flex justify-between gap-4">
              <span>
                {i.nom} <span className="text-violet/70">× {i.qty}</span>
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
            <dd>{price(sub)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Livraison</dt>
            <dd>{wIndex >= 0 ? price(fee) : "Selon wilaya"}</dd>
          </div>
          <div className="mt-2 flex justify-between font-sans text-lg">
            <dt>Total TTC</dt>
            <dd>{price(sub + fee)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}

function Field({
  id,
  label: l,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {l}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-2 flex items-center gap-2 text-sm text-violet before:size-1.5 before:shrink-0 before:rotate-45 before:bg-orange">
          {error}
        </p>
      )}
    </div>
  );
}
