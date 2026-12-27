import Link from "next/link";

/** Bandeau fixé en haut du site. Le décalage de l’en-tête et du contenu est géré dans globals.css (body[data-banner]). */
export default function PromoBanner({
  texte,
  lien,
}: {
  texte: string;
  lien: string;
}) {
  const cls = "link-u block truncate";
  return (
    <div className="no-print fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-center bg-violet px-4 text-center font-sans text-[0.72rem] tracking-[0.2em] text-creme uppercase">
      {!lien ? (
        <p className="truncate">{texte}</p>
      ) : lien.startsWith("/") ? (
        <Link href={lien} className={cls}>
          {texte}
        </Link>
      ) : (
        <a href={lien} rel="noopener noreferrer" className={cls}>
          {texte}
        </a>
      )}
    </div>
  );
}
