const dzd = new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 });

export const price = (n: number) => `${dzd.format(n)} DA`;

export const dateTime = (d: Date) =>
  d.toLocaleString("fr-FR", { timeZone: "Africa/Algiers", dateStyle: "short", timeStyle: "short" });