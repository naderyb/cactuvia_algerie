import { client, db } from "../src/db/";
import { deliveryRates } from "../src/db/schema";
import { wilayas } from "../src/data/wilayas";

// Tarifs PROVISOIRES (DA). Les vrais viendront du contrat avec le transporteur.
const SUD = [1, 11, 33, 37, 49, 50, 52, 53, 54, 56, 58];

async function main() {
  const rows = wilayas.map((_, i) => {
    const bureau = SUD.includes(i + 1) ? 900 : 500;
    return { wilaya: i + 1, bureau, domicile: bureau + 250 };
  });
  await db.insert(deliveryRates).values(rows).onConflictDoNothing();
  console.log(`Tarifs en place pour ${rows.length} wilayas.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => client.end());
