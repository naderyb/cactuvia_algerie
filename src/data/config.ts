// Single place for "is this real yet?" switches. Flip each one ONLY once the matching work exists.

/** true until orders are stored server-side. While true the checkout says so and nothing is "recorded". */
export const CHECKOUT_IS_MOCK = true;

/** true until prices are the client's final prices. While true no price/availability is published in JSON-LD. */
export const PRICES_ARE_PLACEHOLDERS = true;

/** true until the client's lawyer has validated the legal texts. Shows a draft banner and sets noindex. */
export const LEGAL_IS_DRAFT = true;

/** Search engines are kept out unless ALLOW_INDEXING=true is set in the production environment. */
export const ALLOW_INDEXING = process.env.ALLOW_INDEXING === "true";
