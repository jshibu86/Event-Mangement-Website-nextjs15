#!/usr/bin/env bash
# Run on the server, inside /var/www/festiva-site, every time you update the website code:
#   bash deploy/deploy.sh
set -euo pipefail

npm ci
npm run build
sudo systemctl restart festiva-site
sudo systemctl --no-pager status festiva-site | head -5
