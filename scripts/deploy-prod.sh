#!/bin/bash
# Beatbox Future Lab — Production Deployment
#
# Voraussetzungen:
#   npm install -g vercel
#   vercel login
#
# Verwendung:
#   chmod +x scripts/deploy-prod.sh
#   ./scripts/deploy-prod.sh

set -e

echo "→ TypeScript prüfen..."
npm run type-check

echo "→ Build erstellen..."
npm run build

echo "→ Supabase Migrationen anwenden..."
supabase db push

echo "→ Edge Functions deployen..."
supabase functions deploy notify-auth-event

echo "→ Vercel Production Deployment..."
vercel --prod

echo "→ Deployment abgeschlossen."
