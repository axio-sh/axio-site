#!/bin/bash
set -e

echo "Deploying axio.sh..."

cd /var/www/axio_sh

echo "Installing dependencies..."
npm install

echo "Building app..."
npm run build

echo "Restarting PM2 process..."
pm2 restart app-axio-sh || pm2 start ecosystem.config.js --only app-axio-sh

echo "Saving PM2 process list..."
pm2 save

echo "Done."
echo "Public URL: https://axio.sh"
