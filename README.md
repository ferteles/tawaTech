# Site da TauáTech

Site estático em [Astro](https://astro.build), publicado em https://tauatech.com.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # abre o que foi gerado
```

Precisa do Node 22.22 ou mais novo.

## Onde mudar o quê

| O quê | Arquivo |
|---|---|
| Textos dos serviços (home, páginas e formulário) | `src/data/servicos.ts` |
| Site grátis, extras pagos e endereço do app | `src/data/criador.ts` |
| WhatsApp, e-mail, razão social e CNPJ | `src/data/empresa.ts` |
| Seções da home | `src/pages/index.astro` e `src/components/` |
| Página de cada serviço | `src/pages/servicos/[slug].astro` |
| Cores, fonte e espaços | `src/styles/global.css` |

As cores seguem o manual da marca v1.1. Nos botões usamos o Carmim (`#C4001A`), porque o texto branco sobre o Vermelho Tauá (`#FF0000`) fica abaixo do contraste mínimo.

O site não usa cookies nem ferramenta de análise. Antes de ligar uma, é preciso ter aviso de cookies e política de privacidade.
