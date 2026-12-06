# Author: Shawn Zellner
# Date: November 15, 2026
# Context: CS 499 Capstone
# Design Intent: Production Dockerfile for the Node.js / Express backend.

FROM node:22-alpine

WORKDIR /usr/src/app

ENV NODE_ENV=production

# Install production dependencies first to reuse cached layers
COPY package*.json ./
RUN npm ci --omit=dev

# Copy backend source files
COPY . .

USER node

EXPOSE 3000

CMD ["npm", "start"]
