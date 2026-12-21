import type { Metadata } from "next";
import Checkout from "@/components/Checkout";
import { Split } from "@/components/Text";

export const metadata: Metadata = { title: "Commande", robots: { index: false } };

export default function CommandePage() {
  return (
    <div className="mx-auto max-w-[1300px] px-5 pt-36 pb-28 md:px-10">
      <Split as="h1" text="Votre commande" className="block font-sans text-[clamp(2.2rem,5vw,4.2rem)] font-thin" />
      <Checkout />
    </div>
  );
}
