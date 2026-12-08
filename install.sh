#!/usr/bin/env bash
set -euo pipefail

PANEL_DIR="${1:-/var/www/pterodactyl}"
REPO_DIR="$(cd "$(dirname "$0")" && pwd)"
BACKUP_DIR="$HOME/panel-theme-backups"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
BACKUP_FILE="$BACKUP_DIR/panel-backup-$TIMESTAMP.tar.gz"

echo "ReyCode Pterodactyl Theme Installer"
echo "Panel: $PANEL_DIR"

if [ ! -f "$PANEL_DIR/artisan" ]; then
    echo "Folder panel tidak ditemukan atau bukan panel Pterodactyl: $PANEL_DIR"
    echo "Jalankan: bash install.sh /lokasi/panel/kamu"
    exit 1
fi

if [ "$EUID" -ne 0 ]; then
    echo "Jalankan sebagai root ya."
    exit 1
fi

if ! command -v node >/dev/null 2>&1; then
    echo "Node.js tidak ditemukan. Install Node 22 dulu."
    exit 1
fi

NODE_MAJOR="$(node -v | cut -d. -f1 | tr -d 'v')"

if [ "$NODE_MAJOR" -lt 22 ]; then
    echo "Node harus versi 22 ke atas. Sekarang: $(node -v)"
    exit 1
fi

mkdir -p "$BACKUP_DIR"

echo "Backup file lama..."
tar -czf "$BACKUP_FILE" -C "$PANEL_DIR" tailwind.config.js package.json resources/scripts app/Http/ViewComposers app/Http/Controllers/Admin/Settings app/Http/Requests/Admin/Settings app/Providers/SettingsServiceProvider.php resources/views/admin/settings/index.blade.php resources/views/layouts/admin.blade.php routes/admin.php public/assets
echo "Backup tersimpan di: $BACKUP_FILE"

echo "Salin file tema..."
cp "$REPO_DIR/tailwind.config.js" "$REPO_DIR/package.json" "$PANEL_DIR/"
cp -r "$REPO_DIR/resources/." "$PANEL_DIR/resources/"
cp -r "$REPO_DIR/app/." "$PANEL_DIR/app/"
cp -r "$REPO_DIR/routes/." "$PANEL_DIR/routes/"

cd "$PANEL_DIR"

echo "Bersihin cache Laravel..."
php artisan config:clear
php artisan view:clear

if ! command -v yarn >/dev/null 2>&1; then
    echo "Yarn belum ada, install dulu..."
    npm i -g yarn
fi

echo "Install font Nunito..."
yarn install

echo "Build tema, tunggu sebentar..."
export NODE_OPTIONS=--openssl-legacy-provider

if ! yarn build:production; then
    echo "BUILD GAGAL!"
    echo "Pulihkan dengan: bash restore.sh"
    echo "Backup: $BACKUP_FILE"
    exit 1
fi

echo "Perbaiki permission..."
chown -R www-data:www-data "$PANEL_DIR"

echo "Selesai! Buka panelnya dan cek login + dashboard."
echo "Backup: $BACKUP_FILE"
