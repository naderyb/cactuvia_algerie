/** Bon de commande renvoyé au client après la confirmation (données de SA commande uniquement). */
export type Receipt = {
  reference: string;
  createdAt: string; // ISO
  nom: string;
  tel: string;
  wilaya: string;
  commune: string;
  adresse: string;
  mode: "domicile" | "bureau";
  note: string;
  items: { nom: string; contenance: string; prix: number; qty: number }[];
  sousTotal: number;
  frais: number;
  total: number;
};
