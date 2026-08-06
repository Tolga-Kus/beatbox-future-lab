# Beatbox Future Lab

Die kreative Online-Plattform für Beatbox, KI, Social Media & Future Skills in Jugendzentren.

## Setup (lokal)

### 1. Voraussetzungen

- Node.js 18+
- npm oder yarn
- Supabase-Projekt (kostenlos auf supabase.com)

### 2. Repository klonen und Dependencies installieren

```bash
git clone <dein-repo>
cd beatbox-future-lab
npm install
```

### 3. Umgebungsvariablen einrichten

```bash
cp .env.example .env
```

Öffne `.env` und trage deine Supabase-Daten ein:
- `VITE_SUPABASE_URL` → Supabase Project URL (Settings → API)
- `VITE_SUPABASE_ANON_KEY` → Supabase Anon Key (Settings → API)

### 4. Supabase-Datenbank einrichten

Führe die Migrationen in dieser Reihenfolge in deinem Supabase SQL-Editor aus:

```
supabase/migrations/001_initial_schema.sql
supabase/migrations/002_rls_policies.sql
supabase/migrations/003_seed_content.sql
```

> **Wichtig:** Supabase → SQL Editor → Neue Abfrage → Inhalt einfügen → Ausführen

### 5. Supabase Auth konfigurieren

In Supabase → Authentication → Settings:
- Email-Auth aktivieren
- Site URL: `http://localhost:5173`
- Redirect URLs: `http://localhost:5173/**`

### 6. Entwicklungsserver starten

```bash
npm run dev
```

Öffne http://localhost:5173

---

## Testnutzer erstellen

1. Supabase → Authentication → Users → Create User
2. Rolle setzen: Supabase → Table Editor → profiles → Zeile bearbeiten

Beispielrollen:
- `admin` — vollständiger Admin-Zugang
- `facilitator` — Betreuer-Zugang (braucht `organization_id`)
- `participant` — Teilnehmer (braucht `organization_id`)

---

## Deployment auf Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

Umgebungsvariablen in Vercel Dashboard setzen:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

## Projektstruktur

```
src/
  main.tsx              → App-Einstiegspunkt
  index.css             → Globale Styles (Tailwind)
  contexts/
    AuthContext.tsx      → Auth-State, Profil, Organisation
  routes/
    AppRoutes.tsx        → Alle Routen
    ProtectedRoute.tsx   → Auth-Guard
    RoleBasedRoute.tsx   → Rollen-Guard
  lib/
    supabase/
      client.ts         → Supabase-Client
      auth.ts           → Auth-Helpers
    db/                 → Datenbankfunktionen pro Modul
    utils.ts            → Hilfsfunktionen
  types/
    database.ts         → Rohe DB-Typen
    domain.ts           → Angereicherte App-Typen
  components/
    layout/             → Layouts, Sidebar, Navbar, Header
    ui/                 → Button, Card, Badge, Input, Modal, ...
    public/             → Öffentliche Landingpage-Komponenten
  pages/
    public/             → Öffentliche Seiten (Home, Login, etc.)
    app/                → Geschützte App-Seiten
    admin/              → Admin-Seiten (nur Admin-Rolle)
supabase/
  migrations/           → SQL-Migrationen
```

---

## Feature-Flags

Feature-Flags werden in der Tabelle `feature_flags` verwaltet.

Aktuell deaktiviert (MVP-Platzhalter):
- `stripe_payments` — Stripe-Zahlung
- `ai_api_integration` — Echte KI-API
- `direct_messages` — Private Nachrichten
- `push_notifications` — Push-Benachrichtigungen
- `certificate_pdf_export` — PDF-Export

---

## Sicherheit

- RLS ist für alle Tabellen aktiviert
- Uploads starten als `pending` und brauchen Betreuer-Freigabe
- Keine privaten DMs im MVP
- Safety-Notices bei allen KI/Social-Media-Aufgaben
- Keine öffentlichen Profile ohne Freigabe

---

## Nächste Schritte (nach MVP)

- [ ] Stripe-Zahlung integrieren
- [ ] Echte KI-API (OpenAI/Claude)
- [ ] PDF-Zertifikate
- [ ] Push-Benachrichtigungen
- [ ] Mobile App (React Native / Capacitor)
- [ ] Cross-Jugendzentrum-Galerie
- [ ] Zoom/Meet-Integration für Friday Live
