#!/bin/bash
# One-time setup on the hosting server. Run from the app folder:  bash setup/configure.sh
# It asks for the database password without showing it and writes it only to the .env file here.
set -e
cd "$(dirname "$0")/.."
APP="$(pwd)"

read -rp "Database name (for example dsfu_site): " DBNAME
read -rp "Database user (often the same as the name): " DBUSER
# Ask for the password until it works (up to 5 tries); show only its length
OK=0
for TRY in 1 2 3 4 5; do
  read -rsp "Database password (it will not show while you type): " DBPASS; echo
  DBPASS="${DBPASS%$'\r'}"
  echo "  received ${#DBPASS} characters"
  if MYSQL_PWD="$DBPASS" mysql -u "$DBUSER" -h localhost -e "select 1" "$DBNAME" >/dev/null 2>&1; then
    echo "  connected to the database"; OK=1; break
  fi
  echo "  that password did not work, try again"
done
[ "$OK" = 1 ] || { echo "Could not connect to the database. Nothing was changed."; exit 1; }
read -rp "Website address (for example https://new.downsyndromeuganda.org): " SITE

ENC=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1],safe=""))' "$DBPASS")
SECRET=$(head -c 48 /dev/urandom | base64 | tr -d '\n/+=' | head -c 64)
mkdir -p "$HOME/dsfu-uploads"

umask 077
cat > .env <<EOF
NODE_ENV=production
DATABASE_URL="mysql://$DBUSER:$ENC@localhost:3306/$DBNAME?connection_limit=3"
APP_SECRET="$SECRET"
STORAGE_DRIVER=local
UPLOAD_DIR="$HOME/dsfu-uploads"
SITE_URL="$SITE"
# Shared hosting caps processes and threads: keep the app small
TOKIO_WORKER_THREADS=1
UV_THREADPOOL_SIZE=2
VIPS_CONCURRENCY=1
EOF
chmod 600 .env
echo "Saved settings to $APP/.env"

# Load tables and content only into an empty database
COUNT=$(MYSQL_PWD="$DBPASS" mysql -N -u "$DBUSER" -h localhost -e "select count(*) from information_schema.tables where table_schema='$DBNAME'" )
if [ "$COUNT" = "0" ]; then
  MYSQL_PWD="$DBPASS" mysql -u "$DBUSER" -h localhost "$DBNAME" < setup/1-structure.sql
  MYSQL_PWD="$DBPASS" mysql -u "$DBUSER" -h localhost "$DBNAME" < setup/2-content.sql
  echo "Loaded the website content into the database."
else
  echo "The database already has tables, so content was not loaded again."
fi
echo "Done. Next: create your admin login with   node scripts/create-admin.mjs you@example.org \"Your Name\""
