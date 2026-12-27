import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { Split } from "@/components/Text";
import { PRICES_ARE_PLACEHOLDERS } from "@/data/config";
import Price from "@/components/Price";
import { dateTime } from "@/lib/format";
import { allGammes, allProducts, byGamme, bySlug, img, toLine, type Product } from "@/lib/products";

type Params = { slug: string };

export const dynamicParams = true;
export const generateStaticParams = async () => (await allProducts()).map((p) => ({ slug: p.slug }));

const get = async (params: Promise<Params>) => (await bySlug((await params).slug)) ?? notFound();

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = await get(params);
  return { title: p.nom, description: p.description, openGraph: { images: [img(p, "card")] } };
}

const SECTIONS: { title: string; render: (p: Product) => React.ReactNode }[] = [
  {
    title: "INGRÉDIENTS ACTIFS",
    render: (p) => (
      <dl className="grid gap-5">
        {p.actifs.map((a) => (
          <div key={a.nom}>
            <dt className="font-sans tracking-[0.08em]">{a.nom}</dt>
            <dd className="mt-1 text-violet/75">{a.texte}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    title: "BIENFAITS",
    render: (p) => (
      <ul className="grid gap-2.5">
        {p.bienfaits.map((b) => (
          <li key={b} className="flex gap-3"><span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-orange" />{b}</li>
        ))}
      </ul>
    ),
  },
  { title: "UTILISATIONS CONSEILLÉES", render: (p) => <p>{p.utilisations}</p> },
  { title: "APPLICATION", render: (p) => <p>{p.application}</p> },
  { title: "INGRÉDIENTS", render: (p) => <p className="font-sans text-sm leading-7 tracking-[0.06em]">{p.ingredients}</p> },
  {
    title: "SPÉCIFICATIONS & CARACTÉRISTIQUES PRODUIT",
    render: (p) => (
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
        {Object.entries(p.specs).map(([k, v]) => (
          <div key={k} className="border-b border-violet/10 pb-2">
            <dt className="text-violet/70">{k}</dt>
            <dd className="font-sans">{v}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  { title: "CONDITIONS DE CONSERVATION", render: (p) => <p>{p.conservation}</p> },
];

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const p = await get(params);
  const gamme = (await allGammes()).find((g) => g.slug === p.gamme);
  const related = (await byGamme(p.gamme)).filter((r) => r.slug !== p.slug).slice(0, 4);
  const hasCut = Boolean(p.images.cut && p.images.bg);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.nom,
    description: p.description,
    image: img(p, "card"),
    brand: { "@type": "Brand", name: "Cactuvia" },
    // Prices/stock are placeholders: never publish them to search engines until they are final.
    ...(PRICES_ARE_PLACEHOLDERS
      ? {}
      : { offers: { "@type": "Offer", priceCurrency: "DZD", price: p.prix, availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock" } }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto grid max-w-375 gap-12 px-5 pt-28 pb-24 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-10">
        {/* Visual: ingredient photo in duotone + the soin floating in 3D */}
        <div className="md:sticky md:top-24 md:self-start">
          <div
            data-tilt="6"
            className={`${hasCut ? "duo" : "bg-violet/5"} relative aspect-4/5 overflow-hidden`}
            style={
              {
                "--duo": "var(--color-violet)",
                "--duo-top": "var(--color-vert)",
              } as React.CSSProperties
            }
          >
            {hasCut ? (
              <>
                <Image
                  src={img(p, "bg")}
                  alt=""
                  fill
                  priority
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="lift absolute inset-0 grid place-items-center p-[14%]">
                  <Image
                    src={img(p, "cut")}
                    alt={p.nom}
                    width={p.images.cut!.w}
                    height={p.images.cut!.h}
                    priority
                    sizes="(min-width:768px) 30vw, 70vw"
                    className="float h-auto max-h-full w-auto drop-shadow-[0_40px_30px_rgb(92_23_73/0.6)]"
                    style={{ maxWidth: p.images.cut!.w * 1.6 }}
                  />
                </div>
              </>
            ) : (
              <Image
                src={img(p, "card")}
                alt={p.nom}
                fill
                priority
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            )}
            <div className="glare pointer-events-none absolute inset-0" />
          </div>
        </div>

        <div>
          <nav aria-label="Fil d’Ariane" className="eyebrow text-violet/70">
            <Link className="link-u" href="/boutique">
              Boutique
            </Link>{" "}
            /{" "}
            <Link className="link-u" href={`/boutique/${p.gamme}`}>
              {gamme?.title}
            </Link>
          </nav>
          <Split
            as="h1"
            text={p.nom}
            className="mt-5 block font-sans text-[clamp(2.2rem,4.6vw,4rem)] font-thin"
          />
          <div data-reveal className="mt-5 flex items-baseline gap-5">
            <Price p={p} className="font-sans text-3xl font-light" />{" "}
            <span className="text-violet/70">{p.specs.Contenance}</span>
          </div>

          {p.promoFin && (
            <p className="mt-3 text-sm">
              <span className="border-b-2 border-orange pb-0.5">
                Promotion jusqu’au {dateTime(new Date(p.promoFin))}
              </span>
            </p>
          )}

          <ul data-reveal className="mt-7 flex flex-wrap gap-2 text-xs">
            {[
              p.badges.origine && `${p.badges.origine} d’origine naturelle`,
              p.badges.perturbateurs,
              p.badges.enceinte,
              p.badges.peau,
            ]
              .filter(Boolean)
              .map((b) => (
                <li
                  key={b}
                  className="rounded-full border border-violet/20 px-3.5 py-1.5"
                >
                  {b}
                </li>
              ))}
          </ul>

          <p
            data-reveal
            className="mt-8 max-w-xl text-[1.02rem] leading-8 text-violet/85"
          >
            {p.description}
          </p>

          <div data-reveal className="mt-9 max-w-xl">
            <AddToCart line={toLine(p)} withQty />
            <p className="mt-3 text-xs text-violet/70">
              Paiement à la livraison ·{" "}
              {p.stock > 0 ? "En stock" : "Bientôt de retour"}
            </p>
          </div>

          <div className="mt-12 max-w-xl border-t border-violet/15">
            {SECTIONS.map((s, i) => (
              <details
                key={s.title}
                open={i === 0}
                className="acc group border-b border-violet/15"
              >
                <summary className="flex items-center justify-between py-5 font-sans text-[0.78rem] tracking-[0.22em]">
                  {s.title}
                  <span
                    aria-hidden
                    className="relative size-3 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform after:duration-500 group-open:after:scale-y-0"
                  />
                </summary>
                <div className="acc-body pb-7 text-[0.95rem] leading-7">
                  {s.render(p)}
                </div>
              </details>
            ))}
          </div>

          {/* Kept visible on purpose: safety information must be readable before purchase. */}
          <section
            aria-labelledby="precautions"
            className="mt-10 max-w-xl bg-orange/10 p-6"
          >
            <h2
              id="precautions"
              className="font-sans text-[0.78rem] tracking-[0.22em]"
            >
              PRÉCAUTIONS D’EMPLOI
            </h2>
            <ul className="mt-4 grid gap-2 text-sm leading-6">
              {p.precautions.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-375 border-t border-violet/10 px-5 py-24 md:px-10">
          <Split
            as="h2"
            text={gamme?.title ?? ""}
            className="font-sans text-[clamp(1.8rem,3.6vw,3rem)] font-thin"
          />
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-4">
            {related.map((r, i) => (
              <ProductCard key={r.slug} p={r} i={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
