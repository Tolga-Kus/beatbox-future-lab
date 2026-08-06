# Beatbox Future Lab — Backup & Deployment Guide

## Übersicht

| System     | Zweck                         |
|------------|-------------------------------|
| GitHub     | Code-Versionierung & Backup   |
| Supabase   | Datenbank & Auth & Storage    |
| Vercel     | Hosting & Deployments         |

---

## 1. GitHub Backup Workflow

```bash
# Alle Änderungen committen
git add -A
git commit -m "feat: beschreibung der änderung"
git push origin main
```

**Was NIEMALS gepusht werden darf:**
- `.env` (in .gitignore eingetragen)
- `.env.local` (in .gitignore eingetragen)
- API-Keys, Tokens, Passwörter

**Prüfen vor jedem Push:**
```bash
git diff --staged | grep -i "key\|secret\|password\|token"
```

---

## 2. Supabase Migration Workflow

Neue Migrationsdatei erstellen:
```bash
# Dateiname: supabase/migrations/YYYYMMDDHHMMSS_beschreibung.sql
touch supabase/migrations/$(date +%Y%m%d%H%M%S)_meine_migration.sql
```

Migrationen auf die verknüpfte Datenbank anwenden:
```bash
supabase db push
```

Migrationen zurücksetzen (nur lokal):
```bash
supabase db reset
```

Migrationsstatus prüfen:
```bash
supabase migration list
```

---

## 3. Supabase DB Dump Workflow

Vollständiges Backup der Datenbank:
```bash
./scripts/backup-supabase.sh
```

Oder manuell:
```bash
supabase db dump --file backups/db/manual_backup_$(date +%Y%m%d).sql
```

Backup wiederherstellen (lokal):
```bash
psql YOUR_LOCAL_DB_URL < backups/db/bfl_backup_TIMESTAMP.sql
```

---

## 4. Supabase Edge Functions deployen

```bash
# Einzelne Function
supabase functions deploy notify-auth-event

# Secrets setzen (einmalig)
supabase secrets set RESEND_API_KEY=re_xxxxxxxx
supabase secrets set ADMIN_NOTIFY_EMAIL=deine@email.de
supabase secrets set AUTH_NOTIFY_SECRET=dein-geheimes-token

# Secrets anzeigen (nur Namen, nicht Werte)
supabase secrets list
```

**Database Webhook konfigurieren** (Supabase Dashboard → Database → Webhooks):
- Tabelle: `bfl_auth_events`
- Event: `INSERT`
- URL: `https://YOUR_PROJECT_REF.supabase.co/functions/v1/notify-auth-event`
- HTTP-Header: `Authorization: Bearer DEIN_AUTH_NOTIFY_SECRET`

---

## 5. Vercel Deployment Workflow

Erstmalige Verbindung:
```bash
vercel link
```

Preview-Deployment (vor Merge):
```bash
vercel
```

Production-Deployment:
```bash
vercel --prod
```

Oder vollständig über das Deploy-Script:
```bash
./scripts/deploy-prod.sh
```

**Vercel Environment Variables** müssen im Dashboard gesetzt werden:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_APP_NAME`
- `VITE_APP_URL`

---

## 6. Restore-Schritte

### Code wiederherstellen (von GitHub)
```bash
git clone https://github.com/DEIN_USER/beatbox-future-lab.git
cd beatbox-future-lab
npm install
cp .env.example .env
# .env mit eigenen Werten befüllen
npm run dev
```

### Datenbank wiederherstellen (von Dump)
```bash
# Verbindung zum Supabase-Projekt herstellen
supabase link --project-ref YOUR_PROJECT_REF

# Migrationen neu anwenden
supabase db push

# ODER: Dump einspielen (nur wenn DB leer ist)
psql $SUPABASE_DB_URL < backups/db/bfl_backup_TIMESTAMP.sql
```

### Edge Functions wiederherstellen
```bash
supabase functions deploy notify-auth-event
supabase secrets set RESEND_API_KEY=xxx ADMIN_NOTIFY_EMAIL=xxx AUTH_NOTIFY_SECRET=xxx
```

---

## 7. Wartungs-Checklist

Vor jedem Release:
- [ ] `npm run type-check` — keine TypeScript-Fehler
- [ ] `npm run build` — Build erfolgreich
- [ ] `.env` nicht in git (`git status`)
- [ ] Neue Migrationen getestet (`supabase db push`)
- [ ] Edge Functions aktuell (`supabase functions deploy`)
- [ ] Vercel ENV-Vars aktuell
