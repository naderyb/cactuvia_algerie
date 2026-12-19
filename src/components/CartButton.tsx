"use client";
import { useEffect, useState } from "react";
import { count, useCart } from "@/lib/cart";

export default function CartButton() {
  const n = count(useCart());
  const [bump, setBump] = useState(0);

  useEffect(() => {
    const on = () => setBump((b) => b + 1);
    addEventListener("cart:add", on);
    return () => removeEventListener("cart:add", on);
  }, []);

  return (
    <button
      type="button"
      onClick={() => dispatchEvent(new Event("cart:open"))}
      className="group flex items-center gap-3 font-sans text-[0.72rem] tracking-[0.28em] uppercase"
      aria-label={`Panier, ${n} article${n > 1 ? "s" : ""}`}
    >
      <span className="hidden sm:inline link-u pb-1">Panier</span>
      <span key={bump} className={`grid size-8 place-items-center rounded-full border border-current text-[0.7rem] tracking-normal ${bump ? "pop" : ""}`}>
        {n}
      </span>
    </button>
  );
}
