#!/bin/sh
set -e

# Ensure PORT is set for nginx templating
: "${PORT:=8080}"
export PORT

# Template nginx config with the provided PORT
envsubst '$PORT' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf

# Run Prisma migrations before starting the API
cd /app/server
npx prisma migrate deploy

# Start the Node.js API in background
node dist/server.js &

# Start nginx in foreground (container main process)
exec nginx -g 'daemon off;'
