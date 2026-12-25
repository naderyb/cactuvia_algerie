import type { Metadata } from "next";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { Brand, Frieze } from "@/components/Text";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Connexion" };

export default async function LoginPage() {
  if (await getSession()) redirect("/admin");
  return (
    <main className="grid min-h-dvh md:grid-cols-[1fr_1.1fr]">
      <div className="hidden flex-col justify-between bg-violet p-12 text-creme md:flex">
        <Brand
          kind="logo"
          className="h-16 self-start text-sauge"
          label="Cactuvia - Soins Naturels"
        />
        <Brand kind="mono" className="mx-auto h-48 text-creme/10" />
        <Frieze className="text-sauge [--h:12px]" />
      </div>
      <div className="grid place-items-center px-5 py-16">
        <div className="w-full max-w-sm">
          <Brand kind="mono" className="h-14 text-orange md:hidden" />
          <p className="eyebrow mt-6 text-violet/70">Administration</p>
          <h1 className="mt-3 text-4xl font-thin">Connexion</h1>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
