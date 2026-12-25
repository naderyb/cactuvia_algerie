import type { Metadata } from "next";
import Checkout, { type Rates } from "@/components/Checkout";
import { Split } from "@/components/Text";
import { db } from "@/db";
import { deliveryRates } from "@/db/schema";

export const metadata: Metadata = {
  title: "Commande",
  robots: { index: false },
};
export const dynamic = "force-dynamic"; // toujours les tarifs du moment

export default async function CommandePage() {
  const rows = await db.select().from(deliveryRates);
  const rates: Rates = Object.fromEntries(
    rows.map((r) => [r.wilaya, { domicile: r.domicile, bureau: r.bureau }]),
  );

  return (
    <div className="mx-auto max-w-325 px-5 pt-36 pb-28 md:px-10">
      <Split
        as="h1"
        text="Votre commande"
        className="no-print block font-sans text-[clamp(2.2rem,5vw,4.2rem)] font-thin"
      />
      <Checkout rates={rates} />
    </div>
  );
}
