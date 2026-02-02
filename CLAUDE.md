# CLAUDE.md - Guide de Développement Goleador

## Vue d'ensemble du projet

**Goleador** est une application mobile de quiz football multijoueur. L'objectif est de créer une expérience de jeu compétitive avec plusieurs modes de jeu, un système de classement national et une interface d'administration complète.

## Stack Technique

### Backend
- **Framework**: Spring Boot 3.x (Java 21)
- **Base de données**: PostgreSQL
- **Cache**: Redis (pour sessions, classements temps réel)
- **WebSocket**: Spring WebSocket (pour le temps réel multijoueur)
- **Authentification**: JWT + OAuth2 (Google, Apple Sign-In)
- **Documentation API**: OpenAPI/Swagger

### Frontend Mobile
- **Framework**: React Native (Expo) - pour iOS et Android
- **State Management**: Zustand ou Redux Toolkit
- **Navigation**: React Navigation
- **WebSocket Client**: socket.io-client

### Interface Admin
- **Framework**: Next.js 14 (App Router)
- **UI**: Tailwind CSS + shadcn/ui
- **State**: TanStack Query (React Query)

### POC (Démonstration)
- **Framework**: Next.js
- **Hébergement**: Vercel (gratuit)
- **But**: Démontrer le concept avec un quiz simple

---

## Modes de Jeu - Spécifications Détaillées

### 1. Mode Carrière (Solo)

#### Phase 1: L'Échauffement
- Questions pour acquérir des points
- Seuil minimum à atteindre pour débloquer la compétition
- Objectif: familiariser le joueur avec le jeu

#### Phase 2: Compétition Nationale
Progression à travers les divisions:
1. **National 2** (division de départ)
2. **National**
3. **Ligue 2**
4. **Ligue 1**
5. **Coupe Nationale**
6. **Coupe d'Europe**
7. **Coupe du Monde**

#### Super Finale
- Les 16 meilleurs joueurs du classement national
- Finale filmée (événement annuel)
- Prix: Titre de "Champion de France de Goleador" + récompense

### 2. Mode Duel (1v1)

#### Format: Tirs au But
- **10 Thèmes** disponibles
- **20 Questions** au total (10 par joueur)
- Chaque joueur choisit le thème pour son adversaire (stratégie)
- Mort subite en cas d'égalité

#### Scoring
- Points gagnés comptent pour le classement national
- Matchmaking contre amis ou adversaires aléatoires

### 3. Mode Multi-joueurs (jusqu'à 10 joueurs)

#### 1ère Mi-Temps
- **10 joueurs** au départ
- **11 questions** (valeurs: 1, 2, 3, 5 pts)
- Les **4 premiers** sont qualifiés

#### 2ème Mi-Temps
- **4 joueurs** restants
- **11 questions** de rapidité
- Les **2 premiers** sont qualifiés

#### Tirs au But (Finale)
- **2 finalistes**
- **10 thèmes / 10 questions**

#### Prime de Match
- **3 questions difficiles** pour bonifier le score du gagnant
- Points comptent pour classement national
- Chance de participer au jeu télévisé annuel

### 4. Mode Championnat (Entre Amis)

#### Fonctionnement
- Création de ligues privées entre amis
- Questionnaire de **20 questions** chaque vendredi
- Classement tout au long de la saison (septembre - juin)

#### Scoring
- Points hebdomadaires
- Bonus pour le meilleur de la semaine
- Classement annuel
- Enjeu: "le dernier paye la 3e mi-temps"

---

## Architecture de la Base de Données

### Entités Principales

```
User
├── id (UUID)
├── email
├── username
├── password_hash
├── avatar_url
├── total_points
├── current_division
├── created_at
└── updated_at

Question
├── id (UUID)
├── content
├── theme_id (FK)
├── difficulty (1-5)
├── points_value
├── image_url (nullable)
├── created_at
└── is_active

Answer
├── id (UUID)
├── question_id (FK)
├── content
├── is_correct
└── order

Theme
├── id (UUID)
├── name
├── icon_url
├── description
└── is_active

Division
├── id (UUID)
├── name
├── rank (1-7)
├── min_points
└── max_points

Match
├── id (UUID)
├── mode (CAREER, DUEL, MULTIPLAYER, CHAMPIONSHIP)
├── status (PENDING, IN_PROGRESS, FINISHED)
├── created_at
├── finished_at
└── winner_id (FK nullable)

MatchParticipant
├── id (UUID)
├── match_id (FK)
├── user_id (FK)
├── score
├── position
└── joined_at

Championship
├── id (UUID)
├── name
├── owner_id (FK)
├── start_date
├── end_date
├── is_active
└── invite_code

ChampionshipParticipant
├── id (UUID)
├── championship_id (FK)
├── user_id (FK)
├── total_points
├── weekly_bonus
└── rank

WeeklyQuiz
├── id (UUID)
├── championship_id (FK)
├── week_number
├── available_from
├── available_until
└── is_active

NationalRanking
├── id (UUID)
├── user_id (FK)
├── season
├── total_points
├── rank
└── updated_at
```

---

## Structure des Modules Backend

```
goleador-backend/
├── src/main/java/com/goleador/
│   ├── GoleadorApplication.java
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   ├── WebSocketConfig.java
│   │   ├── RedisConfig.java
│   │   └── SwaggerConfig.java
│   ├── controller/
│   │   ├── AuthController.java
│   │   ├── UserController.java
│   │   ├── QuestionController.java
│   │   ├── MatchController.java
│   │   ├── ChampionshipController.java
│   │   ├── RankingController.java
│   │   └── admin/
│   │       ├── AdminQuestionController.java
│   │       ├── AdminUserController.java
│   │       └── AdminChampionshipController.java
│   ├── service/
│   │   ├── AuthService.java
│   │   ├── UserService.java
│   │   ├── QuestionService.java
│   │   ├── MatchService.java
│   │   ├── GameEngineService.java
│   │   ├── RankingService.java
│   │   └── ChampionshipService.java
│   ├── repository/
│   │   └── [JPA Repositories]
│   ├── entity/
│   │   └── [JPA Entities]
│   ├── dto/
│   │   └── [Request/Response DTOs]
│   ├── websocket/
│   │   ├── GameWebSocketHandler.java
│   │   └── MatchmakingWebSocketHandler.java
│   ├── security/
│   │   ├── JwtTokenProvider.java
│   │   └── JwtAuthenticationFilter.java
│   └── exception/
│       └── [Custom Exceptions]
├── src/main/resources/
│   ├── application.yml
│   ├── application-dev.yml
│   └── application-prod.yml
└── src/test/
    └── [Tests]
```

---

## API Endpoints Principaux

### Authentification
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/refresh
POST /api/auth/oauth/google
POST /api/auth/oauth/apple
```

### Utilisateur
```
GET  /api/users/me
PUT  /api/users/me
GET  /api/users/{id}/stats
GET  /api/users/{id}/history
```

### Questions & Quiz
```
GET  /api/questions/random?theme={id}&count={n}
GET  /api/themes
```

### Matchs
```
POST /api/matches/career/start
POST /api/matches/duel/create
POST /api/matches/duel/join/{code}
POST /api/matches/multiplayer/create
GET  /api/matches/{id}
POST /api/matches/{id}/answer
```

### Championnats
```
POST /api/championships
GET  /api/championships/my
POST /api/championships/{id}/join
GET  /api/championships/{id}/ranking
GET  /api/championships/{id}/weekly-quiz
POST /api/championships/{id}/weekly-quiz/submit
```

### Classements
```
GET /api/rankings/national
GET /api/rankings/national/division/{division}
GET /api/rankings/me
```

### Admin
```
# Questions
GET    /api/admin/questions
POST   /api/admin/questions
PUT    /api/admin/questions/{id}
DELETE /api/admin/questions/{id}
POST   /api/admin/questions/import (CSV/JSON)

# Users
GET    /api/admin/users
PUT    /api/admin/users/{id}
DELETE /api/admin/users/{id}
POST   /api/admin/users/{id}/ban

# Championnats
GET    /api/admin/championships
POST   /api/admin/championships
PUT    /api/admin/championships/{id}
DELETE /api/admin/championships/{id}

# Statistiques
GET    /api/admin/stats/dashboard
GET    /api/admin/stats/users
GET    /api/admin/stats/matches
```

---

## WebSocket Events

### Matchmaking
```
Client → Server: FIND_MATCH { mode, userId }
Server → Client: MATCH_FOUND { matchId, opponent }
Server → Client: MATCH_NOT_FOUND { }
```

### En jeu
```
Server → Client: QUESTION { questionId, content, answers, timeLimit }
Client → Server: ANSWER { questionId, answerId, responseTime }
Server → Client: RESULT { correct, points, opponentAnswer }
Server → Client: SCORE_UPDATE { scores }
Server → Client: MATCH_END { winner, finalScores }
```

---

## Commandes de Développement

### Backend
```bash
# Démarrer en dev
./mvnw spring-boot:run -Dspring.profiles.active=dev

# Build
./mvnw clean package

# Tests
./mvnw test

# Docker
docker-compose up -d
```

### Mobile (React Native)
```bash
# Installation
npm install

# iOS
npx expo run:ios

# Android
npx expo run:android

# Dev avec Expo Go
npx expo start
```

### Admin (Next.js)
```bash
# Dev
npm run dev

# Build
npm run build

# Start prod
npm start
```

---

## Variables d'Environnement

### Backend (.env)
```
DATABASE_URL=postgresql://user:pass@localhost:5432/goleador
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
JWT_EXPIRATION=86400000
GOOGLE_CLIENT_ID=xxx
APPLE_CLIENT_ID=xxx
```

### Mobile (.env)
```
API_URL=https://api.goleador.app
WS_URL=wss://api.goleador.app/ws
```

### Admin (.env.local)
```
NEXT_PUBLIC_API_URL=https://api.goleador.app
```

---

## Conventions de Code

### Backend (Java)
- Nommage: camelCase pour variables/méthodes, PascalCase pour classes
- Packages: com.goleador.[module]
- DTOs: suffixe Request/Response
- Tests: suffixe Test

### Frontend (TypeScript)
- Nommage: camelCase pour variables/fonctions, PascalCase pour composants
- Fichiers composants: PascalCase.tsx
- Hooks: use[Name].ts
- Types: types.ts dans chaque module

---

## Notes Importantes

1. **Sécurité**: Toujours valider les entrées côté serveur, ne jamais faire confiance au client
2. **Performance**: Utiliser Redis pour les classements temps réel et le cache des questions
3. **Scalabilité**: Architecture stateless pour le backend, prête pour le scaling horizontal
4. **Mobile First**: L'UX mobile est prioritaire
5. **Tests**: Couvrir les services critiques (GameEngine, Scoring, Auth)

---

## Estimation du Projet (pour facturation)

### Phase 1: Fondations (Backend + Auth + Admin basique)
| Composant | Jours |
|-----------|-------|
| Setup projet Spring Boot + Docker | 2 |
| Base de données + Migrations | 3 |
| Authentification (JWT + OAuth) | 4 |
| CRUD Questions/Thèmes | 3 |
| CRUD Users | 2 |
| Admin Panel (Next.js) - Structure | 3 |
| Admin - Gestion Questions | 4 |
| Admin - Gestion Users | 2 |
| Tests unitaires Phase 1 | 3 |
| **Sous-total Phase 1** | **26 jours** |

### Phase 2: Mode Carrière
| Composant | Jours |
|-----------|-------|
| Système de divisions | 3 |
| Mode Échauffement | 2 |
| Progression et scoring | 3 |
| Classement national | 3 |
| Tests unitaires Phase 2 | 2 |
| **Sous-total Phase 2** | **13 jours** |

### Phase 3: Mode Duel (1v1)
| Composant | Jours |
|-----------|-------|
| WebSocket setup | 3 |
| Matchmaking | 4 |
| Logique de jeu duel | 5 |
| Sélection thèmes stratégique | 2 |
| Tirs au but / Mort subite | 2 |
| Tests unitaires Phase 3 | 2 |
| **Sous-total Phase 3** | **18 jours** |

### Phase 4: Mode Multi-joueurs
| Composant | Jours |
|-----------|-------|
| Lobby multi-joueurs | 4 |
| 1ère Mi-Temps (éliminations) | 4 |
| 2ème Mi-Temps (rapidité) | 3 |
| Finale Tirs au but | 2 |
| Prime de match | 2 |
| Tests unitaires Phase 4 | 2 |
| **Sous-total Phase 4** | **17 jours** |

### Phase 5: Mode Championnat
| Composant | Jours |
|-----------|-------|
| Création/Gestion ligues | 4 |
| Quiz hebdomadaires | 4 |
| Système de bonus | 2 |
| Classement saison | 2 |
| Admin - Gestion Championnats | 3 |
| Tests unitaires Phase 5 | 2 |
| **Sous-total Phase 5** | **17 jours** |

### Phase 6: Application Mobile
| Composant | Jours |
|-----------|-------|
| Setup React Native + Navigation | 3 |
| Écrans Auth (Login/Register) | 3 |
| Écran Accueil + Menu | 2 |
| Mode Carrière - UI | 5 |
| Mode Duel - UI | 5 |
| Mode Multi-joueurs - UI | 6 |
| Mode Championnat - UI | 4 |
| Profil + Classements | 3 |
| Animations et polish | 4 |
| Tests iOS | 3 |
| Build Android | 2 |
| **Sous-total Phase 6** | **40 jours** |

### Phase 7: Finalisation
| Composant | Jours |
|-----------|-------|
| Tests d'intégration | 4 |
| Optimisation performances | 3 |
| Sécurité audit | 2 |
| Documentation | 2 |
| Déploiement production | 3 |
| **Sous-total Phase 7** | **14 jours** |

### Récapitulatif
| Phase | Jours |
|-------|-------|
| Phase 1: Fondations | 26 |
| Phase 2: Mode Carrière | 13 |
| Phase 3: Mode Duel | 18 |
| Phase 4: Multi-joueurs | 17 |
| Phase 5: Championnat | 17 |
| Phase 6: Mobile | 40 |
| Phase 7: Finalisation | 14 |
| **TOTAL** | **145 jours** |

> **Note**: Cette estimation suppose 1 développeur full-stack senior. Avec une équipe de 2-3 développeurs, le projet peut être parallélisé significativement.

### POC (Démonstration)
| Composant | Jours |
|-----------|-------|
| Quiz simple fonctionnel | 2 |
| Design basique responsive | 1 |
| Déploiement Vercel | 0.5 |
| **Total POC** | **3-4 jours** |

---

## Solutions d'Hébergement

### Option 1: AWS (Recommandé pour scalabilité)

```
┌─────────────────────────────────────────────────────────────┐
│                         AWS                                  │
├─────────────────────────────────────────────────────────────┤
│  Route 53 (DNS)                                             │
│       │                                                      │
│       ▼                                                      │
│  CloudFront (CDN) ──────► S3 (Assets statiques)             │
│       │                                                      │
│       ▼                                                      │
│  Application Load Balancer                                   │
│       │                                                      │
│       ▼                                                      │
│  ECS Fargate (Backend Spring Boot)                          │
│       │                                                      │
│       ├──► RDS PostgreSQL (db.t3.medium)                    │
│       └──► ElastiCache Redis (cache.t3.micro)               │
│                                                              │
│  Amplify (Admin Next.js)                                    │
└─────────────────────────────────────────────────────────────┘
```

**Coûts estimés (démarrage)**: ~150-250€/mois
**Coûts estimés (10k users)**: ~400-600€/mois
**Avantages**: Très scalable, services managés, fiable
**Inconvénients**: Complexe à configurer, coûts peuvent augmenter vite

### Option 2: Railway / Render (Simple et efficace)

```
┌─────────────────────────────────────────────────────────────┐
│                    Railway / Render                          │
├─────────────────────────────────────────────────────────────┤
│  Backend Service (Spring Boot)                              │
│       │                                                      │
│       ├──► PostgreSQL (managed)                             │
│       └──► Redis (managed)                                  │
│                                                              │
│  + Vercel (Admin Next.js)                                   │
│  + Cloudflare (CDN + DNS)                                   │
└─────────────────────────────────────────────────────────────┘
```

**Coûts estimés (démarrage)**: ~50-80€/mois
**Coûts estimés (10k users)**: ~150-250€/mois
**Avantages**: Simple, déploiement facile, bon rapport qualité/prix
**Inconvénients**: Moins de contrôle, limites sur le scaling

### Option 3: DigitalOcean App Platform

```
┌─────────────────────────────────────────────────────────────┐
│                    DigitalOcean                              │
├─────────────────────────────────────────────────────────────┤
│  App Platform                                                │
│       │                                                      │
│       ├──► Backend Service (Spring Boot)                    │
│       └──► Admin (Next.js)                                  │
│                                                              │
│  Managed Database (PostgreSQL)                              │
│  Managed Redis                                               │
│  Spaces (S3-compatible pour assets)                         │
└─────────────────────────────────────────────────────────────┘
```

**Coûts estimés (démarrage)**: ~70-120€/mois
**Coûts estimés (10k users)**: ~200-350€/mois
**Avantages**: Interface simple, bon prix, support correct
**Inconvénients**: Moins de services que AWS

### Option 4: Scalingo (Hébergeur Français)

```
┌─────────────────────────────────────────────────────────────┐
│                    Scalingo (France)                         │
├─────────────────────────────────────────────────────────────┤
│  Container Backend (Spring Boot)                            │
│       │                                                      │
│       ├──► PostgreSQL addon                                 │
│       └──► Redis addon                                      │
│                                                              │
│  + Vercel (Admin)                                           │
└─────────────────────────────────────────────────────────────┘
```

**Coûts estimés (démarrage)**: ~60-100€/mois
**Coûts estimés (10k users)**: ~180-300€/mois
**Avantages**: Données en France (RGPD), support français, simple
**Inconvénients**: Moins de services avancés

### Option 5: OVH (Hébergeur Français - Recommandé)

```
┌─────────────────────────────────────────────────────────────┐
│                         OVH Cloud                            │
├─────────────────────────────────────────────────────────────┤
│  Option A: VPS / Dedicated Server                           │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  VPS ou Bare Metal                                     │ │
│  │       │                                                │ │
│  │       ├──► Docker (Backend + Redis)                    │ │
│  │       └──► PostgreSQL (container ou managed)           │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  Option B: Managed Kubernetes                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  OVH Managed Kubernetes                                │ │
│  │       │                                                │ │
│  │       ├──► Backend pods (auto-scaling)                 │ │
│  │       ├──► PostgreSQL (OVH Managed DB)                 │ │
│  │       └──► Redis (container)                           │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  + Object Storage (S3-compatible) pour assets               │
│  + Vercel (Admin + POC)                                     │
└─────────────────────────────────────────────────────────────┘
```

#### Tarifs OVH détaillés

**Option A: VPS (Démarrage/MVP)**
| Service | Référence OVH | Coût/mois |
|---------|---------------|-----------|
| VPS Comfort | 4 vCPU, 8GB RAM, 160GB SSD | ~16€ |
| Object Storage | 100GB | ~5€ |
| Backup automatique | | ~3€ |
| **Total démarrage** | | **~24€/mois** |

**Option A: VPS (Production légère < 5k users)**
| Service | Référence OVH | Coût/mois |
|---------|---------------|-----------|
| VPS Elite | 8 vCPU, 32GB RAM, 640GB SSD | ~60€ |
| PostgreSQL Managed (Essential) | 2 vCPU, 4GB RAM | ~35€ |
| Object Storage | 500GB | ~15€ |
| Load Balancer | S size | ~12€ |
| **Total** | | **~122€/mois** |

**Option B: Kubernetes (Production 10k+ users)**
| Service | Référence OVH | Coût/mois |
|---------|---------------|-----------|
| Managed Kubernetes (control plane) | | Gratuit |
| 3x Worker nodes (b2-15) | 4 vCPU, 15GB RAM chacun | ~90€ |
| PostgreSQL Managed (Business) | 4 vCPU, 15GB RAM, HA | ~120€ |
| Object Storage | 1TB | ~25€ |
| Load Balancer | M size | ~20€ |
| **Total** | | **~255€/mois** |

**Avantages OVH**:
- Données 100% en France (RGPD natif)
- Prix très compétitifs vs AWS/GCP
- Support en français
- Pas de coûts cachés (bande passante incluse)
- Facturation à l'heure possible

**Inconvénients**:
- Interface moins moderne que AWS
- Moins de services managés
- Nécessite plus de configuration manuelle

### Recommandation

| Critère | Recommandation |
|---------|----------------|
| **Démarrage / MVP** | Railway + Vercel |
| **Production < 5k users** | DigitalOcean ou Scalingo |
| **Production > 10k users** | AWS |
| **Données sensibles / RGPD** | Scalingo ou OVH |

### Coûts Additionnels à Prévoir

| Service | Coût estimé |
|---------|-------------|
| Apple Developer Account | 99€/an |
| Google Play Developer | 25€ (une fois) |
| Domaine .app | ~15€/an |
| Certificat SSL | Gratuit (Let's Encrypt) |
| Monitoring (Sentry) | Gratuit jusqu'à 5k events/mois |
| Email transactionnel (SendGrid) | Gratuit jusqu'à 100/jour |

---

## Budget Global du Projet

### Coûts de Développement (TJM: 400€)

| Phase | Jours | Coût |
|-------|-------|------|
| Phase 1: Fondations (Backend + Admin) | 26 | 10 400€ |
| Phase 2: Mode Carrière | 13 | 5 200€ |
| Phase 3: Mode Duel (1v1) | 18 | 7 200€ |
| Phase 4: Mode Multi-joueurs | 17 | 6 800€ |
| Phase 5: Mode Championnat | 17 | 6 800€ |
| Phase 6: Application Mobile | 40 | 16 000€ |
| Phase 7: Finalisation | 14 | 5 600€ |
| **TOTAL DÉVELOPPEMENT** | **145 jours** | **58 000€** |

| Extra | Jours | Coût |
|-------|-------|------|
| POC Démonstration | 3-4 | 1 200 - 1 600€ |

### Coûts d'Infrastructure (Année 1)

#### Scénario OVH Recommandé

| Période | Configuration | Coût/mois | Coût période |
|---------|---------------|-----------|--------------|
| Mois 1-3 (Dev) | VPS Comfort | 24€ | 72€ |
| Mois 4-6 (Beta) | VPS Elite + PG Managed | 95€ | 285€ |
| Mois 7-12 (Prod) | VPS Elite + PG + LB | 122€ | 732€ |
| **Total Année 1** | | | **1 089€** |

#### Services Tiers (Année 1)

| Service | Coût |
|---------|------|
| Apple Developer Account | 99€ |
| Google Play Developer | 25€ |
| Domaine goleador.app | 15€ |
| Supabase (Auth + Realtime) - Free tier | 0€ |
| Vercel (Admin + POC) - Free tier | 0€ |
| SendGrid (Emails) - Free tier | 0€ |
| Sentry (Monitoring) - Free tier | 0€ |
| **Total Services Année 1** | **139€** |

### Récapitulatif Budget Total

| Catégorie | Montant |
|-----------|---------|
| **Développement** | 58 000€ |
| **POC** | 1 400€ |
| **Infrastructure Année 1** | 1 089€ |
| **Services Tiers Année 1** | 139€ |
| **TOTAL PROJET** | **60 628€** |

### Coûts Récurrents (à partir Année 2)

| Catégorie | Coût/an |
|-----------|---------|
| Infrastructure OVH (prod) | ~1 500€ |
| Apple Developer | 99€ |
| Domaine | 15€ |
| **Total récurrent/an** | **~1 614€/an** |

> **Note**: Ces estimations supposent une croissance modérée. Si l'app décolle (>50k users), prévoir un budget infrastructure plus conséquent (~3 000-5 000€/an).

---

## Structure du POC

Le POC est une application Next.js avec mode duel temps réel, déployée sur Vercel avec Supabase pour le realtime:

```
poc/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Accueil avec choix de mode
│   │   ├── solo/
│   │   │   └── page.tsx          # Quiz solo
│   │   ├── duel/
│   │   │   ├── page.tsx          # Création/Rejoindre duel
│   │   │   └── [roomId]/
│   │   │       └── page.tsx      # Partie duel temps réel
│   │   └── result/
│   │       └── page.tsx          # Résultats
│   ├── components/
│   │   ├── ui/                   # Composants shadcn/ui
│   │   ├── QuestionCard.tsx
│   │   ├── AnswerButton.tsx
│   │   ├── ScoreBoard.tsx
│   │   ├── Timer.tsx
│   │   ├── WaitingRoom.tsx
│   │   └── VersusDisplay.tsx
│   ├── lib/
│   │   ├── supabase.ts           # Client Supabase
│   │   ├── questions.ts          # Questions data
│   │   └── utils.ts
│   └── hooks/
│       ├── useGameState.ts
│       └── useRealtimeDuel.ts
├── public/
│   └── images/
├── tailwind.config.ts
├── package.json
└── .env.example
```

**Fonctionnalités du POC**:
- Mode Solo: 10 questions de quiz football
- Mode Duel: affrontement 1v1 temps réel via lien de partage
- Timer de 15 secondes par question
- Scores en temps réel synchronisés
- Animations fluides (Framer Motion)
- Design premium mobile-first
- Thème aux couleurs Goleador (vert/or)
- Partage de résultats

**Stack technique POC**:
- Next.js 14 (App Router)
- Supabase (Realtime + Database gratuit)
- Tailwind CSS + shadcn/ui
- Framer Motion (animations)
- Vercel (hébergement gratuit)

**URL prévue**: goleador-demo.vercel.app
