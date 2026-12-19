// Every string in this file is copied verbatim from "Brand Book & Catalogue de produits" (Cactuvia).
// Typos are kept on purpose: the client validates the wording, not us. See README → "Textes à valider".

export const tagline = [
  "INSPIRÉE DE NOS TRADITIONS",
  "ISSUE DE LA NATURE",
] as const;

export const origine = {
  title: "ORIGINE & CRÉATION",
  body: [
    "Cactuvia est une entreprise familiale algérienne de cosmétiques naturels, fondée en 2021. Née de la vision de trois frères et sœurs profondément attachés à leur région, la Kabylie, au patrimoine végétal algérien et aux rituels de beauté transmis par leur grand-mère, l’entreprise associe savoirs ancestraux et expertise scientifique. Issus des domaines de la médecine et de la biologie, les trois fondateurs créent des soins simples, purs, efficaces et sûrs, à base de cactus Kabyle, respectueux de la santé et de l’environnement.",
    "De 2021 à 2023, Cactuvia évolue comme entreprise artisanale avant de se professionnaliser en 2023, en structurant ses formulations et ses produits et en obtenant les autorisations de mise sur le marché. Plusieurs distinctions viennent ensuite reconnaître ce parcours.",
  ],
};

export const philosophie = {
  title: "NOTRE PHILOSOPHIE",
  script: "revenir", // "Revenir à l’essentiel"
  lead: "est la devise de notre marque. Le retour à l’origine, adopter la pureté de la nature. Cela signifie d’abord retrouver ce qui a fait ses preuves : Le figuier de barbarie & les végétaux, emblématiques de notre région et fragments de notre mémoire, que nos grand-mères utilisaient pour prendre soin d’elles depuis des générations.",
  body: [
    "Revenir à l’essentiel c’est aussi adopter une démarche de pureté et simplicité quant à nos produits.",
    "Loin de la complexification actuelle des soins beauté, nous choisissons des formulations simplifiées et épurées, où la science est sollicitée pour renforcer, non pas pour remplacer ou dénaturer",
  ],
  promise: {
    before:
      "Sur les pas de nos grand-mères, Cactuvia s’engage à créer des soins cosmétiques naturels à base de",
    script: "figuier", // "figuier de barbarie"
    after: "et des plantes locales emblématiques de Kabylie et d’Algérie.",
  },
};

export const savoir = {
  title: "SAVOIR & EXPERTISE",
  intro:
    "Cactuvia, dispose de nombres ressources qui font vivre et évoluer la marque au quotidien.",
  items: [
    {
      script: "heritage",
      image: "heritage",
      title:
        "Héritage familial signature : Cactus Kabyle, transmis par nos grand-mères",
      body: "Leurs rituels de beauté, leur savoir-faire et leurs connaissances autour de cette plante ancestrale nourrissent encore aujourd'hui le développement de nos soins.",
    },
    {
      script: "cactus",
      image: "cactus",
      title: "Récolteur et cultivateur de cactus",
      body: "Agronome de formation, il veille à produire un cactus biologique cultivé sans pesticides, témoin de notre engagement en faveur d'une production respectueuse de la nature.",
    },
    {
      script: "biologiste",
      image: "biologiste",
      title: "Biologiste et doctorante en endocrinologie",
      body: "Thiziri Ait Saï met son expertise au service des formulations pour garantir des produits naturels, sains et efficaces sans perturber l’équilibre du corps, à base de Cactus kabyle et des plantes.",
    },
    {
      script: "atelier",
      image: "atelier",
      title: "Atelier de production",
      body: "Un espace de 120 m² qui répond aux exigences d'une production cosmétique professionnelle. Équipé de matériel adapté et organisé en espaces dédiés à chaque étape de la fabrication, il nous permet d'assurer une production conforme à nos standards de qualité.",
    },
  ],
};

export const valeurs = {
  title: "NOS VALEURS",
  items: [
    {
      script: "sante",
      label: "AVANT TOUT",
      body: "Nous créons des soins qui prennent soin de la beauté sans jamais la séparer de la santé. La sécurité et le respect de l’équilibre naturel du corps restent au cœur de nos choix.",
    },
    {
      script: "respect",
      label: "DE LA NATURE",
      body: "Nous puisons dans la richesse végétale algérienne avec respect. Nous veillons à préserver les ressources qui nous entourent et à inscrire notre activité dans une démarche responsable.",
    },
    {
      script: "science",
      label: "ET NATURE",
      body: "La science nous permet de comprendre la richesse des plantes, d’en préserver la pureté des actifs et de les intégrer dans des soins modernes, sans dénaturer ce qui fait leur valeur.",
    },
    {
      script: "qualite",
      label: "ET TRANSPARENCE",
      body: "Nous exigeons de nos soins la même qualité que celle que nous attendons pour nous-mêmes. Nous travaillons avec rigueur à chaque étape et parlons de nos produits avec honnêteté.",
    },
    {
      script: "proximite",
      label: "AVEC NOS CLIENTS",
      body: "Prendre soin, c’est aussi écouter. Nous restons proches de nos clients pour comprendre leurs besoins, les conseiller et les accompagner avec sincérité.",
    },
    {
      script: "savoir-faire",
      label: "LOCAL",
      body: "Nous croyons aux richesses de notre terre et aux savoir-faire qui y sont liés. Nous voulons contribuer à les faire vivre et porter une cosmétique algérienne fière de ses racines.",
    },
  ],
} as const;

// Point 3 is missing from the brand book (it jumps from 2 to 4). Ask the client.
export const empreinte = {
  title: "NOTRE EMPREINTE",
  items: [
    {
      n: "1",
      title: "LE FIGUIER DE BARBARIE, SIGNATURE DE CACTUVIA",
      body: "Le figuier de Barbarie, emblématique de notre culture, présent dans les gestes de beauté transmis par nos grand-mères et riche en bienfaits, est au cœur de nos soins, sous différentes formes : extrait brut, poudre et huile de pépins.",
    },
    {
      n: "2",
      title: "PLANTES EMBLÉMATIQUES, FORMULATIONS SIMPLIFIÉES",
      body: "Notre choix s’étend à des plantes emblématiques de notre patrimoine : ortie, romarin, ail, nila, huile d’olive…, les développer en formules simplifiées, dans le respect de leur authenticité, pour en préserver les bienfaits et perpétuer les gestes qui nous ont été transmis.",
    },
    {
      n: "4",
      title: "UNE COSMÉTIQUE ACCESSIBLE",
      body: "Nous veillons à proposer des soins à la fois abordables et de qualité, afin que nos produits soient accessible au plus grand nombre, avec un réseau de partenaires qui s’étend progressivement en Algérie et à l’international.",
    },
    {
      n: "5",
      title: "PARTAGER LE NATUREL",
      body: "plus de 80 expositions et foires réalisées en Algérie comme à l’étranger. Nous souhaitons ainsi partager une autre manière de prendre soin de soi, fondée sur la connaissance des plantes et l’attention portée à sa santé.",
    },
  ],
};

// export const partenaires = {
//   title: "NOS PARTENAIRES",
//   items: [
//     {
//       name: "PIERRE CASTEL",
//       image: "castel",
//       body: [
//         "Le Prix Pierre Castel a marqué une étape importante dans le développement de Cactuvia. Au-delà de la distinction elle-même, cette reconnaissance a renforcé la visibilité et la crédibilité de notre marque auprès de nos clients, partenaires et de l’écosystème entrepreneurial.",
//         "Le soutien financier reçu, suite au prix remporté, nous a permis de réinvestir dans le développement de Cactuvia, notamment dans l’amélioration de nos produits, de nos équipements et de notre image de marque.",
//         "Mais l’expérience ne s’est pas limitée à cet accompagnement. Elle nous a ouvert les portes de nouveaux événements, salons professionnels et rencontres avec des entrepreneurs, des experts et des partenaires potentiels. Ces occasions nous ont permis d’élargir notre réseau, de faire connaître Cactuvia et de présenter notre démarche à un public plus large.",
//         "Surtout, cette expérience a renforcé une conviction : notre vision d’une cosmétique algérienne, naturelle, inspirée de nos rituels et éclairée par la science, a sa place et peut trouver son écho bien au-delà de notre territoire.",
//       ],
//     },
//     {
//       name: "PNUD",
//       image: "pnud",
//       body: [
//         "Notre expérience avec le Programme des Nations Unies pour le développement (PNUD) nous a permis d’aller plus loin dans notre réflexion sur ce que signifie développer Cactuvia de manière responsable.",
//         "Cet accompagnement nous a aidés à mieux intégrer les dimensions sociale et environnementale dans notre façon de penser l’entreprise : mesurer notre impact, structurer nos actions et réfléchir à la manière dont notre développement peut contribuer à préserver les ressources naturelles, valoriser notre patrimoine végétal et créer de la valeur pour notre communauté.",
//         "Les échanges avec d’autres entrepreneurs, des experts et des acteurs du développement ont également enrichi notre vision et nous ont permis d’acquérir de nouvelles compétences.",
//         "Cette expérience nous a surtout rappelé qu’une entreprise ne se construit pas uniquement autour de sa performance économique. Elle laisse aussi une empreinte sur son territoire, sur les personnes et sur la nature qui l’entoure.",
//         "C’est une réflexion qui accompagne aujourd’hui le développement de Cactuvia et la manière dont nous faisons grandir la marque.",
//       ],
//     },
//   ],
// };

export const vision = {
  title: "NOTRE VISION",
  body: [
    "Nous voudrons faire de Cactuvia une référence de la cosmétique naturelle en Algérie et, à terme, une marque reconnue à l'international pour la qualité, la pureté et l'efficacité de ses produits.",
    "Nous aspirons à devenir la première marque algérienne proposant des cosmétiques purs, sains et simples, inspirés des rituels de beauté kabyles et développés grâce à une approche scientifique rigoureuse.",
    "Notre ambition est de démontrer qu'il est possible de concilier tradition, innovation, santé et respect de l'environnement.",
    "Nous souhaitons rendre nos produits accessibles à tous les consommateurs algériens en assurant leur disponibilité sur l'ensemble du territoire national grâce à un réseau de distribution solide et des partenariats durables.",
    "À plus long terme, notre objectif est de faire rayonner le patrimoine végétal algérien au-delà de nos frontières en exportant nos produits vers les marchés européens.",
    "À travers Cactuvia, nous voulons faire découvrir au monde les richesses des plantes emblématiques de la Kabylie, telles que le cactus, le romarin, l'ortie ou encore l'huile de pépins de figue de Barbarie, tout en valorisant les rituels de beauté ancestraux transmis par nos grands-mères.",
  ],
};

export type GammeId = "visage" | "cheveux" | "corps" | "savons";

export const gammes: Record<
  GammeId,
  { title: string; image: string; body: string[] }
> = {
  visage: {
    title: "GAMME VISAGE",
    image: "visage",
    body: [
      "Cactuvia propose une gamme de soins visage anti-âge et revitalisante, développée autour de deux ingrédients emblématiques de notre terroir : le gel de cactus et l'huile de pépins de figue de Barbarie, reconnus pour leurs propriétés hydratantes, antioxydantes, apaisantes et régénérantes.",
      "Fidèle à la philosophie de la marque, cette gamme se distingue par des formulations pures, simples et respectueuses de la peau. Nous privilégions des ingrédients naturels soigneusement sélectionnés et évitons les substances controversées afin d'offrir des soins sûrs, efficaces et adaptés à un usage quotidien. Notre objectif n'est pas de masquer la beauté naturelle de la peau, mais de l'aider à retrouver son équilibre, son éclat, son hydratation et sa luminosité.",
    ],
  },
  cheveux: {
    title: "GAMME CHEVEUX",
    image: "cheveux",
    body: [
      "La gamme capillaire Cactuvia a été conçue pour permettre à chacun de retrouver des cheveux forts, brillants et en pleine santé, comme ceux de notre enfance. Inspirée des rituels capillaires berbères et enrichie par les connaissances scientifiques actuelles, elle met à l'honneur des plantes emblématiques de la Kabylie telles que le cactus, le romarin et l'ortie, reconnues depuis des générations pour leurs nombreux bienfaits sur les cheveux et le cuir chevelu.",
      "Grâce à cette routine complète, Cactuvia accompagne les personnes souhaitant retrouver des cheveux naturellement forts, brillants et en bonne santé, tout en faisant revivre les rituels capillaires berbères transmis de génération en génération et en valorisant les plantes emblématiques de la Kabylie.",
    ],
  },
  corps: {
    title: "GAMME CORPS",
    image: "corps",
    body: [
      "En complément de ses gammes visage et cheveux, Cactuvia propose une sélection de soins formulés selon la même philosophie : des compositions simples, naturelles, efficaces et respectueuses de la santé.",
      "À travers l'ensemble de ses produits, Cactuvia poursuit la même ambition : offrir des soins inspirés des rituels de beauté berbères, élaborés à partir de plantes emblématiques de la Kabylie et développés selon une approche scientifique afin de proposer des cosmétiques purs, sains, simples et respectueux de la santé et de l'environnement.",
    ],
  },
  savons: {
    title: "GAMME SAVONS",
    image: "savons",
    body: [
      "Nous proposons une sélection de savons naturels formulés à partir d’ingrédients végétaux soigneusement sélectionnés. Doux et respectueux de la peau, ils associent les bienfaits des plantes emblématiques de notre terroir à des formules simples et efficaces pour nettoyer, purifier et prendre soin de la peau au quotidien.",
    ],
  },
};

export const contact = {
  address: "Société Cactuvia, cité 338, Bouira, Algérie",
  serviceLabel: "Service Client :",
  email: "cactuvia.officiel@gmail.com",
  phones: ["0 540 149 386", "0 559 599 119"],
  link: "linkt.ree/Cactuvia", // sic - probably linktr.ee/Cactuvia, to confirm
};
