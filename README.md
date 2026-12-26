<p align="center">
  <img src="./public/brand/logo.svg" alt="Cactuvia - soins naturels" width="230" />
</p>

<p align="center">
  <strong>INSPIRÉE DE NOS TRADITIONS · ISSUE DE LA NATURE</strong>
  <br />
  <em>Revenir à l’essentiel.</em>
</p>

<p align="center">
  <img
    src="./public/images/site/hero.webp"
    alt="Un soin Cactuvia au cœur d’un paysage inspiré de la Kabylie"
    width="100%"
  />
</p>

<h1 align="center">La beauté d’ici, dans sa simplicité.</h1>

<p align="center">
  Une marque algérienne de cosmétiques inspirée par la Kabylie, la richesse des
  plantes locales et les gestes de beauté transmis au fil des générations.
</p>

---

## Une histoire enracinée

Cactuvia puise son inspiration dans un lien profond avec la nature algérienne
et son patrimoine végétal. Au cœur de cet univers : le figuier de Barbarie,
plante emblématique de la région, accompagné d’autres plantes qui font partie
des traditions de soin locales.

Cet héritage n’est pas regardé comme une chose figée. Il est une source
d’inspiration vivante, que Cactuvia fait dialoguer avec les connaissances et
les pratiques d’aujourd’hui.

## Revenir à l’essentiel

La philosophie de Cactuvia tient en quelques mots : **prendre soin avec
justesse**. La marque privilégie une approche simple et attentive, où la nature
inspire et où la science contribue à guider le travail autour des soins.

Cette vision s’exprime à travers des valeurs qui accompagnent l’univers de la
marque :

- **L’héritage**, comme source d’inspiration et de transmission.
- **La simplicité**, pour remettre l’essentiel au cœur du rituel.
- **Le respect**, de la peau, des plantes et de l’environnement.
- **La proximité**, avec une cosmétique pensée ici et pour le quotidien.

## Des rituels, des envies, des gammes

Les collections Cactuvia invitent à composer une routine selon ses envies :

| Gamme       | Son univers                                                              |
| ----------- | ------------------------------------------------------------------------ |
| **Visage**  | Des soins inspirés par le figuier de Barbarie et les plantes du terroir. |
| **Cheveux** | Des rituels capillaires nourris par les traditions végétales de Kabylie. |
| **Corps**   | Des essentiels de soin dans l’esprit de simplicité de la marque.         |
| **Savons**  | Une sélection pour retrouver le plaisir des gestes simples.              |

<table>
  <tr>
    <td align="center">
      <img src="./public/images/site/philosophie.webp" alt="Un soin Cactuvia présenté dans un décor épuré" width="220" />
    </td>
    <td align="center">
      <img src="./public/images/site/hydrolat-scene.webp" alt="Un hydrolat Cactuvia accompagné de fleurs" width="220" />
    </td>
    <td align="center">
      <img src="./public/images/site/savons.webp" alt="Un savon Cactuvia au bord de l’eau" width="220" />
    </td>
  </tr>
</table>

## Le projet

Ce site est la vitrine numérique de Cactuvia : un lieu pour entrer dans
l’univers de la marque, parcourir ses gammes, découvrir les détails des soins
et passer commande en ligne. Il met en valeur une cosmétique algérienne
inspirée de ses paysages, de ses plantes et de ses traditions.

L’expérience réunit un catalogue organisé par gammes, des fiches pour présenter
les soins et un parcours d’achat en ligne adapté aux appareils mobiles comme aux
ordinateurs.

### Quelques repères techniques

| Domaine             | Technologies            |
| ------------------- | ----------------------- |
| Application web     | Next.js, React          |
| Langage             | TypeScript              |
| Styles              | Tailwind CSS            |
| Données             | PostgreSQL, Drizzle ORM |
| Validation          | Zod                     |
| Authentification    | Better Auth             |
| Traitement d’images | Sharp                   |

Les versions ne sont volontairement pas figées dans ce document : les
manifestes du projet font référence pour connaître les versions installées.

### Architecture simplifiée

```mermaid
flowchart LR
  visitor[Visiteurs] --> shop[Boutique web]
  team[Équipe de gestion] --> admin[Espace de gestion]
  shop --> app[Application web]
  admin --> app
  app --> catalog[Catalogue et fiches produit]
  app --> checkout[Panier et commandes]
  app --> data[Accès aux données · Drizzle ORM]
  data --> database[(PostgreSQL)]
```

Le parcours public et l’espace de gestion partagent l’application, tout en
répondant à des usages différents : découvrir les soins et commander côté
boutique, gérer le catalogue et les commandes côté équipe.

### Fonctionnalités principales

- Parcours du catalogue par gammes et fiches détaillées pour les soins.
- Panier et commande en ligne avec choix parmi les modes de livraison proposés.
- Outils de gestion pour le catalogue, les stocks, les commandes et les tarifs
  de livraison.
- Contenus et visuels pensés pour une expérience adaptée aux écrans mobiles et
  aux ordinateurs.

### Repères dans le dépôt

| Dossier           | Rôle                                                       |
| ----------------- | ---------------------------------------------------------- |
| `src/app/`        | Pages et parcours de la boutique et de l’espace de gestion |
| `src/components/` | Composants d’interface réutilisables                       |
| `src/data/`       | Textes de marque et données de référence                   |
| `src/db/`         | Modèles de données et accès à la base                      |
| `src/lib/`        | Fonctions liées au catalogue, au panier et aux commandes   |
| `public/`         | Logo, photographies et autres ressources visuelles         |
| `drizzle/`        | Historique des migrations de base de données               |

## Lancer le projet en local

### Prérequis

- Node.js et npm
- Une base PostgreSQL locale réservée au développement

### Installation

1. Installer les dépendances :

   ```sh
   npm install
   ```

2. Créer un fichier local `.env.local` à la racine du projet. Exemple à adapter
   avec **des valeurs de développement uniquement** :

   ```dotenv
   DATABASE_URL=postgresql://LOCAL_USER:LOCAL_PASSWORD@localhost:5432/CACTUVIA_LOCAL
   BETTER_AUTH_SECRET=replace-with-a-private-random-secret
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ALLOW_INDEXING=false
   ```

3. Créer les tables et charger les données de démonstration :

   ```sh
   npm run db:migrate
   npm run seed
   npm run seed:delivery
   ```

4. Démarrer le site :

   ```sh
   npm run dev
   ```

Le site de développement est alors disponible sur `http://localhost:3000`.
Les scripts de migration et de seed doivent viser une base locale ou de test,
jamais la base de production.

### Commandes utiles

| Commande                | Utilisation                                             |
| ----------------------- | ------------------------------------------------------- |
| `npm run dev`           | Démarrer le serveur de développement                    |
| `npm run build`         | Vérifier et construire l’application pour la production |
| `npm run start`         | Servir une construction déjà générée                    |
| `npm run typecheck`     | Vérifier les types TypeScript                           |
| `npm run db:generate`   | Générer une migration après un changement de modèle     |
| `npm run db:migrate`    | Appliquer les migrations à la base configurée           |
| `npm run seed`          | Charger le catalogue initial                            |
| `npm run seed:delivery` | Charger les tarifs de livraison de démonstration        |

Les migrations sont appliquées explicitement : elles ne sont pas exécutées
automatiquement pendant la construction de l’application.

## Contribuer

Les idées, signalements de bugs et contributions sont les bienvenus.

1. Pour une évolution importante, ouvre d’abord une issue afin de discuter de
   l’objectif.
2. Propose une modification ciblée et explique le changement visible pour les
   utilisateurs.
3. Pour une modification d’interface, joins une capture d’écran sans données
   privées.
4. Avant de proposer une pull request, lance :

   ```sh
   npm run typecheck
   npm run build
   ```

5. N’ajoute jamais de fichier `.env.local`, de secret, d’identifiant, de
   commande réelle, de donnée client ou de capture contenant des informations
   personnelles. Utilise des valeurs fictives pour les exemples.

Le dépôt ne contient pas encore de fichier de licence. Les contributions sont
invitées, mais les droits de réutilisation du code et des visuels en dehors du
projet restent à clarifier avec les mainteneurs.

<p align="center">
  <strong>Cactuvia - revenir à l’essentiel, naturellement.</strong>
</p>
