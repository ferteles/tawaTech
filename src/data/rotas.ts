/** Endereço limpo da página: o build gera `/index.html` e `/servicos.html`, o site mostra `/` e `/servicos`. */
export const caminhoLimpo = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/';
