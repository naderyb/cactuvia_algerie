import Image from "next/image";
import Link from "next/link";
import { price } from "@/lib/format";
import { img, toLine, type Product } from "@/lib/products";
import AddToCart from "./AddToCart";
import Price, { promoPercent } from "./Price";

export default function ProductCard({ p, i = 0, priority = false }: { p: Product; i?: number; priority?: boolean }) {
  return (
    <article
      data-reveal
      style={{ "--delay": `${(i % 4) * 90}ms` } as React.CSSProperties}
      className="group flex flex-col"
    >
      <Link
        href={`/produits/${p.slug}`}
        className="relative block"
        aria-label={p.nom}
      >
        <div
          data-tilt="6"
          className="relative aspect-4/5 overflow-hidden bg-violet/5"
        >
          <Image
            src={img(p, "card")}
            alt={p.nom}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw"
            className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.06]"
          />
          <div className="glare pointer-events-none absolute inset-0" />
          {p.stock <= 0 && (
            <span className="absolute top-3 left-3 bg-creme px-3 py-1.5 font-sans text-[0.62rem] tracking-[0.24em] uppercase">
              Épuisé
            </span>
          )}
          {p.ancienPrix && (
            <span className="absolute top-3 right-3 flex items-center gap-2 bg-violet px-3 py-1.5 font-sans text-[0.62rem] tracking-[0.24em] text-creme uppercase">
              <span aria-hidden className="size-1.5 rotate-45 bg-orange" />-
              {promoPercent(p)} %
            </span>
          )}
        </div>
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="eyebrow text-violet/70">{p.gamme}</p>
        <h3 className="mt-1.5 font-sans text-[0.95rem] tracking-[0.12em]">
          <Link href={`/produits/${p.slug}`} className="link-u">
            {p.nom}
          </Link>
        </h3>
        <div className="mt-1 flex items-baseline justify-between text-sm">
          <span className="text-violet/70">{p.specs.Contenance}</span>
          <Price p={p} className="font-sans text-base" />{" "}
        </div>
        <AddToCart
          line={toLine(p)}
          className="mt-4 opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
        />
      </div>
    </article>
  );
}
