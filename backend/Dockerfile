FROM node:22-alpine

WORKDIR /app

# Copy package files first for better caching
COPY package.json package-lock.json ./

# Copy Prisma schema and migrations
COPY prisma ./prisma

# Install dependencies and postgresql-client for pg_isready
RUN apk add --no-cache postgresql-client
RUN npm install

# Generate Prisma Client
RUN npx prisma generate

# Copy the rest of the app
COPY . .

# Build the app (assumes TypeScript or a build step)
RUN npm run build

# Expose the port
EXPOSE 8080

# Add and configure entrypoint script
COPY entrypoint.sh .
RUN chmod +x entrypoint.sh
ENTRYPOINT ["./entrypoint.sh"]
CMD ["node", "dist/index.js"]