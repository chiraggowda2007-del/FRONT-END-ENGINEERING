#!/usr/bin/env bash
set -e
echo "====================================================================="
echo " SJBIT DAY 1 - STUDENT WORKSPACE SETUP AUTOMATION"
echo " Advanced Frontend Engineering - ParvaM Consul-tech Pvt. Ltd."
echo "====================================================================="

echo "[1/5] Checking Node.js and npm..."
node -v
npm -v

echo "[2/5] Setting up environment configuration..."
if [ ! -f .env ] && [ -f .env.example ]; then
    cp .env.example .env
    echo "[OK] Created .env"
fi

echo "[3/5] Installing npm dependencies..."
npm install --no-audit --no-fund

echo "[4/5] Checking TypeScript types..."
npx tsc --noEmit || echo "[INFO] TypeScript checks finished."

echo "[5/5] Testing production build..."
npm run build

echo "====================================================================="
echo " SUCCESS! Day 1 Student Workspace ready."
echo " Run: npm run dev"
echo "====================================================================="
