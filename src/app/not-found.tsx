import Link from "next/link";
import { Brand } from "@/components/Text";

export default function NotFound() {
  return (
    <div className="grid min-h-[80svh] place-items-center px-5 pt-24 text-center">
      <div>
        <Brand kind="mono" className="mx-auto h-16 text-orange" />
        <p className="mt-8 font-sans text-5xl font-thin">404</p>
        <p className="mt-4 text-violet/70">Cette page n’existe pas.</p>
        <Link href="/boutique" className="btn mt-10 bg-violet text-creme">Découvrir la boutique</Link>
      </div>
    </div>
  );
}
