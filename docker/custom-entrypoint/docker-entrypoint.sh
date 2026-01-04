#!/bin/sh
set -e

# Run migrations if enabled
if [ "$DISMISSIBLE_STORAGE_RUN_SETUP" = "true" ]; then
  echo "Running database migrations..."
  cd /app/dist/api
  npx dismissible-storage-setup
  echo "Migrations completed successfully!"
  cd /app
fi

# Start with or without New Relic
if [ -n "$NEW_RELIC_LICENSE_KEY" ]; then
  echo "Starting with New Relic APM enabled..."
  # Use NODE_PATH to find globally installed newrelic
  export NODE_PATH="$(npm root -g):$NODE_PATH"
  exec node -r newrelic dist/api/src/main.js
else
  echo "Starting without New Relic (NEW_RELIC_LICENSE_KEY not set)"
  exec node dist/api/src/main.js
fi
