#!/bin/bash
# Beatbox Future Lab — Supabase Datenbank-Backup
#
# Voraussetzungen:
#   brew install supabase
#   supabase login
#   supabase link --project-ref YOUR_PROJECT_REF
#
# Verwendung:
#   chmod +x scripts/backup-supabase.sh
#   ./scripts/backup-supabase.sh

set -e

TIMESTAMP=$(date +"%Y%m%d-%H%M%S")
BACKUP_DIR="./backups/db"
BACKUP_FILE="${BACKUP_DIR}/bfl_backup_${TIMESTAMP}.sql"

mkdir -p "${BACKUP_DIR}"

echo "→ Erstelle Supabase DB-Dump..."
supabase db dump --file "${BACKUP_FILE}"

echo "→ Backup gespeichert: ${BACKUP_FILE}"
echo "→ Fertig."
