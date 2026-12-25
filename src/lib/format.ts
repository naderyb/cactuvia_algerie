const dzd = new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 });

/** 2800 → "2 800 DA" (TTC - art. 11 loi 18-05 requires prices "toutes taxes comprises"). */
export const price = (n: number) => `${dzd.format(n)} DA`;

/** Date et heure à l’heure d’Alger, quel que soit le fuseau du serveur. */
export const dateTime = (d: Date) =>
  d.toLocaleString("fr-FR", { timeZone: "Africa/Algiers", dateStyle: "short", timeStyle: "short" });