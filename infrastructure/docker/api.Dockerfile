FROM node:20-alpine AS base
WORKDIR /app
COPY package.json pnpm-workspace.yaml turbo.json ./
COPY apps/api ./apps/api
COPY packages ./packages
RUN npm install -g pnpm && pnpm install --filter @realestate/api...
CMD ["pnpm", "--filter", "@realestate/api", "start:prod"]
