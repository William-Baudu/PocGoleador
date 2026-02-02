# Goleador POC - Quiz Football

POC de démonstration pour l'application Goleador, un quiz football multijoueur.

## Fonctionnalités

- **Mode Solo**: 10 questions avec timer de 15 secondes
- **Mode Duel**: Affrontement 1v1 en temps réel
- Design moderne et responsive
- Animations fluides

## Stack Technique

- **Next.js 14** - Framework React
- **Supabase** - Realtime pour le mode duel
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations

## Déploiement sur Vercel

### 1. Créer un projet Supabase (gratuit)

1. Aller sur [supabase.com](https://supabase.com)
2. Créer un nouveau projet
3. Récupérer l'URL et la clé anon dans **Settings > API**

### 2. Déployer sur Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/VOTRE_USERNAME/goleador-poc)

Ou manuellement:

1. Pusher le code sur GitHub
2. Aller sur [vercel.com](https://vercel.com)
3. Importer le repository
4. Configurer les variables d'environnement:
   - `NEXT_PUBLIC_SUPABASE_URL`: URL de votre projet Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Clé anon Supabase

### 3. Déployer

Vercel détectera automatiquement Next.js et déploiera le projet.

## Développement Local

```bash
# Installation des dépendances
npm install

# Copier les variables d'environnement
cp .env.example .env.local
# Éditer .env.local avec vos clés Supabase

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Structure du Projet

```
poc/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Accueil
│   │   ├── solo/page.tsx     # Mode solo
│   │   └── duel/
│   │       ├── page.tsx      # Lobby duel
│   │       └── [roomId]/     # Partie en cours
│   ├── components/
│   │   ├── QuestionCard.tsx
│   │   ├── Timer.tsx
│   │   ├── ScoreBoard.tsx
│   │   └── WaitingRoom.tsx
│   ├── hooks/
│   │   └── useRealtimeDuel.ts
│   └── lib/
│       ├── questions.ts
│       ├── supabase.ts
│       └── utils.ts
└── public/
```

## Personnalisation

### Ajouter des questions

Éditer `src/lib/questions.ts`:

```typescript
export const questions: Question[] = [
  {
    id: 1,
    question: "Votre question ?",
    answers: ["Réponse A", "Réponse B", "Réponse C", "Réponse D"],
    correctAnswer: 0, // Index de la bonne réponse (0 = A)
    difficulty: 1,
    theme: "Thème",
  },
  // ...
];
```

### Modifier le thème

Les couleurs sont dans `tailwind.config.ts`:
- `primary`: Vert (couleur principale)
- `gold`: Or (accents)
- `dark`: Fond sombre

## Licence

POC de démonstration - Projet Goleador
