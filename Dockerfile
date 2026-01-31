FROM node:18-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
# Copy all package.json files
COPY packages/backend/package.json ./packages/backend/
COPY packages/frontend/package.json ./packages/frontend/
COPY packages/users/package.json ./packages/users/
COPY packages/mongo-common/package.json ./packages/mongo-common/

# Install dependencies (including devDependencies for build)
RUN npm install

# Copy source code
COPY . .

# Build everything
RUN npm run build
# Explicitly build frontend (Vite)
RUN npm run build -w packages/frontend

# --- Production Image ---
FROM node:18-alpine

WORKDIR /app

# Copy built backend and dependencies
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/backend/dist ./packages/backend/dist
COPY --from=builder /app/packages/backend/package.json ./packages/backend/
COPY --from=builder /app/packages/users/dist ./packages/users/dist
COPY --from=builder /app/packages/users/package.json ./packages/users/
COPY --from=builder /app/packages/mongo-common/dist ./packages/mongo-common/dist
COPY --from=builder /app/packages/mongo-common/package.json ./packages/mongo-common/

# Copy built frontend to backend's public/served directory
# Assuming the backend main.ts serves from ../../frontend/dist relative to itself
# In the container: /app/packages/backend/dist is where main.js lives.
# So ../../frontend/dist means /app/packages/frontend/dist
COPY --from=builder /app/packages/frontend/dist ./packages/frontend/dist

ENV NODE_ENV=production

CMD ["node", "packages/backend/dist/main.js"]
