FROM node:24-alpine AS build
WORKDIR /site
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --include=dev --no-audit --no-fund
COPY test.mjs ./
COPY docs/ docs/
RUN npm test

FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /site/docs/.vuepress/dist/ /srv/manual/
EXPOSE 8080
