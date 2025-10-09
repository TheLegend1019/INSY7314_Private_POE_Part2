# Server Dockerfile
FROM node:20-alpine AS base
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm install
COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
# Install OpenSSL for Prisma compatibility
RUN apk add --no-cache openssl libssl3
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/dist ./dist
COPY --from=base /app/prisma ./prisma
# Include sources so ts-node based seed script can import local modules in prisma/seed.ts
COPY --from=base /app/src ./src
ENV PORT=3000
EXPOSE 3000
CMD ["node", "dist/server.js"]
