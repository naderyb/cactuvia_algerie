import Link from "next/link";
import { Brand } from "./Text";
import CartButton from "./CartButton";
import MobileNav from "./MobileNav";

export const NAV = [
  { href: "/boutique", label: "Boutique" },
  { href: "/boutique/visage", label: "Visage" },
  { href: "/boutique/cheveux", label: "Cheveux" },
  { href: "/boutique/corps", label: "Corps" },
  { href: "/boutique/savons", label: "Savons" },
];

/** Crème bar by default; transparent over a dark hero until you scroll (CSS scroll-timeline, no JS). */
export default function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-18 max-w-[1500px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" aria-label="Cactuvia - accueil" className="shrink-0">
          <Brand kind="logo" className="h-11 md:h-12" />
        </Link>
        <nav aria-label="Principale" className="hidden md:block">
          <ul className="flex gap-9 font-sans text-[0.72rem] tracking-[0.28em] uppercase">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link className="link-u pb-1" href={n.href}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <CartButton />
          <MobileNav items={NAV} />
        </div>
      </div>
    </header>
  );
}
