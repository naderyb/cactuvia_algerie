export const STATUS = {
  nouvelle: "Nouvelle",
  confirmee: "Confirmée",
  expediee: "Expédiée",
  livree: "Livrée",
  annulee: "Annulée",
  retournee: "Retournée",
} as const;

export type Status = keyof typeof STATUS;
export const isStatus = (v: unknown): v is Status =>
  typeof v === "string" && v in STATUS;

/** Étapes possibles depuis chaque statut. `livree`, `annulee` et `retournee` sont définitifs. */
export const NEXT: Record<Status, Status[]> = {
  nouvelle: ["confirmee", "annulee"],
  confirmee: ["expediee", "annulee"],
  expediee: ["livree", "retournee"],
  livree: [],
  annulee: [],
  retournee: [],
};

export const ACTION_LABEL: Record<Status, string> = {
  nouvelle: "",
  confirmee: "Confirmer la commande",
  expediee: "Marquer comme expédiée",
  livree: "Marquer comme livrée",
  annulee: "Annuler la commande",
  retournee: "Marquer comme retournée",
};
