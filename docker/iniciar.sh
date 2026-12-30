#!/bin/sh
# O formulário roda ao lado do Caddy. Se ele cair, volta sozinho, e as páginas continuam no ar.
while true; do
	su-exec node node /app/contato.mjs
	sleep 5
done &
exec caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
