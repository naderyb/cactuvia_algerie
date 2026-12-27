CREATE TABLE "promotions" (
	"id" serial PRIMARY KEY NOT NULL,
	"nom" text NOT NULL,
	"gamme_id" integer,
	"pourcentage" integer NOT NULL,
	"debut" timestamp with time zone,
	"fin" timestamp with time zone NOT NULL,
	"actif" boolean DEFAULT true NOT NULL,
	"banniere" boolean DEFAULT true NOT NULL,
	CONSTRAINT "pourcentage_valide" CHECK ("promotions"."pourcentage" between 1 and 90)
);
--> statement-breakpoint
ALTER TABLE "promotions" ADD CONSTRAINT "promotions_gamme_id_gammes_id_fk" FOREIGN KEY ("gamme_id") REFERENCES "public"."gammes"("id") ON DELETE cascade ON UPDATE no action;