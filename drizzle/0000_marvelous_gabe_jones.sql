CREATE TABLE "gammes" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"titre" text NOT NULL,
	"ordre" integer DEFAULT 0 NOT NULL,
	"paragraphes" json DEFAULT '[]'::json NOT NULL,
	"image" text,
	CONSTRAINT "gammes_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"gamme_id" integer NOT NULL,
	"nom" text NOT NULL,
	"prix" integer NOT NULL,
	"stock" integer DEFAULT 0 NOT NULL,
	"publie" boolean DEFAULT false NOT NULL,
	"en_selection" boolean DEFAULT false NOT NULL,
	"description" text NOT NULL,
	"actifs" json DEFAULT '[]'::json NOT NULL,
	"bienfaits" json DEFAULT '[]'::json NOT NULL,
	"utilisations" text DEFAULT '' NOT NULL,
	"application" text DEFAULT '' NOT NULL,
	"ingredients" text NOT NULL,
	"precautions" json DEFAULT '[]'::json NOT NULL,
	"conservation" text DEFAULT '' NOT NULL,
	"specs" json DEFAULT '{}'::json NOT NULL,
	"badges" json NOT NULL,
	"images" json DEFAULT '{}'::json NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "products_slug_unique" UNIQUE("slug"),
	CONSTRAINT "prix_positif" CHECK ("products"."prix" > 0),
	CONSTRAINT "stock_positif" CHECK ("products"."stock" >= 0)
);
--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_gamme_id_gammes_id_fk" FOREIGN KEY ("gamme_id") REFERENCES "public"."gammes"("id") ON DELETE restrict ON UPDATE no action;