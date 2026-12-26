"use client";
import { startTransition, useActionState } from "react";
import {
  updateOffer,
  type OfferState,
} from "@/app/(admin)/admin/(panel)/produits/actions";

const input = "w-24 border bg-creme px-2 py-1";

export default function OfferForm({
  id,
  nom,
  prix,
  stock,
}: {
  id: number;
  nom: string;
  prix: number;
  stock: number;
}) {
  const [state, run, pending] = useActionState<OfferState, FormData>(
    updateOffer.bind(null, id),
    {},
  );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => run(data));
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <input
        name="prix"
        type="number"
        min={1}
        defaultValue={prix}
        required
        aria-label={`Prix de ${nom} (DA)`}
        className={`${input} border-violet/20`}
      />
      <input
        name="stock"
        type="number"
        min={0}
        defaultValue={stock}
        aria-label={`Stock de ${nom}`}
        className={`${input} w-20 ${stock <= 3 ? "border-orange" : "border-violet/20"}`}
      />
      <button type="submit" disabled={pending} className="link-u">
        {pending ? "…" : "OK"}
      </button>
      {state.saved && !pending && (
        <span role="status" className="text-xs text-violet/70">
          Enregistré
        </span>
      )}
      {state.error && (
        <span role="alert" className="text-xs">
          {state.error}
        </span>
      )}
    </form>
  );
}
