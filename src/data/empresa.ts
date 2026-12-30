export const empresa = {
  nome: 'TauáTech',
  site: 'https://tauatech.com',
  razaoSocial: 'Tawa Tinga Tecnologia e Cultura LTDA',
  cnpj: '13.059.129/0001-17',
  email: 'falecom@tauatech.com',
  telefone: '+55 61 98200-9880',
  whatsapp: '5561982009880',
};

/** Home da Tauá: destino dos botões "Criar site grátis". */
export const APP = 'https://app.tauatech.com/';

/** Onde começa um site já com a descrição, em ?q=. Passa pelo cadastro. */
export const NOVO_SITE = `${APP}sites/new`;

/** Link do WhatsApp com a mensagem já escrita. */
export const linkWhatsApp = (mensagem: string) => `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/** Telegram e Signal no mesmo número. Eles não aceitam mensagem já escrita no link. */
export const linkTelegram = `https://t.me/+${empresa.whatsapp}`;
export const linkSignal = `https://signal.me/#p/+${empresa.whatsapp}`;

/** Conta do Google AdSense: a meta tag no Base.astro e o /ads.txt confirmam que o site é nosso. */
export const ADSENSE = 'pub-5888892627677961';
