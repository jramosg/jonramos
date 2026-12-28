FROM node:26-alpine AS base
WORKDIR /app

# Node 25+ no longer bundles Corepack; install the pnpm from packageManager.
# pnpm-workspace.yaml lists the install scripts pnpm may run.
RUN npm install -g pnpm@12.18.0
ENV PNPM_STORE_PATH=/pnpm/store

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

FROM base AS prod-deps
RUN pnpm install --prod --frozen-lockfile

FROM base AS build-deps
RUN pnpm install --frozen-lockfile

FROM build-deps AS build
COPY . .
# Type checking runs in the Code Quality Checks workflow.
RUN pnpm exec astro build

FROM node:26-alpine AS runtime
WORKDIR /app
COPY --from=prod-deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
RUN mkdir -p /app/logs && chown node:node /app/logs

ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321
USER node
CMD ["node", "./dist/server/entry.mjs"]
