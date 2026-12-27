import type { Textos } from '../i18n';

export type TextosMensagem = Pick<Textos['contato'], 'ola' | 'sou' | 'sobre' | 'projeto' | 'assuntoEmail'>;

/** Mensagem que abre no WhatsApp ou no e-mail. */
export function montarMensagem(t: TextosMensagem, assunto = '', nome = '', texto = '') {
  const abertura = [t.ola, nome && t.sou.replace('{x}', () => nome), assunto ? t.sobre.replace('{x}', () => assunto) : t.projeto];
  return [abertura.filter(Boolean).join(' '), texto].filter(Boolean).join('\n\n');
}
