# Global Sports - All Sports 🏆

Full-stack super app covering every major sport. Web + Flutter + NestJS Realtime Backend.

### 🌍 Features
- **All Pillars**: All, Live, Cricket, Football, UCL, IPL, NBA, NFL, F1, Tennis, Kabaddi, Hockey, WWE, eSports
- **Live Engine**: WebSocket < 100ms score pushes
- **Social**: Ballon d'Or polls, rivalry votes, Fan Feed (Fabrizio Romano, NBA Central)
- **Stories**: Instagram-style match stories
- **PWA + Flutter**: iOS, Android, Web from one codebase

### 📁 Structure
```
website/         -> Vite + Tailwind PWA (single index.html prod build)
flutter_app/     -> Flutter 3.22 app with 5 tabs
backend/         -> NestJS + Socket.IO + Redis + Postgres
```

### 🚀 Quick Start
```bash
# backend
cd backend && npm install && npm run start:dev

# flutter
cd flutter_app && flutter pub get && flutter run

# website
npx serve website
```

### Environment
See backend/.env.example for REDIS_URL, DATABASE_URL, JWT_SECRET.

Built for fans, by fans. 12.3k ⭐ target.
