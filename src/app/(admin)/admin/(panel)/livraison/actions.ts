"use server";
import { sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { deliveryRates } from "@/db/schema";
import { requireUser } from "@/lib/session";

export type RatesState = { error?: string; saved?: boolean };

/** Champ vide = mode non desservi (NULL). */
const rate = (value: FormDataEntryValue | null) => {
  const text = String(value ?? "").trim();
  if (text === "") return null;
  const n = Number(text);
  return Number.isInteger(n) && n >= 0 && n <= 100_000 ? n : undefined;
};

export async function saveRates(
  _: RatesState,
  form: FormData,
): Promise<RatesState> {
  await requireUser();
  const rows = [];
  for (let wilaya = 1; wilaya <= 69; wilaya++) {
    const domicile = rate(form.get(`d${wilaya}`));
    const bureau = rate(form.get(`b${wilaya}`));
    if (domicile === undefined || bureau === undefined)
      return {
        error: `Wilaya ${wilaya} : entrez un nombre entier ou laissez vide.`,
      };
    rows.push({ wilaya, domicile, bureau });
  }
  await db
    .insert(deliveryRates)
    .values(rows)
    .onConflictDoUpdate({
      target: deliveryRates.wilaya,
      set: { domicile: sql`excluded.domicile`, bureau: sql`excluded.bureau` },
    });
  revalidatePath("/admin/livraison");
  return { saved: true };
}
