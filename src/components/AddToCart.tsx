"use client";
import { useState } from "react";
import { cart, type Line } from "@/lib/cart";

type Props = { line: Line; withQty?: boolean; className?: string; tone?: "violet" | "creme" };

export default function AddToCart({ line, withQty = false, className = "", tone = "violet" }: Props) {
  const [qty, setQty] = useState(1);
  const out = line.stock <= 0;
  const ring = tone === "violet" ? "border-violet text-violet hover:text-creme" : "border-creme text-creme hover:text-violet";

  return (
    <div className={`flex items-stretch gap-3 ${className}`}>
      {withQty && !out && (
        <div className={`flex items-center border ${tone === "violet" ? "border-violet/30" : "border-creme/40"}`}>
          <button type="button" className="h-full px-4 text-lg" aria-label="Diminuer la quantité" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <output className="w-6 text-center font-sans" aria-live="polite">{qty}</output>
          <button type="button" className="h-full px-4 text-lg" aria-label="Augmenter la quantité" onClick={() => setQty((q) => Math.min(line.stock, q + 1))}>
            +
          </button>
        </div>
      )}
      <button
        type="button"
        disabled={out}
        onClick={() => cart.add(line, qty)}
        className={`btn flex-1 border ${ring}`}
        style={{ "--fill": tone === "violet" ? "var(--color-violet)" : "var(--color-creme)" } as React.CSSProperties}
      >
        {out ? "Épuisé" : "Ajouter au panier"}
      </button>
    </div>
  );
}
