import { sql } from "drizzle-orm";
import {
  boolean,
  check,
  integer,
  json,
  pgTable,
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
    badges: json().$type<Badges>().notNull(),
    images: json().$type<Images>().notNull().default({}),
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
  ],
);
