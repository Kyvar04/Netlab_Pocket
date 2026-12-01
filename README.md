# NetLab Pocket

**Le laboratoire réseau qui tient dans ta poche.**

NetLab Pocket est une PWA pédagogique pour étudiants et débutants en administration systèmes et réseaux. Elle répond à un besoin précis : calculer un sous-réseau IPv4, garder les traces de ses travaux pratiques et suivre une démarche de diagnostic sans dépendre d'une connexion.

## Fonctionnalités
- Calcul IPv4/CIDR : adresse réseau, masque, wildcard, broadcast, première/dernière adresse et nombre d'adresses utilisables.
- Découpage en sous-réseaux de taille égale.
- Carnet de TP : création, modification et suppression de notes.
- Export CSV, sauvegarde JSON et import JSON.
- Checklist de diagnostic réseau.
- Mémo de notions et commandes de base.
- Interface mobile et fonctionnement hors ligne après premier chargement.

## Arborescence
```text
NetLab-Pocket/
├── index.html
├── manifest.json
├── sw.js
├── README.md
├── LICENSE
├── VERSION
├── assets/
│   ├── icon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── icon-maskable-512.png
│   └── topologie-lan.svg
└── docs/
    ├── GUIDE-UTILISATEUR.md
    ├── ARCHITECTURE.md
    └── TESTS-MANUELS.md
```

## Tester localement
Un Service Worker nécessite HTTPS ou localhost. Dans le dossier du projet :
```bash
python -m http.server 8000
```
Puis ouvrir `http://localhost:8000`.

## Publier avec GitHub Pages
1. Créer un dépôt GitHub (par exemple `netlab-pocket`).
2. Envoyer tout le contenu du dossier à la racine du dépôt, en gardant les dossiers `assets/` et `docs/`.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**, branche `main`, dossier `/ (root)`.
4. Ouvrir l'URL HTTPS publiée sur Android avec Chrome.

## Installer et convertir en APK
Ouvrir d'abord la PWA publiée en HTTPS avec Chrome, attendre le chargement, puis utiliser **Installer l'application** ou **Ajouter à l'écran d'accueil**. Pour obtenir un APK, fournir ensuite l'URL HTTPS à un outil d'emballage PWA comme PWABuilder et suivre son processus Android. Une PWA installée n'est pas, à elle seule, un fichier APK.

## Données
Les notes et la checklist sont stockées dans le localStorage du navigateur. Il n'y a pas de compte ni de synchronisation distante. Les données ne sont pas garanties si les données du navigateur sont effacées : exporter régulièrement une sauvegarde JSON. Ne pas enregistrer de mots de passe ni de secrets.

## Mise à jour
Après chaque publication, incrémenter `CACHE_NAME` dans `sw.js` (ex. `netlab-pocket-v1` vers `netlab-pocket-v2`). Le Service Worker ne supprime que les caches dont le nom commence par `netlab-pocket-`.

## Limites
Le découpage affiche au maximum les 128 premiers sous-réseaux. Le diagnostic est une checklist pédagogique, pas un scanner réseau. Les tests listés dans `docs/TESTS-MANUELS.md` sont un plan de recette, pas une preuve qu'ils ont déjà été exécutés sur tous les appareils.

## Licence
MIT — voir `LICENSE`.
