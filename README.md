# Site da TauáTech

Site estático em [Astro](https://astro.build), publicado em https://tauatech.com.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # abre o que foi gerado
```

Precisa do Node 22.22 ou mais novo.

Para publicar na VPS, siga [docs/deploy-vps.md](docs/deploy-vps.md).

## Onde mudar o quê

| O quê | Arquivo |
|---|---|
| Textos em português, inglês e espanhol | `src/i18n/pt.ts`, `en.ts` e `es.ts` |
| WhatsApp, e-mail, razão social, CNPJ e endereço do app | `src/data/empresa.ts` |
| Seções da home | `src/paginas/Home.astro` e `src/components/` |
| Página de cada serviço | `src/paginas/Servico.astro` |
| Telas do painel na página de Infraestrutura | `src/components/PainelOps.astro` e `src/assets/ops/` |
| Cores, fonte e espaços | `src/styles/global.css` |

O português fica na raiz; os outros idiomas, em `/en` e `/es`. Para mudar um texto, mude nos três arquivos. O `id` de cada serviço é o mesmo em todos; o `slug`, que forma o endereço, é traduzido.

As cores seguem o manual da marca v1.1. Nos botões usamos o Carmim (`#C4001A`), porque o texto branco sobre o Vermelho Tauá (`#FF0000`) fica abaixo do contraste mínimo.

O formulário de contato envia por e-mail direto do site: `servidor/contato.mjs` roda no mesmo container e manda para `falecom@tauatech.com`. O usuário e a senha do e-mail ficam no `.env` da VPS ([docs/deploy-vps.md](docs/deploy-vps.md#formulário-de-contato)). Para testar aqui, crie um `.env` igual e rode `npm run contato` junto com `npm run dev`.

O site usa o Microsoft Clarity (`src/data/clarity.ts`), no mesmo projeto do app Tauá, e o Google AdSense com anúncios automáticos (`src/data/anuncios.ts`). Os dois só rodam em `tauatech.com`. Mudou o que eles fazem? Atualize a política (`src/data/privacidade.ts`).

No Espaço Econômico Europeu, no Reino Unido e na Suíça, o AdSense mostra uma mensagem de consentimento, que se edita na conta em **Privacidade e mensagens**. Lá, o Clarity só carrega depois do aceite, e para isso o modo de consentimento precisa estar ligado para análise nas configurações da mensagem. Nos outros países, os dois carregam sem aviso.
