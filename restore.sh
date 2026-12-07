#!/usr/bin/env bash
set -euo pipefail

PANEL_DIR="${1:-/var/www/pterodactyl}"
BACKUP_DIR="$HOME/panel-theme-backups"
BACKUP_FILE="${2:-}"

if [ -z "$BACKUP_FILE" ]; then
    BACKUP_FILE="$(ls -t "$BACKUP_DIR"/panel-backup-*.tar.gz 2>/dev/null | head -n 1 || true)"
fi

if [ -z "$BACKUP_FILE" ] || [ ! -f "$BACKUP_FILE" ]; then
    echo "Backup tidak ditemukan di $BACKUP_DIR"
    echo "Jalankan: bash restore.sh /lokasi/panel/kamu /lokasi/file-backup.tar.gz"
    exit 1
fi

if [ ! -f "$PANEL_DIR/artisan" ]; then
    echo "Folder panel tidak ditemukan atau bukan panel Pterodactyl: $PANEL_DIR"
    exit 1
fi

if [ "$EUID" -ne 0 ]; then
    echo "Jalankan sebagai root ya."
    exit 1
fi

echo "Pulihkan dari: $BACKUP_FILE"
tar -xzf "$BACKUP_FILE" -C "$PANEL_DIR"

cd "$PANEL_DIR"

php artisan config:clear
php artisan view:clear

yarn install

export NODE_OPTIONS=--openssl-legacy-provider
yarn build:production

chown -R www-data:www-data "$PANEL_DIR"

echo "Panel dipulihkan seperti sebelum tema."
