<<<<<<< HEAD
# Cactuvia - boutique en ligne

Next.js 15 (App Router) · React 19 · Tailwind CSS 4. Aucune librairie d'UI ni d'animation.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Ce qui est livré

| Route                                           | Rendu               | Contenu                                                                                                                                                                         |
| ----------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                             | statique            | Hero « la maison » (arches, calligraphie, sceau tournant, soin mis en avant), bandeau des gammes, rituel produit par produit au scroll, gammes, philosophie, sélection, valeurs |
| `/boutique`, `/boutique/[gamme]`                | statique (5 pages)  | Catalogue filtré par gamme, filtres = liens (0 JS)                                                                                                                              |
| `/produits/[slug]`                              | statique (21 pages) | Fiche complète (actifs, bienfaits, INCI, specs, précautions visibles), JSON-LD                                                                                                  |
| `/commande`                                     | client              | Commande en 3 étapes, paiement à la livraison (mock)                                                                                                                            |
| `/cgv`, `/mentions-legales`, `/confidentialite` | statique            | Squelettes juridiques à compléter (`[ ]`)                                                                                                                                       |

## Règles respectées

- **Textes** : tous extraits du brand book (`src/data/brand.ts`, `src/data/products.json`). Seuls les libellés d'interface (« Ajouter au panier », « Commander »…) et les pages légales ne viennent pas du PDF.
- **Couleurs** : 5 tokens dans `globals.css` (`violet`, `vert`, `sauge`, `orange`, `creme`). La palette Tailwind par défaut est supprimée (`--color-*: initial`) : impossible d'utiliser une autre couleur par erreur. Les photos d'ingrédients sont passées en duotone violet.
- **Poids** : 1 seul runtime d'animation (`Motion.tsx`, ~1,5 Ko) = 1 IntersectionObserver + 1 écouteur de scroll + 1 écouteur pointeur pour tout le site. Le reste en CSS (transitions, `@property`, scroll-timeline, `@starting-style`). Panier = store de 40 lignes (`useSyncExternalStore`), tiroir = `<dialog>` natif, accordéons = `<details>` natifs.
- **Accessibilité** : `prefers-reduced-motion` respecté partout, slides inactives en `inert`, lien d'évitement, libellés ARIA.

## Logique « mock → base de données »

Le front ne lit jamais le JSON directement : tout passe par `src/lib/products.ts`. Quand la BDD arrive, **seul ce fichier change**. Prix et stocks sont des valeurs **fictives** (le PDF n'en contient pas).

### Schéma proposé (PostgreSQL + Drizzle)

```
gammes          id, slug, titre, texte
products        id, slug, gamme_id, nom, description, utilisations, application, inci,
                conservation, contenance, prix_da (int, TTC), stock, origine_pct,
                actif (bool), created_at, updated_at
product_actifs  id, product_id, nom, texte, ordre
product_items   id, product_id, type ('bienfait'|'precaution'), texte, ordre
product_images  id, product_id, kind ('card'|'cut'|'bg'), url, w, h
wilayas         code (1-58), nom
delivery_rates  wilaya_code, mode ('domicile'|'bureau'), prix_da
customers       id, nom, telephone, created_at            ← minimum nécessaire (18-07 art. 9)
orders          id, ref, customer_id, wilaya_code, commune, adresse, mode, note,
                sous_total, frais_livraison, total, statut, cgv_version, created_at
order_items     order_id, product_id, nom_snapshot, prix_snapshot, qty
consents        id, customer_id, order_id, finalite, texte_version, accepte_le, ip_hash
admins          id, email, password_hash, role, totp_secret
audit_log       id, admin_id, action, cible, avant, apres, created_at
```

Snapshots de prix/nom dans `order_items` : la commande reste juste même si le produit change (preuve, art. 22 loi 18-05).

## Points à faire valider par le client

**Coquilles / incohérences du PDF reprises telles quelles** (à corriger à la source) :

- Gommage : « Contenance : Naturel de cactus » (au lieu d'un volume).
- Shampoing solide : INCI et spécifications (liquide visqueux, 250 ml) qui ne correspondent pas à un shampoing solide.
- Soin capillaire : la description commence par « Le Shampoing au Romarin ».
- Fautes : « recomandé », « endoctriniens », « Adapté au femmes », « accessible au plus grand nombre » (sans s), « Maintenient »…
- Lien « linkt.ree/Cactuvia » (probablement linktr.ee).

**Polices** : Kalissa (calligraphie) et Avenir sont des polices commerciales. Les mots en Kalissa sont repris en SVG depuis le PDF ; pour écrire de nouveaux textes en Kalissa, il faut une licence web.
=======

>>>>>>> 7eb79037931cf724d43ef73fb79be7251218ce51
