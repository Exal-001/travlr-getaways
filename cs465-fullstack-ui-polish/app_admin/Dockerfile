# Author: Shawn Zellner
# Date: November 15, 2026
# Context: CS 499 Capstone
# Design Intent: Multi-stage build that compiles the Angular admin app and serves it with Nginx.

FROM node:22-alpine AS build

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build -- --configuration production

# Serve the compiled app with Nginx
FROM nginx:stable-alpine

COPY --from=build /usr/src/app/dist/travlr-admin/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
