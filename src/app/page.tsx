import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import Seal from "@/components/Seal";
import Showcase, { type Slide } from "@/components/Showcase";
import { Brand, Frieze, Script, Split } from "@/components/Text";
import {
  gammes,
  partenaires,
  philosophie,
  tagline,
  valeurs,
  type GammeId,
} from "@/data/brand";
import { site } from "@/data/media";
import { price } from "@/lib/format";
import {
  allProducts,
  byGamme,
  img,
  ritualProducts,
  toLine,
} from "@/lib/products";

const SCRIPT_LABEL = {
  sante: "Santé",
  respect: "Respect",
  science: "Science",
  qualite: "Qualité",
  proximite: "Proximité",
  "savoir-faire": "Savoir-faire",
} as const;
const GAMMES = Object.keys(gammes) as GammeId[];
const SELECTION = [
  "serum-visage-anti-age",
  "shampoing-solide",
  "baume-reparateur-mains-et-pieds",
  "savon-au-cactus",
  "masque-capillaire-reparateur",
  "hydrolat",
  "deodorant-solide",
  "savon-au-nila",
];

export default function Home() {
  const ritual = ritualProducts();
  const slides: Slide[] = ritual.map((p) => ({
    line: toLine(p),
    gamme: p.gamme,
    description: p.description,
    origine: p.badges.origine,
    cut: { src: img(p, "cut"), w: p.images.cut![0], h: p.images.cut![1] },
    bg: img(p, "bg"),
  }));
  const selection = SELECTION.map(
    (s) => allProducts().find((p) => p.slug === s)!,
  ).filter(Boolean);
  const featured = ritual.find((p) => p.slug === "serum-visage-anti-age")!;
  const words = philosophie.lead.split(" ");

  return (
    <>
      {/* ───────────── HERO - « la maison » : arches, calligraphie, sceau ───────────── */}
      <section data-scroll className="relative overflow-hidden">
        <div className="mx-auto grid min-h-svh max-w-[1500px] items-center gap-14 px-5 pt-28 pb-20 md:grid-cols-[1.05fr_1fr] md:gap-10 md:px-10 md:pt-24">
          <div className="relative z-10">
            <p
              data-reveal
              className="eyebrow flex items-center gap-4 text-violet/60"
            >
              <span aria-hidden className="h-px w-10 bg-orange" />
              Cactuvia | Soins Naturels
            </p>
            <h1 className="mt-8 font-sans text-[clamp(2.4rem,5vw,4.8rem)] leading-[1.04] font-thin tracking-[0.02em]">
              <Split text={tagline[0]} className="block" delay={100} />
              <Split text={tagline[1]} className="block" delay={350} />
            </h1>
            <Script
              word="heritage"
              label="Héritage"
              delay={900}
              className="mt-2 block text-orange [--sh:clamp(3.4rem,6vw,5.6rem)] md:-ml-1"
            />
            <p
              data-reveal
              style={{ "--delay": "650ms" } as React.CSSProperties}
              className="mt-8 max-w-[29rem] text-[1rem] leading-8 text-violet/75"
            >
              {philosophie.promise.before} figuier de barbarie{" "}
              {philosophie.promise.after}
            </p>
            <div
              data-reveal
              style={{ "--delay": "800ms" } as React.CSSProperties}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <Link
                href="/boutique"
                className="btn bg-violet text-creme"
                style={
                  { "--fill": "var(--color-orange)" } as React.CSSProperties
                }
              >
                Découvrir la boutique
              </Link>
              <a href="#rituel" className="eyebrow link-u pb-1">
                Le rituel
              </a>
            </div>
          </div>

          {/* Two arches - the doorways of the old Kabyle house - and the brand seal */}
          <div className="relative mx-auto w-full max-w-[34rem] md:mr-0">
            <div className="hero-arch relative ml-auto aspect-[3/4] w-[86%]">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-t-full border border-violet/20"
              />
              <div className="arch-clip absolute inset-0 overflow-hidden rounded-t-full bg-violet/10">
                <Image
                  src="/images/site/visage.webp"
                  alt="Mains tenant un plat kabyle avec les soins Cactuvia"
                  fill
                  priority
                  sizes="(min-width:768px) 32vw, 86vw"
                  className="kb object-cover"
                />
              </div>
            </div>
            <div
              className="hero-arch hero-arch--small absolute bottom-[-6%] left-0 aspect-[3/4] w-[40%]"
              style={{ translate: "0 calc(var(--sp, 0) * -90px)" }}
            >
              <div className="arch-clip absolute inset-0 overflow-hidden rounded-t-full border-[6px] border-creme bg-creme shadow-[0_30px_60px_-20px_rgb(92_23_73/0.45)]">
                <Image
                  src="/images/site/accessible.webp"
                  alt=""
                  fill
                  priority
                  sizes="(min-width:768px) 14vw, 40vw"
                  className="kb object-cover"
                />
              </div>
            </div>
            <Seal className="absolute top-[4%] -left-[2%] size-28 md:size-32" />
            {/* Featured soin: the first thing you can actually buy */}
            <Link
              href={`/produits/${featured.slug}`}
              className="feat group relative z-10 mt-24 flex w-full items-center gap-4 md:absolute md:right-0 md:-bottom-[9%] md:mt-0 md:w-[19rem] bg-creme/95 p-4 pr-5 shadow-[0_24px_50px_-24px_rgb(92_23_73/0.5)] backdrop-blur"
            >
              <span className="grid size-16 shrink-0 place-items-center rounded-t-full bg-vert/30">
                <Image
                  src={img(featured, "cut")}
                  alt=""
                  width={featured.images.cut![0]}
                  height={featured.images.cut![1]}
                  sizes="60px"
                  className="h-13 w-auto transition-transform duration-700 ease-(--ease-out) group-hover:-translate-y-1.5"
                />
              </span>
              <span className="flex-1">
                <span className="block font-sans text-sm tracking-[0.14em]">
                  {featured.nom}
                </span>
                <span className="mt-0.5 block text-xs text-orange">
                  {featured.badges.origine} d’origine naturelle
                </span>
                <span className="mt-0.5 block text-sm text-violet/60">
                  {price(featured.prix)}
                </span>
              </span>
              <span
                aria-hidden
                className="text-xl transition-transform duration-500 group-hover:translate-x-1.5"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Gammes ticker */}
      <div
        aria-hidden
        className="overflow-hidden border-y border-violet/10 bg-violet py-5 text-creme"
      >
        <div className="marquee flex w-max font-sans text-sm tracking-[0.32em] whitespace-nowrap uppercase">
          {[0, 1].map((k) => (
            <div key={k} className="flex gap-12 pr-12">
              {[...GAMMES, ...GAMMES].map((g, i) => (
                <span key={i} className="flex items-center gap-12">
                  {gammes[g].title}
                  <span className="size-1.5 rotate-45 bg-vert" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ───────────── RITUEL - one product at a time ───────────── */}
      <div id="rituel">
        <Showcase slides={slides} />
      </div>

      {/* ───────────── GAMMES ───────────── */}
      <section className="mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Split
            as="h2"
            text="CATALOGUE DE PRODUITS"
            className="font-sans text-[clamp(2.2rem,5vw,4.5rem)] font-thin"
          />
          <Link href="/boutique" className="eyebrow link-u pb-1">
            Toute la boutique · {allProducts().length} soins
          </Link>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GAMMES.map((g, i) => {
            const pic = gammes[g].image as keyof typeof site;
            return (
              <Link
                key={g}
                href={`/boutique/${g}`}
                data-reveal
                style={{ "--delay": `${i * 110}ms` } as React.CSSProperties}
                className="group block"
              >
                <div
                  data-tilt="7"
                  className="relative aspect-[3/4] overflow-hidden bg-violet"
                >
                  <Image
                    src={`/images/site/${pic}.webp`}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw"
                    className="object-cover opacity-90 transition-transform duration-[1.8s] ease-(--ease-out) group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-violet via-violet/20 to-transparent" />
                  <div className="lift absolute inset-x-6 bottom-6 text-creme">
                    <p className="eyebrow text-vert">
                      {byGamme(g).length} soins
                    </p>
                    <h3 className="mt-2 font-sans text-2xl font-light tracking-[0.1em]">
                      {gammes[g].title}
                    </h3>
                  </div>
                  <div className="glare pointer-events-none absolute inset-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ───────────── PHILOSOPHIE - words light up with the scroll ───────────── */}
      <section
        data-scroll
        className="relative overflow-hidden bg-vert/25 py-28 md:py-40"
      >
        <div className="mx-auto grid max-w-[1500px] items-center gap-16 px-5 md:grid-cols-[1.25fr_1fr] md:px-10">
          <div>
            <p className="eyebrow text-violet/60">{philosophie.title}</p>
            <Script
              word="revenir"
              label="Revenir à l’essentiel"
              className="mt-6 block text-violet [--sh:clamp(3rem,7vw,6.5rem)]"
            />
            <p
              className="ink mt-8 font-sans text-[clamp(1.25rem,2.1vw,1.9rem)] leading-[1.45] font-light"
              style={{ "--n": words.length } as React.CSSProperties}
              aria-label={philosophie.lead}
            >
              {words.map((w, i) => (
                <span
                  key={i}
                  className="w"
                  aria-hidden
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {w}{" "}
                </span>
              ))}
            </p>
          </div>
          <div className="curtain relative aspect-[4/5] [--curtain:var(--color-vert)]">
            <Image
              src="/images/site/philosophie.webp"
              alt=""
              fill
              sizes="(min-width:768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ───────────── SÉLECTION ───────────── */}
      <section className="mx-auto max-w-[1500px] px-5 py-28 md:px-10 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Split
            as="h2"
            text="NOS PRODUITS"
            className="font-sans text-[clamp(2.2rem,5vw,4.5rem)] font-thin"
          />
          <Link
            href="/boutique"
            className="btn border border-violet hover:text-creme"
            style={{ "--fill": "var(--color-violet)" } as React.CSSProperties}
          >
            Voir tous les soins
          </Link>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-14 lg:grid-cols-4">
          {selection.map((p, i) => (
            <ProductCard key={p.slug} p={p} i={i} />
          ))}
        </div>
      </section>

      {/* ───────────── VALEURS ───────────── */}
      <section className="relative overflow-hidden bg-violet py-28 text-creme md:py-36">
        <Brand
          kind="mono"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[120%] -translate-1/2 text-creme/[0.025]"
        />
        <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
          <Split
            as="h2"
            text={valeurs.title}
            className="font-sans text-[clamp(2.2rem,5vw,4.5rem)] font-thin"
          />
          <div className="mt-16 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {valeurs.items.map((v, i) => (
              <div
                key={v.script}
                data-reveal
                style={
                  { "--delay": `${(i % 3) * 120}ms` } as React.CSSProperties
                }
                className="border-t border-creme/15 pt-8"
              >
                <div className="flex items-end gap-3">
                  <Script
                    word={v.script}
                    label={SCRIPT_LABEL[v.script]}
                    delay={200 + (i % 3) * 120}
                    className="text-vert [--sh:2.6rem]"
                  />
                  <span className="eyebrow pb-2 text-sauge">{v.label}</span>
                </div>
                <p className="mt-5 text-[0.95rem] leading-7 text-creme/75">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PROMESSE - sur les pas de nos grand-mères ───────────── */}
      <section data-scroll className="relative overflow-hidden py-28 md:py-40">
        <div className="mx-auto max-w-5xl px-5 text-center md:px-10">
          <Brand kind="mono" className="mx-auto h-14 text-orange" />
          <p
            data-reveal
            className="mt-10 font-sans text-[clamp(1.4rem,2.8vw,2.4rem)] leading-[1.45] font-light"
          >
            {philosophie.promise.before}{" "}
            <Script
              word="figuier"
              label="figuier de barbarie"
              delay={300}
              className="mx-1 -mb-[0.35em] text-orange [--sh:1.9em]"
            />{" "}
            {philosophie.promise.after}
          </p>
          <Frieze className="mx-auto mt-14 max-w-md text-violet/40 [--h:10px]" />
          <div className="mt-14">
            <p className="eyebrow text-violet/55">{partenaires.title}</p>
            <ul className="mt-5 flex justify-center gap-10 font-sans text-lg tracking-[0.2em]">
              {partenaires.items.map((p) => (
                <li key={p.name}>{p.name}</li>
              ))}
            </ul>
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-10 h-80 w-80 rounded-full bg-vert/30 blur-3xl"
          style={{ translate: "0 calc(var(--sp, 0) * -120px)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
          style={{ translate: "0 calc(var(--sp, 0) * 120px)" }}
        />
      </section>
    </>
  );
}
