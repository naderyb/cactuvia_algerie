"use client";
import Image from "next/image";
import { startTransition, useActionState } from "react";
import type { FormState } from "@/app/(admin)/admin/(panel)/produits/actions";
import type { products } from "@/db/schema";
import { toAlgiersInput } from "@/lib/promo";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  gammes: { id: number; titre: string }[];
  product?: typeof products.$inferSelect;
};

const input =
  "mt-2 w-full border border-violet/20 bg-creme px-4 py-3 font-body text-base tracking-normal normal-case";
const label = "eyebrow block text-violet/70";
const pairs = (list: [string, string][]) =>
  list.map(([k, v]) => `${k} : ${v}`).join("\n");

export default function ProductForm({ action, gammes, product: p }: Props) {
  const [state, run, pending] = useActionState(action, {});

  const field = (
    name: string,
    title: string,
    value?: string | number,
    type = "text",
  ) => (
    <label className={label}>
      {title}
      <input name={name} type={type} defaultValue={value} className={input} />
    </label>
  );
  const area = (
    name: string,
    title: string,
    value = "",
    rows = 4,
    help?: string,
  ) => (
    <label className={label}>
      {title}
      <textarea
        name={name}
        rows={rows}
        defaultValue={value}
        className={input}
      />
      {help && (
        <span className="mt-1 block text-xs tracking-normal normal-case">
          {help}
        </span>
      )}
    </label>
  );

  return (
    <form
      // onSubmit (et non action=) : la saisie n’est pas effacée en cas d’erreur.
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => run(data));
      }}
      className="mt-10 grid max-w-3xl gap-7"
    >
      {field("nom", "Nom", p?.nom)}
      <label className={label}>
        Gamme
        <select name="gammeId" defaultValue={p?.gammeId} className={input}>
          {gammes.map((g) => (
            <option key={g.id} value={g.id}>
              {g.titre}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-7 sm:grid-cols-2">
        {field("prix", "Prix TTC (DA)", p?.prix, "number")}
        {field("stock", "Stock", p?.stock ?? 0, "number")}
      </div>
      <fieldset className="grid gap-5 border border-violet/15 p-5 sm:grid-cols-3">
        <legend className="eyebrow px-2 text-violet/70">
          Promotion (facultatif)
        </legend>
        {field("promoPrix", "Prix promo (DA)", p?.promoPrix ?? "", "number")}
        {field(
          "promoDebut",
          "Début",
          toAlgiersInput(p?.promoDebut ?? null),
          "datetime-local",
        )}
        {field(
          "promoFin",
          "Fin (obligatoire)",
          toAlgiersInput(p?.promoFin ?? null),
          "datetime-local",
        )}
      </fieldset>
      <div className="flex flex-wrap gap-8">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="publie"
            defaultChecked={p?.publie}
            className="size-4 accent-violet"
          />{" "}
          Publié
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="enSelection"
            defaultChecked={p?.enSelection}
            className="size-4 accent-violet"
          />{" "}
          Sur l’accueil
        </label>
      </div>

      {area("description", "Description", p?.description)}
      {area(
        "actifs",
        "Ingrédients actifs",
        pairs(p?.actifs.map((a) => [a.nom, a.texte]) ?? []),
        5,
        "Une ligne par actif : Nom : texte",
      )}
      {area(
        "bienfaits",
        "Bienfaits",
        p?.bienfaits.join("\n"),
        5,
        "Une ligne par bienfait.",
      )}
      {area("utilisations", "Utilisations conseillées", p?.utilisations, 3)}
      {area("application", "Application", p?.application, 3)}
      {area("ingredients", "Ingrédients", p?.ingredients, 3)}
      {area(
        "precautions",
        "Précautions d’emploi",
        p?.precautions.join("\n"),
        4,
        "Une ligne par précaution.",
      )}
      {area("conservation", "Conservation", p?.conservation, 2)}
      {area(
        "specs",
        "Caractéristiques",
        pairs(Object.entries(p?.specs ?? { Contenance: "" })),
        6,
        "Une ligne par caractéristique : Libellé : valeur",
      )}
      <div className="grid gap-7 sm:grid-cols-2">
        {field("peau", "Type de peau", p?.badges.peau)}
        {field("origine", "Origine naturelle (ex. 98 %)", p?.badges.origine)}
        {field("enceinte", "Femmes enceintes", p?.badges.enceinte)}
        {field(
          "perturbateurs",
          "Perturbateurs endocriniens",
          p?.badges.perturbateurs,
        )}
      </div>

      <fieldset className="grid gap-5 border-t border-violet/15 pt-7 sm:grid-cols-3">
        {(
          [
            ["card", "Image de la carte"],
            ["bg", "Image de fond"],
            ["cut", "Image détourée"],
          ] as const
        ).map(([kind, title]) => (
          <label key={kind} className={label}>
            {title}
            {p?.images[kind] && (
              <Image
                src={p.images[kind].src}
                alt=""
                width={120}
                height={150}
                className="mt-2 h-32 w-auto bg-violet/5 object-contain"
              />
            )}
            <input
              type="file"
              name={kind}
              accept="image/jpeg,image/png,image/webp"
              className="mt-3 w-full text-xs tracking-normal normal-case"
            />
          </label>
        ))}
      </fieldset>

      {state.error && (
        <p
          role="alert"
          className="border-l-4 border-orange bg-orange/10 p-4 text-sm"
        >
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn justify-self-start bg-violet text-creme"
      >
        {pending ? "Enregistrement…" : "Enregistrer"}
      </button>
    </form>
  );
}
