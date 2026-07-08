FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* pnpm-lock.yaml* ./
COPY prisma ./prisma
COPY app ./app
COPY lib ./lib
COPY public ./public
COPY tsconfig.json next.config.ts postcss.config.mjs eslint.config.mjs ./

RUN npm install --legacy-peer-deps
RUN npx prisma generate
RUN DATABASE_URL="postgresql://dummy:dummy@localhost/dummy" npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/app/generated ./app/generated

EXPOSE 3000
CMD ["node", "server.js"]