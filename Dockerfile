FROM node:24-alpine AS base
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production

FROM node:24-alpine
WORKDIR /app
COPY --from=base /app/backend/node_modules ./backend/node_modules
COPY backend/ ./backend/
COPY frontend/ ./frontend/
COPY database/ ./database/
EXPOSE 3000

CMD ["node", "backend/server.js"]
