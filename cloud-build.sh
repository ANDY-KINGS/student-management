#!/usr/bin/env bash

# ─────────────────────────────────────────────────────────────────────────────
# Laravel Cloud Build Script
# Compiles the Vue 3 frontend and places assets into Laravel's public/ dir
# ─────────────────────────────────────────────────────────────────────────────

set -e

echo "📦 Installing PHP dependencies..."
composer install --no-dev --optimize-autoloader

echo "🔑 Generating application key..."
php artisan key:generate --force

echo "⚙️  Caching configuration..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

echo "🗄️  Running database migrations..."
php artisan migrate --force

echo "🟢 Installing frontend dependencies..."
cd frontend
npm install

echo "🏗️  Building Vue frontend..."
npm run build
cd ..

echo "✅ Build complete!"
