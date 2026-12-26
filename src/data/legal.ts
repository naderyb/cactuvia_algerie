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
          "Service client : cactuvia.algerie@gmail.com - 0 540 149 386",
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
      "Ces conditions s’appliquent à toute commande passée sur ce site.",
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
          "La commande se fait en trois étapes: saisie des informations de livraison, vérification du récapitulatif, puis confirmation. Une référence de commande est communiquée à l’acheteur.",
        ],
      },
      {
        h: "Paiement",
        p: [
          "Paiement à la livraison.",
        ],
      },
      {
        h: "Livraison",
        p: [
          "Livraison à domicile ou au bureau du livreur. Transporteur : yalidin.",
        ],
      },
      {
        h: "Retour, échange et réclamation",
        p: [
          "Réclamations : cactuvia.algerie@gmail.com ou 0 540 149 386.",
        ]
      },
      {
        h: "Droit applicable",
        p: [
          "Les présentes conditions sont soumises au droit algérien.",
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
        ],
      },
      {
        h: "Données collectées et finalité",
        p: [
          "Nom et prénom, téléphone, wilaya, commune et adresse: uniquement pour préparer, livrer et suivre votre commande et traiter vos réclamations.",
          "Aucune donnée n’est collectée à des fins publicitaires. Aucun cookie de mesure d’audience ou publicitaire n’est utilisé. Le panier est conservé dans votre navigateur et ne contient aucune donnée personnelle.",
        ],
      },
      {
        h: "Destinataires",
        p: [
          "Les services internes de Cactuvia et le transporteur chargé de la livraison, dans la limite de ce qui est nécessaire.",
        ],
      },
      {
        h: "Vos droits",
        p: [
          "Vous disposez des droits d’accès, de rectification et d’opposition (loi n° 18-07). Pour les exercer : cactuvia.algerie@gmail.com, en précisant votre référence de commande.",
        ],
      },
    ],
  },
};
