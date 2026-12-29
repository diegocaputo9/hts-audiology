#!/usr/bin/env bash
# Upload the finished site in out/ to one SiteGround folder over SSH.
# Usage: SG_USER=.. SG_HOST=.. SG_PATH=www/DOMAIN/public_html scripts/deploy-siteground.sh
# It refuses to touch a folder that holds WordPress or files it did not put there.
set -euo pipefail
: "${SG_USER:?}" "${SG_HOST:?}" "${SG_PATH:?}"
port="${SG_PORT:-18765}"
marker=.hts-static-site
[[ "$SG_PATH" =~ ^www/[a-z0-9.-]+/public_html$ ]] || { echo "Unexpected folder: $SG_PATH" >&2; exit 1; }
[[ -f out/index.html && -f out/404.html ]] || { echo "Build the site first" >&2; exit 1; }
cp hosting/siteground/.htaccess out/.htaccess
rm -f out/_headers
date -u +%FT%TZ > "out/$marker"

ssh -p "$port" -o BatchMode=yes -o StrictHostKeyChecking=yes "$SG_USER@$SG_HOST" bash -s -- "$SG_PATH" "$marker" <<'REMOTE'
set -eu
cd "$HOME/$1" || { echo "That folder does not exist on SiteGround." >&2; exit 1; }
if [ -e wp-config.php ] || [ -d wp-content ] || [ -d wp-includes ]; then
  echo "Stopped: WordPress is still in this folder. Nothing was changed." >&2; exit 1
fi
if [ ! -e "$2" ]; then
  extra=$(find . -mindepth 1 -maxdepth 1 ! -name .well-known ! -name cgi-bin ! -name Default.html ! -name index.html ! -name .htaccess | head -5)
  [ -z "$extra" ] || { echo "Stopped: unfamiliar files are in this folder: $extra. Nothing was changed." >&2; exit 1; }
fi
REMOTE

rsync -rlptz --delay-updates --delete-after --exclude=.well-known --exclude=cgi-bin \
  -e "ssh -p $port -o BatchMode=yes -o StrictHostKeyChecking=yes" out/ "$SG_USER@$SG_HOST:$SG_PATH/"
echo "Uploaded to $SG_PATH"
