"use client";
import { startTransition, useActionState } from "react";
import {
  saveBanner,
  type BannerState,
} from "@/app/(admin)/admin/(panel)/banniere/actions";

type Props = {
  texte: string;
  lien: string;
  actif: boolean;
  debut: string;
  fin: string;
};

const input =
  "mt-2 w-full border border-violet/20 bg-creme px-4 py-3 font-body text-base tracking-normal normal-case";
const label = "eyebrow block text-violet/70";

export default function BannerForm(v: Props) {
  const [state, run, pending] = useActionState<BannerState, FormData>(
    saveBanner,
    {},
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
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="actif"
          defaultChecked={v.actif}
          className="size-4 accent-violet"
        />{" "}
        Bannière activée
      </label>
      <label className={label}>
        Texte (100 caractères maximum)
        <input
          name="texte"
          maxLength={100}
          defaultValue={v.texte}
          placeholder="-20 % sur tous les soins visage jusqu’au 15 janvier"
          className={input}
        />
      </label>
      <label className={label}>
        Lien (facultatif)
        <input
          name="lien"
          defaultValue={v.lien}
          placeholder="/boutique ou /boutique/visage"
          className={input}
        />
        <span className="mt-1 block text-xs tracking-normal normal-case">
          Une page du site (commence par /) ou une adresse https://
        </span>
      </label>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className={label}>
          Début (facultatif)
          <input
            type="datetime-local"
            name="debut"
            defaultValue={v.debut}
            className={input}
          />
        </label>
        <label className={label}>
          Fin (facultatif)
          <input
            type="datetime-local"
            name="fin"
            defaultValue={v.fin}
            className={input}
          />
        </label>
      </div>
      <p className="text-xs text-violet/70">
        Heures d’Alger. Sans dates, la bannière reste affichée tant qu’elle est
        activée.
      </p>
      <div className="flex items-center gap-6">
        <button
          type="submit"
          disabled={pending}
          className="btn bg-violet text-creme"
        >
          {pending ? "Enregistrement…" : "Enregistrer"}
        </button>
        {state.error && (
          <p role="alert" className="text-sm">
            {state.error}
          </p>
        )}
        {state.saved && !pending && (
          <p role="status" className="text-sm">
            Enregistré. Visible sur le site dans quelques minutes au plus.
          </p>
        )}
      </div>
    </form>
  );
}
