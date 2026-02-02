# Goleador

Application mobile de quiz football multijoueur avec classement national et modes de jeu variés.

## Architecture Globale

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              CLIENTS                                     │
├─────────────────────┬─────────────────────┬─────────────────────────────┤
│   Mobile App        │    Admin Panel      │         POC                 │
│   (React Native)    │    (Next.js)        │      (Next.js)              │
│   iOS / Android     │                     │      Vercel                 │
└─────────┬───────────┴──────────┬──────────┴──────────────┬──────────────┘
          │                      │                         │
          │         HTTPS/WSS    │                         │
          ▼                      ▼                         ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         API GATEWAY / LOAD BALANCER                      │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         BACKEND (Spring Boot)                            │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │
│  │    Auth     │  │    Game     │  │   Ranking   │  │    Admin    │     │
│  │   Module    │  │   Engine    │  │   Service   │  │   Module    │     │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘     │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                      │
│  │  WebSocket  │  │ Championship│  │  Question   │                      │
│  │   Handler   │  │   Service   │  │   Service   │                      │
│  └─────────────┘  └─────────────┘  └─────────────┘                      │
└─────────────────────────────────────┬───────────────────────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
                    ▼                 ▼                 ▼
           ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
           │  PostgreSQL  │  │    Redis     │  │   Storage    │
           │   Database   │  │    Cache     │  │   (Images)   │
           └──────────────┘  └──────────────┘  └──────────────┘
```

## Structure du Projet

```
goleador/
├── backend/                    # API Spring Boot
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/goleador/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── Dockerfile
│
├── mobile/                     # Application React Native
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/
│   │   ├── store/
│   │   └── utils/
│   ├── app.json
│   └── package.json
│
├── admin/                      # Panel d'administration Next.js
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   └── package.json
│
├── poc/                        # POC pour démonstration (Vercel)
│   ├── src/
│   │   └── app/
│   └── package.json
│
├── docker-compose.yml          # Orchestration locale
├── CLAUDE.md                   # Guide de développement
└── README.md                   # Ce fichier
```

## Modes de Jeu

| Mode | Joueurs | Description |
|------|---------|-------------|
| **Carrière** | 1 | Progression solo à travers les divisions jusqu'au titre national |
| **Duel** | 2 | Affrontement 1v1 avec sélection stratégique des thèmes |
| **Multi-joueurs** | 2-10 | Tournoi avec éliminations en 2 mi-temps + finale |
| **Championnat** | 2-∞ | Ligue privée avec quiz hebdomadaires sur une saison |

## Stack Technique

### Backend
| Technologie | Usage |
|-------------|-------|
| Spring Boot 3.x | Framework principal |
| Java 21 | Langage |
| PostgreSQL | Base de données relationnelle |
| Redis | Cache et sessions temps réel |
| Spring WebSocket | Communication temps réel |
| JWT | Authentification |

### Mobile
| Technologie | Usage |
|-------------|-------|
| React Native | Framework cross-platform |
| Expo | Toolchain de développement |
| TypeScript | Langage |
| Zustand | State management |

### Admin
| Technologie | Usage |
|-------------|-------|
| Next.js 14 | Framework React |
| Tailwind CSS | Styling |
| shadcn/ui | Composants UI |
| TanStack Query | Data fetching |

## Prérequis

- **Java 21** - Backend
- **Node.js 20+** - Mobile et Admin
- **Docker & Docker Compose** - Environnement local
- **PostgreSQL 16** - Base de données
- **Redis 7** - Cache

## Installation Locale

```bash
# Cloner le projet
git clone https://github.com/[org]/goleador.git
cd goleador

# Démarrer les services (PostgreSQL, Redis)
docker-compose up -d

# Backend
cd backend
./mvnw spring-boot:run

# Mobile (nouveau terminal)
cd mobile
npm install
npx expo start

# Admin (nouveau terminal)
cd admin
npm install
npm run dev
```

## Environnements

| Environnement | Backend | Admin | Mobile |
|---------------|---------|-------|--------|
| Local | localhost:8080 | localhost:3000 | Expo Go |
| Staging | api.staging.goleador.app | admin.staging.goleador.app | TestFlight/Internal |
| Production | api.goleador.app | admin.goleador.app | App Store/Play Store |

## Documentation API

La documentation Swagger est disponible en développement:
- Local: `http://localhost:8080/swagger-ui.html`

## Tests

```bash
# Backend
cd backend
./mvnw test

# Mobile
cd mobile
npm test

# Admin
cd admin
npm test
```

## Licence

Propriétaire - Tous droits réservés
