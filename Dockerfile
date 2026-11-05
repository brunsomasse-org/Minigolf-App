<<<<<<< HEAD
# Stage 1: Build the application
FROM node:20-alpine AS builder
=======
# Stage 1: Build the app
FROM node:18-alpine AS builder
>>>>>>> 7781bf5 (feat: add Dockerfile for containerized deployment)
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

<<<<<<< HEAD
# Stage 2: Serve the application with Nginx
=======
# Stage 2: Serve the app with Nginx
>>>>>>> 7781bf5 (feat: add Dockerfile for containerized deployment)
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
