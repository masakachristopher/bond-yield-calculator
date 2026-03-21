FROM node:22-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./

# Development
FROM base AS dev
RUN npm ci
COPY . .
CMD ["npx", "tsx", "watch", "src/index.ts"]

# Build
FROM base AS build
RUN npm ci
COPY . .
RUN npx tsc

# Production
FROM node:22-alpine AS production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
CMD ["node", "dist/index.js"]
