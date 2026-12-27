"use server";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { siteBanner } from "@/db/schema";
import { fromAlgiersInput } from "@/lib/promo";
import { requireUser } from "@/lib/session";

export type BannerState = { error?: string; saved?: boolean };

export async function saveBanner(
  _: BannerState,
  form: FormData,
): Promise<BannerState> {
  await requireUser();
  const texte = String(form.get("texte") ?? "").trim();
  const lien = String(form.get("lien") ?? "").trim();
  const actif = form.get("actif") === "on";
  const debut = fromAlgiersInput(String(form.get("debut") ?? ""));
  const fin = fromAlgiersInput(String(form.get("fin") ?? ""));

  if (texte.length > 100) return { error: "Texte : 100 caractères maximum." };
  if (actif && !texte)
    return { error: "Écrivez le texte de la bannière avant de l’activer." };
  // Lien interne (/boutique) ou https:// seulement : pas de javascript: ni de //autre-site.
  if (lien && !/^\/(?!\/)/.test(lien) && !/^https:\/\//.test(lien))
    return { error: "Lien : commencez par / (page du site) ou https://" };
  if (debut === undefined || fin === undefined)
    return { error: "Dates invalides." };
  if (debut && fin && fin <= debut)
    return { error: "La fin doit être après le début." };

  const values = { texte, lien, actif, debut, fin };
  await db
    .insert(siteBanner)
    .values({ id: 1, ...values })
    .onConflictDoUpdate({ target: siteBanner.id, set: values });
  revalidatePath("/", "layout");
  return { saved: true };
}
