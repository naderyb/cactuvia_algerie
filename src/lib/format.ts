const dzd = new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 });

/** 2800 → "2 800 DA" (TTC — art. 11 loi 18-05 requires prices "toutes taxes comprises"). */
export const price = (n: number) => `${dzd.format(n)} DA`;
