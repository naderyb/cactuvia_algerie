import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { Frieze, Split } from "@/components/Text";
import { gammes, type GammeId } from "@/data/brand";
import { allProducts, byGamme } from "@/lib/products";

type Params = { gamme?: string[] };
const IDS = Object.keys(gammes) as GammeId[];

// /boutique + /boutique/visage … all pre-rendered at build time, filters are plain links (no JS).
export const dynamicParams = false;
export const generateStaticParams = () => [{ gamme: [] }, ...IDS.map((g) => ({ gamme: [g] }))];

const pick = (p: Params) => {
  const g = p.gamme?.[0];
  if (p.gamme && (p.gamme.length > 1 || !IDS.includes(g as GammeId))) notFound();
  return g as GammeId | undefined;
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const g = pick(await params);
  return { title: g ? gammes[g].title : "Boutique", description: g ? gammes[g].body[0] : undefined };
}

export default async function Boutique({ params }: { params: Promise<Params> }) {
  const g = pick(await params);
  const list = g ? byGamme(g) : allProducts();

  return (
    <div className="mx-auto max-w-[1500px] px-5 pt-36 pb-28 md:px-10">
      <header className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-end">
        <div>
          <p className="eyebrow text-violet/55">{g ? "Boutique" : "Catalogue de produits"}</p>
          <Split key={g ?? "all"} as="h1" text={g ? gammes[g].title : "NOS PRODUITS"} className="mt-4 block font-sans text-[clamp(2.4rem,6vw,5.4rem)] font-thin" />
        </div>
        {g && <p data-reveal className="max-w-xl text-[0.95rem] leading-7 text-violet/75">{gammes[g].body[0]}</p>}
      </header>

      <nav aria-label="Gammes" className="mt-12 flex flex-wrap gap-2 border-y border-violet/10 py-4">
        {[undefined, ...IDS].map((id) => {
          const on = id === g;
          return (
            <Link
              key={id ?? "all"}
              href={id ? `/boutique/${id}` : "/boutique"}
              aria-current={on ? "page" : undefined}
              className={`rounded-full px-5 py-2.5 font-sans text-[0.7rem] tracking-[0.24em] uppercase transition-colors duration-300 ${on ? "bg-violet text-creme" : "hover:bg-violet/8"}`}
            >
              {id ?? "Tout"} <span className="opacity-50">· {id ? byGamme(id).length : allProducts().length}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-16 md:grid-cols-3 xl:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} p={p} i={i} priority={i < 4} />
        ))}
      </div>

      {g && gammes[g].body[1] && (
        <section className="mx-auto mt-28 max-w-3xl text-center">
          <Frieze className="mx-auto max-w-xs text-violet/30 [--h:9px]" />
          <p data-reveal className="mt-10 font-sans text-xl leading-9 font-light">{gammes[g].body[1]}</p>
        </section>
      )}
    </div>
  );
}
