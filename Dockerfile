# Stage 1: Build the Vite/React static assets
FROM node:26-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Minimal distroless Nginx (no busybox, no apk, no shell, non-root)
FROM cgr.dev/chainguard/nginx:latest

# Copy custom nginx config (must already listen on 8080)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

USER nonroot

EXPOSE 8080
