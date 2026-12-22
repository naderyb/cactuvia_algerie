import { tagline } from "@/data/brand";
import { Brand } from "./Text";

/** Round seal, like the stamp on a grandmother's jar: tagline on a circle around the monogram. Pure SVG + CSS spin. */
export default function Seal({ className = "" }: { className?: string }) {
  const text = `${tagline[0]} · ${tagline[1]} · `;
  return (
    <div aria-hidden className={`seal grid place-items-center rounded-full bg-creme text-violet ${className}`}>
      <svg viewBox="0 0 100 100" className="seal-ring absolute inset-0 size-full">
        <defs>
          <path id="seal-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
        </defs>
        <text className="fill-current font-sans text-[6.4px] tracking-[0.18em]">
          <textPath href="#seal-circle" textLength="236">{text}</textPath>
        </text>
      </svg>
      <Brand kind="mono" className="h-[34%] text-violet" />
    </div>
  );
}
