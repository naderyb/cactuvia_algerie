"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { price } from "@/lib/format";
import type { Line } from "@/lib/cart";
import AddToCart from "./AddToCart";
import { Split } from "./Text";

export type Slide = {
  line: Line;
  gamme: string;
  description: string;
  origine: string;
  cut: { src: string; w: number; h: number };
  bg: string;
};

/**
 * Pinned product stage. The section is N screens tall, the stage sticks; scroll position picks
 * the active slide (state changes only when the index changes) and feeds --lt (0→1 inside a slide)
 * to the CSS for the continuous 3D drift. Off-stage slides are `inert` (no focus, no SR noise).
 */
export default function Showcase({ slides }: { slides: Slide[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const n = slides.length;

  useEffect(() => {
    const el = root.current!;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const travel = r.height - innerHeight;
      const p = Math.min(0.9999, Math.max(0, -r.top / travel)) * n;
      const i = Math.floor(p);
      el.style.setProperty("--lt", (p - i).toFixed(3));
      el.style.setProperty("--pp", (p / n).toFixed(4));
      setActive((a) => (a === i ? a : i));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting)
        addEventListener("scroll", onScroll, { passive: true });
      else removeEventListener("scroll", onScroll);
    });
    io.observe(el);
    tick();
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [n]);

  const go = (i: number) => {
    const el = root.current!;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({
      top: top + ((el.offsetHeight - innerHeight) * (i + 0.5)) / n,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={root}
      aria-label="Le rituel Cactuvia"
      className="relative bg-violet text-creme"
      style={{ height: `${n * 85 + 15}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {slides.map((s, i) => (
          <article
            key={s.line.slug}
            className="slide absolute inset-0"
            data-on={i === active ? "" : undefined}
            data-out={i < active ? "" : undefined}
            inert={i !== active}
            aria-hidden={i !== active}
          >
            {/* Ingredient photo, forced into the palette */}
            <div
              className="duo absolute inset-y-0 right-0 w-full overflow-hidden md:w-[58%]"
              style={
                {
                  "--duo": "var(--color-violet)",
                  "--duo-top": "var(--color-orange)",
                } as React.CSSProperties
              }
            >
              <Image
                src={s.bg}
                alt=""
                fill
                sizes="(min-width: 768px) 58vw, 100vw"
                className="bg object-cover"
                loading={i < 2 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 z-10 bg-linear-to-r from-violet via-violet/50 to-transparent" />
            </div>

            <div className="relative mx-auto grid h-full max-w-[1500px] items-center gap-6 px-5 pt-20 pb-10 md:grid-cols-[1fr_1.1fr] md:px-10">
              <div className="order-2 md:order-1">
                <p
                  data-stagger
                  className="eyebrow text-vert"
                  style={{ "--d": 0 } as React.CSSProperties}
                >
                  {String(i + 1).padStart(2, "0")} - Gamme {s.gamme}
                </p>
                <Split
                  as="h3"
                  text={s.line.nom}
                  className="mt-5 block font-sans text-[clamp(2rem,5vw,4.6rem)] font-thin tracking-[0.04em]"
                />
                <p
                  data-stagger
                  className="mt-6 max-w-md text-[0.95rem] leading-7 text-creme/80"
                  style={{ "--d": 1 } as React.CSSProperties}
                >
                  {s.description}
                </p>
                <div
                  data-stagger
                  className="mt-8 flex items-baseline gap-5 font-sans"
                  style={{ "--d": 2 } as React.CSSProperties}
                >
                  <span className="text-2xl">{price(s.line.prix)}</span>
                  <span className="text-sm text-creme/60">
                    {s.line.contenance}
                  </span>
                  <span className="text-sm text-vert">
                    {s.origine} d’origine naturelle
                  </span>
                </div>
                <div
                  data-stagger
                  className="mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
                  style={{ "--d": 3 } as React.CSSProperties}
                >
                  <AddToCart line={s.line} tone="creme" className="flex-1" />
                  <Link
                    href={`/produits/${s.line.slug}`}
                    className="btn text-creme/80 hover:text-violet"
                    style={
                      { "--fill": "var(--color-vert)" } as React.CSSProperties
                    }
                  >
                    Voir le soin
                  </Link>
                </div>
              </div>

              <div className="order-1 grid place-items-center md:order-2">
                <div
                  className="pic relative w-[min(72vw,30rem)] md:w-[min(38vw,34rem)]"
                  style={{ maxWidth: s.cut.w * 1.5 }}
                >
                  <div
                    aria-hidden
                    className="absolute inset-x-[12%] -bottom-[6%] h-[12%] rounded-[50%] bg-violet blur-2xl"
                  />
                  <Image
                    src={s.cut.src}
                    alt={s.line.nom}
                    width={s.cut.w}
                    height={s.cut.h}
                    sizes="(min-width: 768px) 38vw, 72vw"
                    className="relative h-auto max-h-[52svh] w-full object-contain drop-shadow-[0_40px_40px_rgb(92_23_73/0.55)]"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Rail: progress + direct access */}
        <nav
          aria-label="Produits du rituel"
          className="absolute right-5 bottom-8 left-5 z-10 flex items-center gap-4 md:right-10 md:left-10"
        >
          <span className="font-sans text-xs tracking-[0.3em] tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <div className="relative h-px flex-1 bg-creme/20">
            <div
              className="absolute inset-y-0 left-0 w-full origin-left bg-vert"
              style={{ transform: "scaleX(var(--pp, 0))" }}
            />
          </div>
          <div className="hidden gap-2 md:flex">
            {slides.map((s, i) => (
              <button
                key={s.line.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={s.line.nom}
                aria-current={i === active}
                className={`h-2 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-vert" : "w-2 bg-creme/30 hover:bg-creme/60"}`}
              />
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
