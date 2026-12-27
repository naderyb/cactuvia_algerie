import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  index,
  integer,
  json,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export type Picture = { src: string; w: number; h: number };
export type Images = { card?: Picture; bg?: Picture; cut?: Picture };
export type Badges = {
  peau: string;
  origine: string;
  enceinte: string;
  perturbateurs: string;
};

export const gammes = pgTable("gammes", {
  id: serial().primaryKey(),
  slug: text().notNull().unique(),
  titre: text().notNull(),
  ordre: integer().notNull().default(0),
  paragraphes: json().$type<string[]>().notNull().default([]),
  image: text(),
});

export const products = pgTable(
  "products",
  {
    id: serial().primaryKey(),
    slug: text().notNull().unique(),
    gammeId: integer("gamme_id")
      .notNull()
      .references(() => gammes.id, { onDelete: "restrict" }),
    nom: text().notNull(),
    prix: integer().notNull(), // DA, TTC
    stock: integer().notNull().default(0),
    publie: boolean().notNull().default(false),
    enSelection: boolean("en_selection").notNull().default(false),
    description: text().notNull(),
    actifs: json()
      .$type<{ nom: string; texte: string }[]>()
      .notNull()
      .default([]),
    bienfaits: json().$type<string[]>().notNull().default([]),
    utilisations: text().notNull().default(""),
    application: text().notNull().default(""),
    ingredients: text().notNull(),
    precautions: json().$type<string[]>().notNull().default([]),
    conservation: text().notNull().default(""),
    // `json` (et non `jsonb`) garde l’ordre des caractéristiques.
    specs: json().$type<Record<string, string>>().notNull().default({}),
    // Badges pour les produits.
    badges: json().$type<Badges>().notNull(),
    images: json().$type<Images>().notNull().default({}),
    // Promotion : le prix normal reste dans `prix`, la promo est valable de `promoDebut` à `promoFin`.
    promoPrix: integer("promo_prix"),
    promoDebut: timestamp("promo_debut", { withTimezone: true }),
    promoFin: timestamp("promo_fin", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    check("prix_positif", sql`${t.prix} > 0`),
    check("stock_positif", sql`${t.stock} >= 0`),
    check("promo_positif", sql`${t.promoPrix} is null or ${t.promoPrix} > 0`),
    check("promo_periode", sql`${t.promoDebut} is null or ${t.promoFin} is null or ${t.promoDebut} < ${t.promoFin}`),
  ],
);

/** Tarifs par wilaya (code 1 à 69). `null` = mode non desservi. */
export const deliveryRates = pgTable("delivery_rates", {
  wilaya: integer().primaryKey(),
  domicile: integer(),
  bureau: integer(),
});

export const orders = pgTable(
  "orders",
  {
    id: serial().primaryKey(),
    reference: text().notNull().unique(),
    idempotencyKey: text("idempotency_key").notNull().unique(),
    status: text().notNull().default("nouvelle"),
    nom: text().notNull(),
    tel: text().notNull(),
    wilaya: integer().notNull(),
    commune: text().notNull(),
    adresse: text().notNull().default(""),
    mode: text().$type<"domicile" | "bureau">().notNull(),
    note: text().notNull().default(""),
    sousTotal: integer("sous_total").notNull(),
    frais: integer().notNull(),
    total: integer().notNull(),
    // Preuve de l’acceptation des CGV et du consentement.
    cgvVersion: text("cgv_version").notNull(),
    consentAt: timestamp("consent_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("orders_tel_idx").on(t.tel, t.createdAt)],
);

/** Nom et prix sont copiés : une commande ne change pas quand le produit change. */
export const orderItems = pgTable("order_items", {
  id: serial().primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id").references(() => products.id, {
    onDelete: "set null",
  }),
  nom: text().notNull(),
  contenance: text().notNull().default(""),
  prix: integer().notNull(),
  qty: integer().notNull(),
});

export * from "./auth-schema";

export const promotions = pgTable(
  "promotions",
  {
    id: serial().primaryKey(),
    nom: text().notNull(),
    gammeId: integer("gamme_id").references(() => gammes.id, {
      onDelete: "cascade",
    }),
    pourcentage: integer().notNull(),
    debut: timestamp("debut", { withTimezone: true }),
    fin: timestamp("fin", { withTimezone: true }).notNull(),
    actif: boolean().notNull().default(true),
    banniere: boolean().notNull().default(true),
  },
  (t) => [check("pourcentage_valide", sql`${t.pourcentage} between 1 and 90`)],
);

/** Produits ciblés par une promotion « produits choisis » (aucune ligne = promotion de gamme ou de boutique). */
export const promotionProducts = pgTable(
  "promotion_products",
  {
    promotionId: integer("promotion_id").notNull().references(() => promotions.id, { onDelete: "cascade" }),
    productId: integer("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.promotionId, t.productId] })],
);

/** Bannière du site : une seule ligne (id = 1). */
export const siteBanner = pgTable("site_banner", {
  id: integer().primaryKey(),
  texte: text().notNull().default(""),
  lien: text().notNull().default(""),
  actif: boolean().notNull().default(false),
  debut: timestamp("debut", { withTimezone: true }),
  fin: timestamp("fin", { withTimezone: true }),
});
