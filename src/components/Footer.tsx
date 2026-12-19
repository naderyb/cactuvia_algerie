import Link from "next/link";
import { contact, tagline } from "@/data/brand";
import { Brand, Frieze } from "./Text";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-violet text-creme">
      <Frieze className="text-sauge [--h:12px]" />
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-20 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
        <div>
          <Brand
            kind="logo"
            className="h-20 text-sauge"
            label="Cactuvia - Soins Naturels"
          />
          <p className="mt-8 font-sans text-sm tracking-[0.3em] text-sauge/80 uppercase">
            {tagline[0]}
            <br />
            {tagline[1]}
          </p>
        </div>
        <div className="text-sm leading-7">
          <p className="eyebrow mb-4 text-sauge">
            {contact.serviceLabel.replace(" :", "")}
          </p>
          <p>{contact.address}</p>
          <a className="link-u block" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          {contact.phones.map((t) => (
            <a
              key={t}
              className="link-u block"
              href={`tel:+213${t.replace(/\s/g, "").slice(1)}`}
            >
              {t}
            </a>
          ))}
        </div>
        <nav aria-label="Informations légales" className="text-sm leading-7">
          <p className="eyebrow mb-4 text-sauge">Informations</p>
          <Link className="link-u block" href="/cgv">
            Conditions générales de vente
          </Link>
          <Link className="link-u block" href="/mentions-legales">
            Mentions légales
          </Link>
          <Link className="link-u block" href="/confidentialite">
            Données personnelles
          </Link>
        </nav>
      </div>
      <div className="mx-auto flex max-w-[1500px] items-center justify-between border-t border-creme/10 px-5 py-6 text-xs text-creme/50 md:px-10">
        <span>© {new Date().getFullYear()} Cactuvia</span>
        <span>Prix en dinars algériens, toutes taxes comprises.</span>
      </div>
      <Brand
        kind="mono"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 text-creme/[0.04]"
      />
    </footer>
  );
}
