CREATE TABLE "site_banner" (
	"id" integer PRIMARY KEY NOT NULL,
	"texte" text DEFAULT '' NOT NULL,
	"lien" text DEFAULT '' NOT NULL,
	"actif" boolean DEFAULT false NOT NULL,
	"debut" timestamp with time zone,
	"fin" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "promo_prix" integer;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "promo_debut" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "products" ADD COLUMN "promo_fin" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "promo_positif" CHECK ("products"."promo_prix" is null or "products"."promo_prix" > 0);--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "promo_periode" CHECK ("products"."promo_debut" is null or "products"."promo_fin" is null or "products"."promo_debut" < "products"."promo_fin");