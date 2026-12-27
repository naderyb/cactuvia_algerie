import { z } from "zod";
import { fromAlgiersInput } from "./promo";

const text = z.string().trim();
const required = (label: string) => text.min(1, `${label} : obligatoire.`);
const integer = (label: string, min: number) =>
  z.coerce
    .number()
    .int(`${label} : nombre entier.`)
    .min(min, `${label} : minimum ${min}.`)
    .max(10_000_000);

const lines = (value: string) =>
  value
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

/** « Libellé : valeur », une paire par ligne. */
const pairs = (label: string) =>
  text.transform((value, ctx) =>
    lines(value).map((line) => {
      const i = line.indexOf(":");
      const pair = [line.slice(0, i).trim(), line.slice(i + 1).trim()] as const;
      if (i < 1 || !pair[1])
        ctx.addIssue({
          code: "custom",
          message: `${label} : « ${line} » doit être « Libellé : texte ».`,
        });
      return pair;
    }),
  );

export const productSchema = z.object({
  nom: required("Nom"),
  gammeId: integer("Gamme", 1),
  prix: integer("Prix", 1),
  stock: integer("Stock", 0),
  description: required("Description"),
  actifs: pairs("Ingrédients actifs").transform((list) =>
    list.map(([nom, texte]) => ({ nom, texte })),
  ),
  bienfaits: text.transform(lines),
  utilisations: text,
  application: text,
  ingredients: required("Ingrédients"),
  precautions: text
    .transform(lines)
    .pipe(z.array(z.string()).min(1, "Précautions : au moins une ligne.")),
  conservation: text,
  specs: pairs("Caractéristiques")
    .transform((list) => Object.fromEntries(list))
    .refine(
      (s) => s.Contenance,
      "Caractéristiques : ajoutez la ligne « Contenance : … ».",
    ),
  peau: text,
  origine: text,
  enceinte: text,
  perturbateurs: text,
});

/** Champs de promotion du formulaire produit. Prix vide = pas de promotion. La fin est obligatoire. */
export function parsePromo(form: FormData, prix: number) {
  const raw = String(form.get("promoPrix") ?? "").trim();
  if (!raw) return { promoPrix: null, promoDebut: null, promoFin: null };
  const promoPrix = Number(raw);
  const debut = fromAlgiersInput(String(form.get("promoDebut") ?? ""));
  const fin = fromAlgiersInput(String(form.get("promoFin") ?? ""));
  if (!Number.isInteger(promoPrix) || promoPrix < 1)
    return { error: "Prix promo : nombre entier, minimum 1." };
  if (promoPrix >= prix)
    return { error: "Prix promo : il doit être inférieur au prix normal." };
  if (debut === undefined || fin === undefined)
    return { error: "Dates de promotion invalides." };
  if (!fin) return { error: "Indiquez la date de fin de la promotion." };
  if (debut && fin <= debut)
    return { error: "La fin de la promotion doit être après son début." };
  return { promoPrix, promoDebut: debut, promoFin: fin };
}
