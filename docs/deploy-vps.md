# Deploy do tauatech.com na VPS

O site é uma stack própria no Portainer, separada do app Tauá. O Portainer clona este repositório, gera as páginas e sobe um container pequeno, atrás do `caddy-proxy` que já atende a VPS.

```
Internet ─▶ Cloudflare ─HTTPS─▶ caddy-proxy (rede proxy-net) ─▶ tauatech_site:80
```

Siga na ordem. O site continua na Vercel até o passo 4, então dá para parar antes dele sem tirar nada do ar.

## 1. Criar a stack

No Portainer, em **Stacks → Add stack → Repository**:

| Campo | Valor |
|---|---|
| Name | `tauatech-site` |
| Repository URL | `https://github.com/ferteles/tawaTech` |
| Repository reference | `refs/heads/main` |
| Compose path | `docker-compose.yml` |

O repositório é público, então não precisa de token nem de variáveis. Clique em **Deploy the stack** e espere o container `tauatech_site` ficar **healthy**.

## 2. Testar antes de mudar o domínio

Na VPS:

```bash
docker run --rm --network proxy-net curlimages/curl -sI http://tauatech_site/servicos
```

Tem que responder `200 OK`.

## 3. Avisar o caddy-proxy

No `Caddyfile` do `caddy-proxy` global, acrescente:

```
tauatech.com {
	reverse_proxy tauatech_site:80
}

www.tauatech.com {
	redir https://tauatech.com{uri} permanent
}
```

Recarregue o Caddy. Enquanto o domínio ainda aponta para a Vercel, ele pode registrar falhas ao pedir o certificado. É esperado, e ele tenta de novo depois do passo 4.

## 4. Mudar o DNS na Cloudflare

**Antes, anote os valores atuais** de `tauatech.com` e `www`. São eles que trazem o site de volta para a Vercel, se precisar.

1. `tauatech.com`: troque o registro **A** pelo IP da VPS, com a nuvem **cinza** (DNS only).
2. `www`: mantenha o **CNAME** para `tauatech.com`, também cinza.
3. Se houver registro **AAAA** para `tauatech.com`, apague, a não ser que seja o IPv6 da VPS.
4. Não mexa em `app`, `mail` nem nos registros **MX** e **TXT**.

Espere `https://tauatech.com` e `https://www.tauatech.com` abrirem com cadeado. Só então ligue a nuvem laranja nos dois, se quiser a proteção da Cloudflare, como no `app`. Em SSL/TLS, o modo precisa ser **Full (strict)**.

## 5. Conferir

```bash
curl -sI https://tauatech.com/servicos
```

A resposta não pode mais ter `x-vercel-id`. Confira também `/en`, `/es`, uma página que não existe e o endereço com `www`.

## 6. Desligar a Vercel

Deixe a Vercel como está por alguns dias. Para voltar atrás, basta devolver os valores antigos do DNS.

Quando estiver tudo certo, em **Settings → Git** do projeto na Vercel, desligue a ligação com o repositório. Depois, apague `vercel.json` daqui.

## Atualizar o site

Enquanto a Vercel publicava sozinha a cada envio para a `main`, na VPS é preciso atualizar a stack: abra `tauatech-site` no Portainer e use **Pull and redeploy**. Para automatizar, ligue **GitOps updates** na stack, com consulta periódica ao repositório.
