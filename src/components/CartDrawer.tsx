"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { cart, count, total, useCart } from "@/lib/cart";
import { price } from "@/lib/format";

/** Native <dialog>: focus trap, Esc, inert background and top-layer for free - no portal, no lib. */
export default function CartDrawer() {
  const ref = useRef<HTMLDialogElement>(null);
  const items = useCart();

  useEffect(() => {
    const open = () => ref.current?.showModal();
    addEventListener("cart:open", open);
    addEventListener("cart:add", open);
    return () => {
      removeEventListener("cart:open", open);
      removeEventListener("cart:add", open);
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label="Panier"
      onClick={(e) => e.target === ref.current && close()}
      className="drawer paper fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md p-0 text-violet"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-violet/15 px-7 py-6">
          <p className="eyebrow">Votre panier · {count(items)}</p>
          <button type="button" onClick={close} className="eyebrow link-u pb-1">
            Fermer
          </button>
        </div>

        {items.length === 0 ? (
          <div className="grid flex-1 place-items-center px-7 text-center">
            <div>
              <p className="font-sans text-2xl font-light">
                Votre panier est vide.
              </p>
              <Link
                href="/boutique"
                onClick={close}
                className="btn mt-8 border border-violet hover:text-creme"
                style={
                  { "--fill": "var(--color-violet)" } as React.CSSProperties
                }
              >
                Découvrir la boutique
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-violet/10 overflow-y-auto px-7">
              {items.map((i) => (
                <li key={i.slug} className="flex gap-4 py-5">
                  <Image
                    src={`/images/products/${i.slug}/card.webp`}
                    alt=""
                    width={72}
                    height={90}
                    sizes="72px"
                    className="h-22 w-18 shrink-0 bg-violet/5 object-cover"
                  />
                  <div className="flex flex-1 flex-col">
                    <Link
                      href={`/produits/${i.slug}`}
                      onClick={close}
                      className="font-sans text-sm tracking-[0.12em]"
                    >
                      {i.nom}
                    </Link>
                    <span className="text-xs text-violet/70">
                      {i.contenance}
                    </span>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center gap-3 border border-violet/20 px-2 text-sm">
                        <button
                          type="button"
                          aria-label={`Retirer un ${i.nom}`}
                          onClick={() => cart.set(i.slug, i.qty - 1)}
                          className="px-1.5 py-1"
                        >
                          −
                        </button>
                        <span aria-live="polite">{i.qty}</span>
                        <button
                          type="button"
                          aria-label={`Ajouter un ${i.nom}`}
                          onClick={() => cart.set(i.slug, i.qty + 1)}
                          className="px-1.5 py-1"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-sans">{price(i.prix * i.qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-violet/15 px-7 py-6">
              <div className="flex items-baseline justify-between font-sans">
                <span className="eyebrow">Sous-total TTC</span>
                <span className="text-xl">{price(total(items))}</span>
              </div>
              <p className="mt-1 text-xs text-violet/70">
                Frais de livraison affichés avant la confirmation.
              </p>
              <Link
                href="/commande"
                onClick={close}
                className="btn mt-5 w-full bg-violet text-creme"
                style={
                  { "--fill": "var(--color-orange)" } as React.CSSProperties
                }
              >
                Commander
              </Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
