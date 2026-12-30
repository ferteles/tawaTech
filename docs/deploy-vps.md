# Deploy do tauatech.com na VPS

O site sobe pelo painel da VPS (Taua Ops, em `ops.tauatech.com`), como um projeto próprio, separado do app Tauá. O painel clona este repositório, usa o `Dockerfile` daqui, cria o `docker-compose.yml` e o `.env` na VPS e acrescenta o domínio ao `caddy-proxy`.

```
Internet ─▶ Cloudflare ─▶ caddy-proxy (HTTPS) ─▶ tauatech-site_app:80
```

Não crie um `docker-compose.yml` neste repositório: ele entraria em conflito com o que o painel gera.

Siga na ordem. O site continua na Vercel até o passo 3, então dá para parar antes dele sem tirar nada do ar.

## 1. Liberar o domínio no Caddyfile

O `Caddyfile` da VPS tinha um bloco antigo, de um WordPress:

```
tauatech.com, www.tauatech.com {
    reverse_proxy host.docker.internal:8113
}
```

Enquanto ele existir, o painel recusa a criação com o aviso "O domínio já está em uso no Caddyfile". O painel não edita esse arquivo, então use o terminal da VPS:

```bash
cp /home/admin/proxy/Caddyfile /home/admin/proxy/Caddyfile.antes-do-site
```

```bash
nano /home/admin/proxy/Caddyfile
```

Apague só esse bloco e salve. Não use `sed -i`: ele troca o arquivo por outro, e o Caddy continua lendo o antigo. Depois, confira e recarregue:

```bash
docker exec caddy-proxy caddy validate --config /etc/caddy/Caddyfile
```

```bash
docker exec caddy-proxy caddy reload --config /etc/caddy/Caddyfile
```

Não apague o WordPress antigo nesta etapa. Veja antes se ele tem algo a guardar.

## 2. Criar o site no painel

Em **Sites & Projetos → Novo Site (WP / Node)**, escolha **Node.js / Next / React** e **Clonar Repositório Git**:

| Campo | Valor |
|---|---|
| Domínio Principal | `tauatech.com` |
| Slug / Nome da Stack | `tauatech-site` |
| Incluir subdomínio www. | marcado |
| Domínio atrás da Cloudflare | marcado |
| URL do Repositório Git | `https://github.com/ferteles/tawaTech.git` |
| Branch | `main` |
| Token GitHub | vazio (o repositório é público) |
| **Porta Interna** | **`80`** (o painel sugere outra) |
| Banco de Dados e Redis | nenhum |
| RAM Limite App | `256m` |

Espere terminar com "Site publicado com sucesso". Confira na VPS, antes de mudar o domínio:

```bash
docker exec tauatech-site_app wget -S -q --spider http://127.0.0.1/servicos
```

Tem que responder `200 OK`.

### Formulário de contato

O botão "Mandar por e-mail" envia pelo servidor de e-mail da VPS. No painel, abra o projeto, acrescente estas linhas ao `.env` e use **Aplicar compose / .env**:

```
SMTP_USER=conta@tauatech.com
SMTP_PASS=senha-da-conta
```

Use uma conta só para isso, como `site@tauatech.com`, para não deixar aqui a senha da caixa principal. Se a senha tiver `$` ou `#`, ponha entre aspas simples.

Também dá para mudar `SMTP_HOST` (padrão `mail.tauatech.com`), `SMTP_PORT` (`587`), `SMTP_FROM` (a própria conta) e `CONTATO_PARA` (`falecom@tauatech.com`).

Confira:

```bash
docker logs tauatech-site_app 2>&1 | grep contato
```

Tem que aparecer `envio por mail.tauatech.com:587`. Sem usuário e senha, o site funciona igual, mas o formulário avisa que não deu para enviar e oferece o WhatsApp.

## 3. Mudar o DNS na Cloudflare

**Antes, anote os valores atuais** de `tauatech.com` e `www`. São eles que trazem o site de volta para a Vercel, se precisar.

1. `tauatech.com`: troque o registro **A** pelo IP da VPS, com a nuvem **cinza** (DNS only).
2. `www`: mantenha o **CNAME** para `tauatech.com`, também cinza.
3. Se houver registro **AAAA** para `tauatech.com`, apague, a não ser que seja o IPv6 da VPS.
4. Não mexa em `app`, `ops`, `mail`, `capi`, nos outros subdomínios nem nos registros **MX** e **TXT**.

O certificado sai quando o DNS já aponta para a VPS. Isso pode levar alguns minutos, e até lá o navegador mostra erro de segurança. Se demorar, recarregue o Caddy com `--force`:

```bash
docker exec caddy-proxy caddy reload --force --config /etc/caddy/Caddyfile
```

Quando `https://tauatech.com` e `https://www.tauatech.com` abrirem com cadeado, ligue a nuvem laranja nos dois, como no `app`. Com ela, **Always Use HTTPS** (em SSL/TLS → Edge Certificates) leva quem digita `http://` para o endereço seguro. O `Caddyfile` criado pelo painel não faz isso sozinho.

### Páginas mais rápidas (opcional)

A Cloudflare não guarda páginas HTML por conta própria, e cada visita vai até a VPS. Para ela guardar, abra **Caching → Cache Rules**, crie uma regra e use:

- **Quando:** Hostname é igual a `tauatech.com` (só ele: `app` e `sites` não podem entrar)
- **Então:** *Eligible for cache*
- **Edge TTL:** usar o cabeçalho do servidor (*Use cache-control header if present*)

O site pede 5 minutos (`Cloudflare-CDN-Cache-Control`, em `docker/Caddyfile`). Depois de publicar, a versão nova pode levar esse tempo para aparecer; para ver na hora, use **Caching → Configuration → Purge Everything**.

## 4. Conferir

```bash
curl -sI https://tauatech.com/servicos
```

A resposta não pode mais ter `x-vercel-id`. Confira também `/en`, `/es`, uma página que não existe e o endereço com `www`, que deve levar ao principal.

## 5. Desligar a Vercel

Deixe a Vercel como está por alguns dias. Para voltar atrás, basta devolver os valores antigos do DNS.

Quando estiver tudo certo, em **Settings → Git** do projeto na Vercel, desligue a ligação com o repositório. Depois, apague `vercel.json` daqui.

## Atualizar o site

Na VPS, um envio para a `main` não publica sozinho. Abra o projeto no painel e use **Baixar do Git e publicar**.
