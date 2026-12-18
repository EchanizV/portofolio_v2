# Portfolio de Valentin Echaniz

Site personnel en français réalisé avec Next.js 16 (App Router), React 19 et TypeScript. La page est prégénérée à la compilation. Les images, les icônes et la police Inter sont servies par le site.

## Lancer le projet

Utiliser Node.js 22 ou 24 avec npm. Dans le dossier qui contient `package.json`, exécuter les commandes suivantes.

```sh
npm ci
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). Aucune clé d’API ou base de données à configurer.

## Personnaliser le portfolio

- Modifier le profil, les coordonnées, la biographie, les projets et les compétences dans `portfolio.ts`. Un projet peut comporter un lien `source` vers un dépôt public.
- Remplacer les illustrations dans `public/images/`. Garder un fond transparent et un format carré pour l’avatar. Les visuels actuels ont été générés pour illustrer les thèmes des projets.
- Changer les couleurs ou les espacements dans `app/globals.css`. Le site s’ouvre en thème clair et mémorise le thème choisi dans le navigateur.
- Actualiser le visuel de partage dans `app/opengraph-image.jpg` (1 200 × 630 pixels) et son texte alternatif dans `app/opengraph-image.alt.txt` après un changement de nom ou de métier.
- Le contact utilise un lien e-mail et un bouton de copie. L’horloge affiche l’heure du fuseau Europe/Paris.

## Vérifier la version de production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Déployer sur Vercel

1. Placer le contenu du dossier dans un dépôt Git, avec `package.json` à sa racine.
2. Sur [Vercel](https://vercel.com/new), importer le dépôt et conserver le préréglage Next.js. Pour un dépôt qui contient plusieurs projets, choisir le dossier du portfolio comme répertoire racine.
3. Laisser les paramètres de compilation et de sortie par défaut, puis sélectionner **Deploy**.
4. Vérifier la nouvelle adresse Vercel avant de rattacher un domaine existant dans les paramètres du projet.

Il est aussi possible de déployer directement depuis le dossier du projet avec la [CLI Vercel](https://vercel.com/docs/cli). La commande `npx vercel` crée un aperçu et `npx vercel --prod` publie la version de production.
