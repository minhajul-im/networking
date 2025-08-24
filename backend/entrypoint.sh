#!/bin/sh
# Wait for the database to be ready
until pg_isready -h db -p 5432 -U myapp; do
  echo "Waiting for database to be ready..."
  sleep 2
done

# Apply Prisma migrations
npx prisma migrate deploy

# Start the application
exec "$@"