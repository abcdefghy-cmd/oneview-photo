# Déploiement OneView Photo sur Vercel

## Prérequis

- Compte [Vercel](https://vercel.com)
- Projet relié à un dépôt Git (GitHub, GitLab, Bitbucket)

## Déploiement

1. **Importer le projet**
   - Sur [vercel.com](https://vercel.com) : **Add New** → **Project**
   - Importer le dépôt contenant OneView Photo
   - Vercel détecte **Next.js** via `package.json` et `next.config.ts`

2. **Build**
   - **Framework Preset** : Next.js
   - **Build Command** : `next build` (par défaut)
   - **Output Directory** : laissé par défaut (Next.js gère)
   - **Install Command** : `npm install` (par défaut)

3. **Variables d'environnement** (optionnel)
   - **Settings** → **Environment Variables**
   - Ajouter si besoin :

   | Variable | Description | Exemple |
   |----------|-------------|--------|
   | `UPLOAD_SERVICE_URL` | URL du service d’upload | `https://0x0.st` |
   | `UPLOAD_USER_AGENT` | User-Agent pour l’upload | `OneViewPhoto/1.0 (https://votre-app.vercel.app)` |
   | `NEXT_PUBLIC_APP_URL` | URL publique de l’app (optionnel) | `https://oneview.vercel.app` |

4. **Déployer**
   - **Deploy** : le build et le déploiement se lancent automatiquement.
   - Après le déploiement :
     - **/** → redirige vers `/index.html` (app principale)
     - **/view** → redirige vers `/view.html` (visionneuse de lien partagé)
     - **/api/upload** → route API d’upload (proxy vers 0x0.st + récupération du token)

## Routes

| Chemin | Rôle |
|--------|------|
| `/` | Redirection vers l’app (`/index.html`) |
| `/index.html` | Page principale (sélection photo, durée, partage) |
| `/view` | Redirection vers la visionneuse |
| `/view.html` | Visionneuse (lien partagé, affichage temporaire) |
| `/api/upload` | **POST** : envoi d’un fichier, upload vers 0x0.st, retour `{ url, token }` |

## Comportement en production

- **Upload** : le client appelle d’abord **`/api/upload`** (même origine). L’API envoie le fichier à 0x0.st et renvoie **url** + **X-Token** (pour suppression après vision). Si `/api/upload` échoue (ex. 404 en local), le client bascule sur un upload direct vers 0x0.st.
- **Sécurité** : en-têtes définis dans `vercel.json` (X-Content-Type-Options, X-Frame-Options, Referrer-Policy).

## Développement local

```bash
npm install
cp .env.example .env.local   # optionnel
npm run dev
```

- App : **http://localhost:3000/** (redirige vers `/index.html`)
- En local, `/api/upload` utilise les variables de `.env.local` si présentes.

## Fichiers concernés

- `vercel.json` : en-têtes HTTP, config projet
- `next.config.ts` : redirections `/` → `/index.html`, `/view` → `/view.html`
- `src/app/api/upload/route.ts` : route API d’upload
- `public/index.html`, `public/view.html` : app et visionneuse servis en statique
