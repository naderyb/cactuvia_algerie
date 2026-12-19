import { Fragment, type CSSProperties, type ElementType } from "react";
import { words, type Word } from "@/data/media";

type SplitProps = { text: string; as?: ElementType; className?: string; delay?: number };

/** Word-by-word rise, rendered on the server (zero JS). Screen readers get the plain sentence. */
export function Split({ text, as: Tag = "span", className = "", delay = 0 }: SplitProps) {
  return (
    <Tag className={`split ${className}`} style={{ "--base": `${delay}ms` } as CSSProperties} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden>
            <span style={{ "--i": i } as CSSProperties}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

type ScriptProps = { word: Word; label: string; className?: string; delay?: number };

/** Kalissa calligraphy, kept as the vector glyphs of the brand book, drawn left → right. */
export function Script({ word, label, className = "", delay = 0 }: ScriptProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`script ${className}`}
      style={{ "--src": `url(/brand/words/${word}.svg)`, "--ar": words[word], "--delay": `${delay}ms` } as CSSProperties}
    />
  );
}

/** Logo / monogram / frieze as CSS masks: one cached file each, recoloured with `color`. */
export function Brand({ kind, className = "", label }: { kind: "logo" | "mono"; className?: string; label?: string }) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`brand-mask ${className}`}
      style={{ "--src": `url(/brand/${kind}.svg)`, aspectRatio: kind === "logo" ? "2.02" : "1.044" } as CSSProperties}
    />
  );
}

export const Frieze = ({ className = "" }: { className?: string }) => <div aria-hidden className={`frieze ${className}`} />;
