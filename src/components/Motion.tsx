"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * The only animation runtime of the site - mounted once in the layout, renders nothing.
 *  - one IntersectionObserver adds `.is-in` to [data-reveal], .split, .curtain, .script, .frieze
 *  - one delegated pointermove drives every [data-tilt] (3D tilt + glare) through CSS variables
 *  - one passive scroll listener (rAF-throttled) feeds --sp (0→1) to [data-scroll] sections
 * Everything else is CSS. No animation library = ~1.5 KB instead of ~50 KB.
 */
const SELECTOR = "[data-reveal], .split, .curtain, .script, .frieze, [data-io]";

export default function Motion() {
  const path = usePathname();

  // Reveal on enter. Re-scanned on every route change.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    });
    dispatchEvent(new Event("scroll")); // prime --sp on freshly mounted sections
    return () => io.disconnect();
  }, [path]);

  // Tilt + scroll progress: global listeners, attached once.
  useEffect(() => {
    requestAnimationFrame(() =>
      document.documentElement.classList.add("is-ready"),
    ); // hero entrance
    const fine = matchMedia("(pointer: fine)").matches;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current: HTMLElement | null = null;

    const reset = (el: HTMLElement) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--go", "0");
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-tilt]");
      if (current && current !== el) reset(current);
      current = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const max = Number(el.dataset.tilt) || 8;
      el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
      el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
      el.style.setProperty("--go", "1");
    };
    const onLeave = () => current && reset(current);

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const vh = innerHeight;
        document
          .querySelectorAll<HTMLElement>("[data-scroll]")
          .forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > vh) return;
            const p = Math.min(1, Math.max(0, (vh - r.top) / (r.height + vh)));
            el.style.setProperty("--sp", p.toFixed(4));
          });
      });
    };

    if (fine && !still) {
      addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }
    if (!still) {
      addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
    return () => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
