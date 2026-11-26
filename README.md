# WebCVPlus – Site CV « Console de pilotage »

Site CV de Harald Barske, en Next.js (App Router, TypeScript, sans dépendance de style).
Cinq modules : Accueil, Profil, Expérience, Compétences, Contact.

## Modifier le contenu

Tout le texte du site (expériences, compétences, certifications, liens, e-mail) se trouve dans
**`data/profile.ts`**. Modifiez ce fichier, envoyez sur GitHub, et Vercel republie le site.

Le style suit la charte « Console de pilotage » : toutes les couleurs et effets sont dans `app/globals.css`.

## 1. Envoyer le projet sur GitHub (une seule fois)

Dans un terminal, depuis ce dossier :

```bash
git init
git add .
git commit -m "Premier envoi du site CV"
git branch -M main
git remote add origin https://github.com/hbarske/WebCVPlus.git
git push -u origin main
```

Si GitHub refuse l'envoi parce que le dépôt contient déjà un fichier (README ou licence créés sur le site) :

```bash
git pull origin main --allow-unrelated-histories --no-edit
git push -u origin main
```

## 2. Publier avec Vercel (une seule fois)

1. Sur vercel.com, **Continue with GitHub**.
2. **Add New → Project**, choisissez **WebCVPlus**, puis **Import**.
3. Laissez les réglages détectés (Next.js) et cliquez sur **Deploy**.
4. Le site est en ligne à l'adresse affichée (par exemple `webcvplus.vercel.app`).

Facultatif : dans **Settings → Environment Variables**, ajoutez `NEXT_PUBLIC_SITE_URL` avec l'adresse
finale du site (par exemple votre nom de domaine). Elle sert au référencement (sitemap, liens de partage).

## 3. Mettre à jour le site

```bash
git add .
git commit -m "Mise à jour du contenu"
git push
```

Vercel republie automatiquement à chaque envoi.

## Tester en local (facultatif)

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000.

## Structure

```
app/            pages (accueil, profil, experience, competences, contact), mise en page, styles
components/     menu cockpit, fenêtre de l'accueil, hublots, planète Terre, télémétrie…
data/profile.ts contenu du CV
```
