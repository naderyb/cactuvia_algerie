// VERIFY: every article number below was removed from the visible text because it was not checked against
// the official law texts (JORA). Candidates to verify with the lawyer: 18-05 (mentions obligatoires, hébergement
// en Algérie, délai de retour), 18-07 (notice d'information, droits d'accès/rectification/opposition, transferts).
// Legal pages skeletons. Everything between [ ] MUST be filled by the client / their lawyer before go-live.
// Sources: loi n° 18-05 du 10 mai 2018 (commerce électronique), loi n° 18-07 du 10 juin 2018 (données personnelles),
// loi n° 09-03 (protection du consommateur), loi n° 04-02 (pratiques commerciales).
export type LegalDoc = {
  title: string;
  intro: string;
  sections: { h: string; p: string[] }[];
};

export const legal: Record<
  "mentions-legales" | "cgv" | "confidentialite",
  LegalDoc
> = {
  "mentions-legales": {
    title: "Mentions légales",
    intro:
      "Informations relatives à l’éditeur du site, prévues par la loi n° 18-05 relative au commerce électronique.",
    sections: [
      {
        h: "Éditeur",
        p: [
          "Société Cactuvia - [forme juridique], cité 338, Bouira, Algérie.",
          "Registre du commerce : [n° RC - inscription e-commerce]. NIF : [n°]. NIS : [n°]. Article d’imposition : [n°].",
          "Service client : cactuvia.officiel@gmail.com · 0 540 149 386 · 0 559 599 119.",
        ],
      },
      {
        h: "Hébergement",
        p: [
          "[Nom de l’hébergeur], [adresse et pays d’hébergement - à confirmer avec le conseil juridique].",
        ],
      },
      {
        h: "Propriété intellectuelle",
        p: [
          "Les textes, photographies, logotypes et calligraphies de ce site appartiennent à Cactuvia. Toute reproduction sans autorisation écrite est interdite.",
        ],
      },
    ],
  },
  cgv: {
    title: "Conditions générales de vente",
    intro:
      "[Version du JJ/MM/AAAA]. Ces conditions s’appliquent à toute commande passée sur ce site.",
    sections: [
      {
        h: "Produits et prix",
        p: [
          "Les caractéristiques de chaque produit sont présentées sur sa fiche. Les prix sont indiqués en dinars algériens, toutes taxes comprises. Les frais de livraison sont affichés avant la confirmation de la commande.",
        ],
      },
      {
        h: "Commande",
        p: [
          "La commande se fait en trois étapes : saisie des informations de livraison, vérification du récapitulatif, puis confirmation. Une référence de commande est communiquée à l’acheteur. [Processus de confirmation de commande à confirmer.]",
        ],
      },
      {
        h: "Paiement",
        p: [
          "[Mode de paiement à confirmer : paiement à la livraison, en espèces ?] [Paiement électronique CIB / Edahabia : à ajouter après convention avec un établissement agréé.]",
        ],
      },
      {
        h: "Livraison",
        p: [
          "Livraison à domicile ou au bureau du livreur [zones desservies à confirmer]. Délai indicatif : [X à Y jours ouvrables]. Transporteur : [nom].",
        ],
      },
      {
        h: "Retour, échange et réclamation",
        p: [
          "[Conditions et délai de retour - à rédiger avec le conseil juridique.]",
          "Réclamations : cactuvia.officiel@gmail.com ou 0 540 149 386.",
        ],
      },
      {
        h: "Droit applicable",
        p: [
          "Les présentes conditions sont soumises au droit algérien. [Juridiction compétente.]",
        ],
      },
    ],
  },
  confidentialite: {
    title: "Protection des données personnelles",
    intro:
      "Notice d’information relative à la loi n° 18-07 sur la protection des personnes physiques dans le traitement des données à caractère personnel.",
    sections: [
      {
        h: "Responsable du traitement",
        p: [
          "Société Cactuvia, cité 338, Bouira, Algérie - cactuvia.officiel@gmail.com.",
          "Récépissé de déclaration / autorisation ANPDP : [n° et date].",
        ],
      },
      {
        h: "Données collectées et finalité",
        p: [
          "Nom et prénom, téléphone, wilaya, commune et adresse : uniquement pour préparer, livrer et suivre votre commande et traiter vos réclamations.",
          "Aucune donnée n’est collectée à des fins publicitaires. Aucun cookie de mesure d’audience ou publicitaire n’est utilisé. Le panier est conservé dans votre navigateur et ne contient aucune donnée personnelle.",
        ],
      },
      {
        h: "Destinataires",
        p: [
          "Les services internes de Cactuvia et le transporteur chargé de la livraison [nom], dans la limite de ce qui est nécessaire. [Transferts hors d’Algérie : à confirmer selon l’hébergement et les prestataires.]",
        ],
      },
      {
        h: "Durée de conservation",
        p: [
          "[Durée - ex. le temps de la relation commerciale puis la durée légale de conservation des pièces comptables.]",
        ],
      },
      {
        h: "Vos droits",
        p: [
          "Vous disposez des droits d’accès, de rectification et d’opposition (loi n° 18-07). Pour les exercer : cactuvia.officiel@gmail.com, en précisant votre référence de commande.",
          "Vous pouvez également saisir l’Autorité nationale de protection des données à caractère personnel (ANPDP).",
        ],
      },
    ],
  },
};
