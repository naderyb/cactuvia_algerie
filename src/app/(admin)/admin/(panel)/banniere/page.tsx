import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import BannerForm from "@/components/admin/BannerForm";
import { db } from "@/db";
import { siteBanner } from "@/db/schema";
import { toAlgiersInput } from "@/lib/promo";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Bannière" };

export default async function BannerPage() {
  await requireUser();
  const [b] = await db.select().from(siteBanner).where(eq(siteBanner.id, 1));
  return (
    <>
      <h1 className="text-5xl font-thin">Bannière</h1>
      <p className="mt-4 max-w-2xl text-violet/70">
        Bandeau affiché en haut de toutes les pages du site, par exemple pour
        annoncer une promotion.
      </p>
      <BannerForm
        texte={b?.texte ?? ""}
        lien={b?.lien ?? ""}
        actif={b?.actif ?? false}
        debut={toAlgiersInput(b?.debut ?? null)}
        fin={toAlgiersInput(b?.fin ?? null)}
      />
    </>
  );
}
