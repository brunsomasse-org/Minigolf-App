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

# cgr.dev/chainguard/nginx already runs as non-root (UID 65532 / user "nginx")
USER 65532:65532

EXPOSE 8080
