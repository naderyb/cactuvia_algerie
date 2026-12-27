"use client";
import { useState } from "react";

export default function DeleteButton({
  action,
  label = "Supprimer ce produit",
}: {
  action: () => Promise<void>;
  label?: string;
}) {
  const [sure, setSure] = useState(false);
  if (!sure)
    return (
      <button
        type="button"
        onClick={() => setSure(true)}
        className="eyebrow link-u pb-1"
      >
        {label}
      </button>
    );
  return (
    <form action={action} className="flex items-center gap-6">
      <button type="submit" className="btn border border-orange">
        Confirmer la suppression
      </button>
      <button
        type="button"
        onClick={() => setSure(false)}
        className="eyebrow link-u pb-1"
      >
        Annuler
      </button>
    </form>
  );
}
