// Single place for "is this real yet?" switches. Flip each one ONLY once the matching work exists.

/** À changer à chaque modification des CGV : la version acceptée est enregistrée avec la commande. */
export const CGV_VERSION = "brouillon-1";

/** true until prices are the client's final prices. While true no price/availability is published in JSON-LD. */
export const PRICES_ARE_PLACEHOLDERS = true;

/** true until the client's lawyer has validated the legal texts. Shows a draft banner and sets noindex. */
export const LEGAL_IS_DRAFT = true;

/** Search engines are kept out unless ALLOW_INDEXING=true is set in the production environment. */
export const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";
