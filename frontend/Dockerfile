# Use Node.js 22-alpine as the base image
FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files for dependency installation
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy the rest of the app
COPY . .

ENV NEXT_PUBLIC_API_BASE_URL=http://backend:8080

# Build the Next.js app
RUN npm run build

# Expose the port Next.js will run on
EXPOSE 3000

# Start the app in production mode
CMD ["npm", "run", "start"]

