FROM node:22-slim AS deps
WORKDIR /app
COPY package.json ./
RUN npm install --no-audit --no-fund

FROM node:22-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
# Dummy build-time database URLs: Prisma generate needs the variables, and the
# public site uses bundled seed content when no live database is configured.
ENV DATABASE_URL=postgresql://build:build@127.0.0.1:5432/portfolio
ENV DIRECT_URL=postgresql://build:build@127.0.0.1:5432/portfolio
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=8080
ENV HOSTNAME=0.0.0.0
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma
EXPOSE 8080
CMD ["node", "server.js"]
