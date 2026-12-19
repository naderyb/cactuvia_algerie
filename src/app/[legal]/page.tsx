import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Split } from "@/components/Text";
import { legal } from "@/data/legal";

type Params = { legal: string };
type Key = keyof typeof legal;

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(legal).map((legal) => ({ legal }));

const get = async (p: Promise<Params>) => legal[(await p).legal as Key] ?? notFound();

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return { title: (await get(params)).title };
}

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const doc = await get(params);
  return (
    <article className="mx-auto max-w-3xl px-5 pt-36 pb-28 md:px-10">
      <Split as="h1" text={doc.title} className="block font-sans text-[clamp(2rem,4.5vw,3.6rem)] font-thin" />
      <p className="mt-6 text-violet/70">{doc.intro}</p>
      {doc.sections.map((s) => (
        <section key={s.h} className="mt-12 border-t border-violet/15 pt-8">
          <h2 className="eyebrow">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-4 leading-7">{t}</p>
          ))}
        </section>
      ))}
    </article>
  );
}
