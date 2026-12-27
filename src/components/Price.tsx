import { price } from "@/lib/format";

export const promoPercent = (p: { prix: number; ancienPrix?: number }) =>
  p.ancienPrix ? Math.round((1 - p.prix / p.ancienPrix) * 100) : 0;

/** Prix actuel ; en promotion, l’ancien prix est barré à côté. */
export default function Price({
  p,
  className = "",
}: {
  p: { prix: number; ancienPrix?: number };
  className?: string;
}) {
  if (!p.ancienPrix) return <span className={className}>{price(p.prix)}</span>;
  return (
    <span
      className={`inline-flex flex-wrap items-baseline gap-x-2.5 ${className}`}
    >
      <span>{price(p.prix)}</span>
      <s className="text-[0.75em] text-violet/70">
        <span className="sr-only">Ancien prix : </span>
        {price(p.ancienPrix)}
      </s>
    </span>
  );
}
