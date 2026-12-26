export const empresa = {
  nome: 'TauáTech',
  razaoSocial: 'Tawa Tinga Tecnologia e Cultura LTDA',
  cnpj: '13.059.129/0001-17',
  email: 'falecom@tauatech.com',
  telefone: '+55 61 98200-9880',
  whatsapp: '5561982009880',
};

/** Assunto do formulário para quem chega pela seção da Tauá. */
export const ASSUNTO_TAUA = 'Tauá, o criador de sites';

/** Link do WhatsApp com a mensagem já escrita. */
export const linkWhatsApp = (mensagem = 'Olá! Vim pelo site e quero conversar sobre um projeto.') =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;
