# O Node gera as páginas, o Caddy entrega e um programa pequeno (servidor/contato.mjs) envia o formulário por e-mail.
FROM node:22-alpine AS build
WORKDIR /site
ENV ASTRO_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM caddy:2-alpine AS caddy

FROM node:22-alpine
RUN apk add --no-cache su-exec
COPY --from=caddy /usr/bin/caddy /usr/bin/caddy
COPY docker/Caddyfile /etc/caddy/Caddyfile
COPY docker/iniciar.sh /usr/local/bin/iniciar
COPY servidor/contato.mjs /app/contato.mjs
COPY --from=build /site/node_modules/nodemailer /app/node_modules/nodemailer
COPY --from=build /site/dist /srv
RUN caddy validate --config /etc/caddy/Caddyfile
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q --spider http://127.0.0.1/ || exit 1
CMD ["iniciar"]
