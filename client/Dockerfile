# Client Dockerfile
FROM node:20-alpine AS base
WORKDIR /app
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}
COPY package.json package-lock.json* ./
RUN npm ci --include=dev || npm install
COPY tsconfig.json vite.config.ts index.html postcss.config.cjs tailwind.config.cjs ./
COPY src ./src
RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}
COPY --from=base /app/package.json ./
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/dist ./dist
EXPOSE 5173
CMD ["npm", "run", "preview"]
