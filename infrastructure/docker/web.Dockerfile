FROM node:20-alpine AS base
WORKDIR /app
COPY package.json pnpm-workspace.yaml turbo.json ./
COPY apps/web ./apps/web
COPY packages ./packages
RUN npm install -g pnpm && pnpm install --filter @realestate/web...
CMD ["pnpm", "--filter", "@realestate/web", "start"]
