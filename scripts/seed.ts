import { client, db } from "../src/db";
import { gammes, products, type Images } from "../src/db/schema";
import { gammes as brandGammes } from "../src/data/brand";
import data from "../src/data/products.json";

// Import de products.json. Relançable : les slugs existants sont ignorés.
const SELECTION = [
  "serum-visage-anti-age",
  "shampoing-solide",
  "baume-reparateur-mains-et-pieds",
  "savon-au-cactus",
  "masque-capillaire-reparateur",
  "hydrolat",
  "deodorant-solide",
  "savon-au-nila",
];

async function main() {
  await db
    .insert(gammes)
    .values(
      Object.entries(brandGammes).map(([slug, g], ordre) => ({
        slug,
        ordre,
        titre: g.title,
        paragraphes: [...g.body],
        image: `/images/site/${g.image}.webp`,
      })),
    )
    .onConflictDoNothing();

  const ids = Object.fromEntries(
    (await db.select().from(gammes)).map((g) => [g.slug, g.id]),
  );

  const inserted = await db
    .insert(products)
    .values(
      data.map(({ gamme, images, ...p }) => {
        const sizes = images as Record<string, number[] | undefined>;
        const pictures: Images = {};
        for (const kind of ["card", "bg", "cut"] as const) {
          const size = sizes[kind];
          if (size)
            pictures[kind] = {
              src: `/images/products/${p.slug}/${kind}.webp`,
              w: size[0]!,
              h: size[1]!,
            };
        }
        return {
          ...p,
          gammeId: ids[gamme]!,
          specs: p.specs as Record<string, string>,
          images: pictures,
          publie: true,
          enSelection: SELECTION.includes(p.slug),
        };
      }),
    )
    .onConflictDoNothing()
    .returning({ id: products.id });

  console.log(`Import terminé : ${inserted.length} produit(s) créé(s).`);
  await client.end();
}

main().catch(async (error) => {
  console.error(error);
  await client.end();
  process.exit(1);
});
