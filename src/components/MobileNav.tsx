"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Phone navigation: native <details>, closed on route change and on Escape. No JS needed to open it. */
export default function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [path]);

  return (
    <details
      ref={ref}
      className="group md:hidden"
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current) ref.current.open = false;
      }}
    >
      <summary
        aria-label="Menu"
        className="flex size-11 cursor-pointer list-none items-center justify-center marker:hidden [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden className="relative block h-3 w-6 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-violet before:transition-transform after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-violet after:transition-transform group-open:before:translate-y-1.5 group-open:before:rotate-45 group-open:after:-translate-y-1.5 group-open:after:-rotate-45" />
      </summary>
      <nav
        aria-label="Principale"
        className="absolute inset-x-0 top-full border-t border-violet/15 bg-creme px-5 py-6 shadow-[0_20px_30px_-20px_rgb(92_23_73/0.35)]"
      >
        <ul className="grid gap-1 font-sans text-sm tracking-[0.24em] uppercase">
          {items.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block py-3 text-violet">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
