"use client";
import { startTransition, useActionState, useState } from "react";
import type { PromoState } from "@/app/(admin)/admin/(panel)/promotions/actions";
import type { promotions } from "@/db/schema";
import { toAlgiersInput } from "@/lib/promo";

type Props = {
  action: (state: PromoState, form: FormData) => Promise<PromoState>;
  gammes: { id: number; titre: string }[];
  products: { id: number; nom: string; gammeId: number }[];
  promo?: typeof promotions.$inferSelect;
  produitIds?: number[];
};

type Scope = "boutique" | "gamme" | "produits";

const input =
  "mt-2 w-full border border-violet/20 bg-creme px-4 py-3 font-body text-base tracking-normal normal-case";
const label = "eyebrow block text-violet/70";

export default function PromotionForm({
  action,
  gammes,
  products,
  promo: p,
  produitIds = [],
}: Props) {
  const [state, run, pending] = useActionState(action, {});
  const [scope, setScope] = useState<Scope>(
    produitIds.length ? "produits" : p?.gammeId ? "gamme" : "boutique",
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => run(data));
      }}
      className="mt-10 grid max-w-2xl gap-7"
    >
      <label className={label}>
        Nom (pour vous, non affiché)
        <input
          name="nom"
          maxLength={80}
          defaultValue={p?.nom}
          placeholder="Soldes d’hiver"
          className={input}
        />
      </label>

      <div className="grid gap-7 sm:grid-cols-2">
        <label className={label}>
          S’applique à
          <select
            name="scope"
            value={scope}
            onChange={(e) => setScope(e.target.value as Scope)}
            className={input}
          >
            <option value="boutique">Toute la boutique</option>
            <option value="gamme">Une gamme</option>
            <option value="produits">Des produits choisis</option>
          </select>
        </label>
        <label className={label}>
          Remise (%)
          <input
            name="pourcentage"
            type="number"
            min={1}
            max={90}
            defaultValue={p?.pourcentage}
            placeholder="50"
            className={input}
          />
        </label>
      </div>

      {scope === "gamme" && (
        <label className={label}>
          Gamme
          <select
            name="gammeId"
            defaultValue={p?.gammeId ?? gammes[0]?.id}
            className={input}
          >
            {gammes.map((g) => (
              <option key={g.id} value={g.id}>
                {g.titre}
              </option>
            ))}
          </select>
        </label>
      )}

      {scope === "produits" && (
        <fieldset className="grid gap-5 border border-violet/15 p-5">
          <legend className="eyebrow px-2 text-violet/70">
            Produits en promotion
          </legend>
          {gammes.map((g) => {
            const list = products.filter((x) => x.gammeId === g.id);
            return list.length === 0 ? null : (
              <div key={g.id}>
                <p className="eyebrow text-violet/70">{g.titre}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {list.map((x) => (
                    <label
                      key={x.id}
                      className="flex items-start gap-3 text-sm"
                    >
                      <input
                        type="checkbox"
                        name="produits"
                        value={x.id}
                        defaultChecked={produitIds.includes(x.id)}
                        className="mt-1 size-4 accent-violet"
                      />
                      {x.nom}
                    </label>
                  ))}
                </div>
              </div>
            );
          })}
        </fieldset>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <label className={label}>
          Début (facultatif)
          <input
            type="datetime-local"
            name="debut"
            defaultValue={toAlgiersInput(p?.debut ?? null)}
            className={input}
          />
        </label>
        <label className={label}>
          Fin (obligatoire)
          <input
            type="datetime-local"
            name="fin"
            defaultValue={toAlgiersInput(p?.fin ?? null)}
            className={input}
          />
        </label>
      </div>
      <p className="text-xs text-violet/70">
        Heures d’Alger. À la fin, les prix reviennent automatiquement à la
        normale.
      </p>
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="actif"
          defaultChecked={p?.actif ?? true}
          className="size-4 accent-violet"
        />{" "}
        Promotion activée
      </label>
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          name="banniere"
          defaultChecked={p?.banniere ?? true}
          className="mt-1 size-4 accent-violet"
        />
        <span>
          Annoncer avec une bannière automatique{" "}
          <span className="block text-xs text-violet/70">
            Texte et dates générés : « -50 % sur GAMME CHEVEUX jusqu’au 15
            janvier ». Une bannière écrite à la main reste prioritaire.
          </span>
        </span>
      </label>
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
