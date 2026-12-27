export const empresa = {
  nome: 'TauáTech',
  site: 'https://tauatech.com',
  razaoSocial: 'Tawa Tinga Tecnologia e Cultura LTDA',
  cnpj: '13.059.129/0001-17',
  email: 'falecom@tauatech.com',
  telefone: '+55 61 98200-9880',
  whatsapp: '5561982009880',
};

/** Onde começa um site na Tauá. Recebe a descrição em ?q= e passa pelo cadastro. */
export const NOVO_SITE = 'https://app.tauatech.com/sites/new';

/** Link do WhatsApp com a mensagem já escrita. */
export const linkWhatsApp = (mensagem: string) => `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Conta do Google AdSense: a meta tag no Base.astro e o /ads.txt confirmam que o site é nosso. */
export const ADSENSE = 'pub-5888892627677961';
