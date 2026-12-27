import { pt, type Textos } from './pt';
import { en } from './en';
import { es } from './es';

export type { Textos };
export type Idioma = 'pt' | 'en' | 'es';
export const idiomas: Record<Idioma, Textos> = { pt, en, es };

/** Endereço limpo da página: o build gera `/index.html` e `/servicos.html`, o site mostra `/` e `/servicos`. */
export const caminhoLimpo = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/';

/** Página do site, sem depender do idioma. */
export type Pagina = { tipo: 'home' } | { tipo: 'servicos' } | { tipo: 'servico'; id: string } | { tipo: 'privacidade' };

const juntar = (...partes: string[]) => '/' + partes.filter(Boolean).join('/');

/** Endereço de uma página num idioma. O português fica na raiz. */
export function endereco(idioma: Idioma, pagina: Pagina): string {
  const t = idiomas[idioma];
  const raiz = idioma === 'pt' ? '' : idioma;
  if (pagina.tipo === 'home') return juntar(raiz);
  if (pagina.tipo === 'servicos') return juntar(raiz, t.rotas.servicos);
  if (pagina.tipo === 'privacidade') return juntar(raiz, t.rotas.privacidade);
  const servico = t.grupos.flatMap((g) => g.servicos).find((s) => s.id === pagina.id)!;
  return juntar(raiz, t.rotas.servicos, servico.slug);
}

export const todasAsPaginas: Pagina[] = [
  { tipo: 'home' },
  { tipo: 'servicos' },
  ...pt.grupos.flatMap((g) => g.servicos).map((s) => ({ tipo: 'servico' as const, id: s.id })),
  { tipo: 'privacidade' },
];

/** Textos e atalhos de endereço para a página que está sendo gerada. */
export function usar(url: URL) {
  const primeiro = caminhoLimpo(url.pathname).split('/')[1];
  const idioma: Idioma = primeiro === 'en' || primeiro === 'es' ? primeiro : 'pt';
  return {
    idioma,
    t: idiomas[idioma],
    home: endereco(idioma, { tipo: 'home' }),
    /** Link para uma seção da home. */
    secao: (id: string) => `${endereco(idioma, { tipo: 'home' })}#${id}`,
    servicos: endereco(idioma, { tipo: 'servicos' }),
    privacidade: endereco(idioma, { tipo: 'privacidade' }),
    servico: (id: string) => endereco(idioma, { tipo: 'servico', id }),
  };
}
