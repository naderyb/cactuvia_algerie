import type { Metadata } from "next";
import RatesForm from "@/components/admin/RatesForm";
import { db } from "@/db";
import { deliveryRates } from "@/db/schema";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Livraison" };

export default async function DeliveryPage() {
  await requireUser();
  const rows = await db.select().from(deliveryRates);
  const rates = Object.fromEntries(
    rows.map((r) => [r.wilaya, { domicile: r.domicile, bureau: r.bureau }]),
  );

  return (
    <>
      <h1 className="text-5xl font-thin">Livraison</h1>
      <p className="mt-4 max-w-2xl text-violet/70">
        Tarifs TTC facturés au client, par wilaya. Laissez une case vide si ce
        mode n’est pas proposé dans cette wilaya.
      </p>
      <RatesForm rates={rates} />
    </>
  );
}
