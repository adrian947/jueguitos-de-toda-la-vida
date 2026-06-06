# Stage 0: Development (hot-reload via Vite dev server)
FROM node:22-alpine AS development

WORKDIR /app

COPY package*.json ./
RUN npm ci

# Source is mounted as a volume at runtime — no COPY needed
EXPOSE 5173
CMD ["npm", "run", "dev"]

# Stage 1: Scaffolding and Build
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency catalogs
COPY package*.json ./

# Install packages
RUN npm ci

# Copy codebase
COPY . .

# Run static compilation check and bundle production build
RUN npm run build

# Stage 2: Super-lightweight Web Server
FROM nginx:1.25-alpine

# Copy built production assets to Nginx server root
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose Nginx HTTP Port
EXPOSE 80

# Launch server
CMD ["nginx", "-g", "daemon off;"]
