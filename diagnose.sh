#!/usr/bin/env bash
set -euo pipefail

PANEL_DIR="/var/www/pterodactyl"
TEST_DIR="/tmp/panel-test"
REPO_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "Siapkan salinan panel (tunggu sebentar)..."
rm -rf "$TEST_DIR"
cp -r "$PANEL_DIR" "$TEST_DIR"

echo "Salin file tema ke salinan..."
cp "$REPO_DIR/tailwind.config.js" "$REPO_DIR/package.json" "$TEST_DIR/"
cp -r "$REPO_DIR/resources/." "$TEST_DIR/resources/"
cp -r "$REPO_DIR/app/." "$TEST_DIR/app/"
cp -r "$REPO_DIR/routes/." "$TEST_DIR/routes/"

cd "$TEST_DIR"

echo "Install dependencies..."
yarn install

echo "Build tema (ini langkah yang gagal kemarin, tunggu sampai selesai)..."
export NODE_OPTIONS=--openssl-legacy-provider
yarn build:production

echo "BUILD BERHASIL! Berarti file temanya tidak ada masalah."
echo "Panel asli tidak disentuh sama sekali, tetap aman."
