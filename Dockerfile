# Global ARG - for different nginx.confs
ARG NGINX_CONF=nginx.conf

# Phase 1 Build
# Install dependencies, compile app, create dist
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Phase 2 Serve
# Copies in the config, copies all files from phase 1, adds them to the nginx root
FROM nginx:alpine
ARG NGINX_CONF  
COPY ${NGINX_CONF} /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]