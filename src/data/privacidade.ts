import type { Idioma } from '../i18n';
import { empresa } from './empresa';

/** Política de privacidade deste site (não a do app Tauá). Os parágrafos e itens aceitam HTML. */
interface Politica { titulo: string; descricao: string; data: string; intro: string; secoes: { titulo: string; textos?: string[]; itens?: string[] }[] }

const a = (url: string, texto: string) => `<a href="${url}" target="_blank" rel="noopener">${texto}</a>`;
const email = `<!--email_off--><a href="mailto:${empresa.email}">${empresa.email}</a><!--/email_off-->`;
const quem = `<strong>${empresa.razaoSocial}</strong>, CNPJ ${empresa.cnpj}`;
const GOOGLE = 'https://policies.google.com/technologies/partner-sites';
const PREFERENCIAS = 'https://www.google.com/settings/ads';
const FORNECEDORES = 'https://www.aboutads.info/choices/';
const MICROSOFT = 'https://privacy.microsoft.com/privacystatement';

export const privacidade: Record<Idioma, Politica> = {
  pt: {
    titulo: 'Política de privacidade',
    descricao: 'Quais dados o site da TauáTech usa, para quê, com quem compartilha e como você pode recusar cookies ou pedir a exclusão.',
    data: 'Última atualização: 30 de dezembro de 2026',
    intro: `Esta política vale para o site tauatech.com, da ${quem}. Ela segue a Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018). Para falar sobre privacidade, escreva para ${email}.`,
    secoes: [
      { titulo: 'Quais dados usamos', itens: [
        '<strong>Acesso:</strong> o nosso servidor e a Cloudflare recebem o seu endereço IP e os dados do navegador, para entregar e proteger as páginas. A Cloudflare também informa o país da visita, para sabermos quando pedir consentimento.',
        '<strong>Uso das páginas:</strong> o Microsoft Clarity registra cliques, rolagem, páginas visitadas e gravações da navegação, para entendermos o que melhorar. O que você digita nos formulários aparece escondido.',
        '<strong>Anúncios:</strong> o Google AdSense recebe o endereço IP, os dados do navegador, o endereço da página e identificadores guardados em cookies, para escolher, mostrar e medir os anúncios.',
        '<strong>Contato:</strong> pelo WhatsApp, o formulário só abre a mensagem pronta no seu aplicativo. Por e-mail, o site nos envia o que você escreveu: nome, e-mail, assunto e mensagem. Nada fica guardado no site, e usamos a conversa para responder. Para barrar abusos, o endereço IP fica alguns minutos na memória do servidor.',
        '<strong>Caixa “Que site você quer criar?”:</strong> o texto vai para a Tauá, o nosso criador de sites, em app.tauatech.com.',
      ] },
      { titulo: 'Cookies e anúncios', textos: [
        'O Clarity e o AdSense são carregados quando você abre o site e guardam cookies no seu navegador. Na Europa, isso depende da sua escolha.',
        '<strong>Na Europa:</strong> no Espaço Econômico Europeu, no Reino Unido e na Suíça, uma mensagem do Google pede o seu consentimento. O Clarity só é carregado se você aceitar. Se você recusar, os anúncios não são personalizados. Para mudar a escolha, use a opção de privacidade e cookies nas páginas com anúncios.',
        `Fornecedores terceiros, inclusive o Google, usam cookies para mostrar anúncios com base nas suas visitas anteriores a este e a outros sites. Os cookies de publicidade permitem que o Google e os parceiros dele mostrem anúncios com base nessas visitas. Veja ${a(GOOGLE, 'como o Google usa os dados')}.`,
      ], itens: [
        `Para desativar os anúncios personalizados do Google, use as ${a(PREFERENCIAS, 'configurações de anúncios')}.`,
        `Para outros fornecedores, use ${a(FORNECEDORES, 'aboutads.info')}.`,
        'Para recusar todos os cookies, bloqueie-os ou apague-os nas configurações do navegador. O site funciona do mesmo jeito.',
      ] },
      { titulo: 'Com quem compartilhamos', textos: [
        `Com a Cloudflare, a Microsoft (${a(MICROSOFT, 'política de privacidade')}) e o Google e os parceiros de publicidade dele, só para o que está descrito acima. Essas empresas podem tratar os dados fora do Brasil, por exemplo nos Estados Unidos. Também podemos compartilhar dados com autoridades, quando a lei exigir. Não vendemos os seus dados.`,
      ] },
      { titulo: 'Por quanto tempo', itens: [
        'Clarity: gravações por 30 dias; gravações marcadas ou de amostra, cliques e mapas de calor por 9 meses.',
        'Anúncios: nos prazos do Google. Nós recebemos só relatórios somados, sem identificar pessoas.',
        'Conversas por WhatsApp, Telegram, Signal ou e-mail: enquanto forem necessárias para o atendimento ou o contrato, ou até você pedir a exclusão, salvo quando a lei exigir guardar.',
      ] },
      { titulo: 'Seus direitos', textos: [
        `Você pode pedir, sem custo, a confirmação de que usamos os seus dados, o acesso a eles, a correção, a exclusão, a portabilidade e informações sobre o compartilhamento, e pode se opor a um uso. Escreva para ${email}. Respondemos em até 15 dias. Se não ficar satisfeito, você pode reclamar à ${a('https://www.gov.br/anpd', 'ANPD')}.`,
      ] },
      { titulo: 'Mudanças', textos: ['Podemos atualizar esta política. A data da última atualização fica no topo.'] },
    ],
  },
  en: {
    titulo: 'Privacy policy',
    descricao: 'What data the TauáTech website uses, why, who it is shared with and how you can refuse cookies or ask for your data to be deleted.',
    data: 'Last updated: December 30, 2026',
    intro: `This policy covers the website tauatech.com, run by ${quem} (Brazil). It follows the Brazilian data protection law (LGPD, Law 13,709/2018). For any privacy question, write to ${email}.`,
    secoes: [
      { titulo: 'What data we use', itens: [
        '<strong>Access:</strong> our server and Cloudflare receive your IP address and browser details, to deliver and protect the pages. Cloudflare also tells us the country of the visit, so we know when to ask for consent.',
        '<strong>Page use:</strong> Microsoft Clarity records clicks, scrolling, pages visited and recordings of the visit, so we can see what to improve. What you type in forms is hidden.',
        '<strong>Ads:</strong> Google AdSense receives your IP address, browser details, the page address and identifiers stored in cookies, to choose, show and measure ads.',
        '<strong>Contact:</strong> on WhatsApp, the form only opens the message ready in your app. By email, the website sends us what you wrote: name, email, subject and message. Nothing is stored on the website, and we use the conversation to reply. To block abuse, the IP address stays in the server’s memory for a few minutes.',
        '<strong>“What website do you want to create?” box:</strong> the text goes to Tauá, our website builder, at app.tauatech.com.',
      ] },
      { titulo: 'Cookies and ads', textos: [
        'Clarity and AdSense load when you open the website and store cookies in your browser. In Europe, this depends on your choice.',
        '<strong>In Europe:</strong> in the European Economic Area, the United Kingdom and Switzerland, a message from Google asks for your consent. Clarity only loads if you accept. If you refuse, ads are not personalized. To change your choice, use the privacy and cookie settings option on the pages with ads.',
        `Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this and other websites. Advertising cookies enable Google and its partners to serve ads based on those visits. See ${a(GOOGLE, 'how Google uses data')}.`,
      ], itens: [
        `To turn off personalized ads from Google, use ${a(PREFERENCIAS, 'Ads Settings')}.`,
        `For other vendors, use ${a(FORNECEDORES, 'aboutads.info')}.`,
        'To refuse all cookies, block or delete them in your browser settings. The website works the same way.',
      ] },
      { titulo: 'Who we share it with', textos: [
        `Cloudflare, Microsoft (${a(MICROSOFT, 'privacy statement')}), and Google and its advertising partners, only for what is described above. These companies may process data outside Brazil, for example in the United States. We may also share data with authorities when the law requires it. We do not sell your data.`,
      ] },
      { titulo: 'For how long', itens: [
        'Clarity: recordings for 30 days; favorited or sampled recordings, clicks and heatmaps for 9 months.',
        'Ads: for as long as Google sets. We only receive aggregated reports that do not identify anyone.',
        'WhatsApp, Telegram, Signal or email conversations: while needed for support or a contract, or until you ask us to delete them, unless the law requires us to keep them.',
      ] },
      { titulo: 'Your rights', textos: [
        `Free of charge, you can ask us to confirm that we use your data, to access, correct, delete or port it, and to tell you who it is shared with. You can also object to a use. Write to ${email}. We reply within 15 days. If you are not satisfied, you can complain to the ${a('https://www.gov.br/anpd', 'ANPD')}, the Brazilian data protection authority.`,
      ] },
      { titulo: 'Changes', textos: ['We may update this policy. The date of the last update is at the top.'] },
    ],
  },
  es: {
    titulo: 'Política de privacidad',
    descricao: 'Qué datos usa el sitio de TauáTech, para qué, con quién los comparte y cómo puedes rechazar las cookies o pedir su eliminación.',
    data: 'Última actualización: 30 de diciembre de 2026',
    intro: `Esta política se aplica al sitio tauatech.com, de ${quem} (Brasil). Sigue la ley brasileña de protección de datos (LGPD, Ley 13.709/2018). Para hablar de privacidad, escribe a ${email}.`,
    secoes: [
      { titulo: 'Qué datos usamos', itens: [
        '<strong>Acceso:</strong> nuestro servidor y Cloudflare reciben tu dirección IP y los datos del navegador, para entregar y proteger las páginas. Cloudflare también informa el país de la visita, para saber cuándo pedir consentimiento.',
        '<strong>Uso de las páginas:</strong> Microsoft Clarity registra clics, desplazamiento, páginas visitadas y grabaciones de la navegación, para saber qué mejorar. Lo que escribes en los formularios aparece oculto.',
        '<strong>Anuncios:</strong> Google AdSense recibe la dirección IP, los datos del navegador, la dirección de la página e identificadores guardados en cookies, para elegir, mostrar y medir los anuncios.',
        '<strong>Contacto:</strong> por WhatsApp, el formulario solo abre el mensaje listo en tu aplicación. Por correo, el sitio nos envía lo que escribiste: nombre, correo, asunto y mensaje. Nada queda guardado en el sitio, y usamos la conversación para responder. Para frenar abusos, la dirección IP queda unos minutos en la memoria del servidor.',
        '<strong>Caja “¿Qué sitio quieres crear?”:</strong> el texto va a Tauá, nuestro creador de sitios, en app.tauatech.com.',
      ] },
      { titulo: 'Cookies y anuncios', textos: [
        'Clarity y AdSense se cargan cuando abres el sitio y guardan cookies en tu navegador. En Europa, esto depende de tu elección.',
        '<strong>En Europa:</strong> en el Espacio Económico Europeo, el Reino Unido y Suiza, un mensaje de Google pide tu consentimiento. Clarity solo se carga si aceptas. Si lo rechazas, los anuncios no son personalizados. Para cambiar tu elección, usa la opción de privacidad y cookies en las páginas con anuncios.',
        `Proveedores externos, incluido Google, usan cookies para mostrar anuncios según tus visitas anteriores a este y a otros sitios. Las cookies de publicidad permiten que Google y sus socios muestren anuncios según esas visitas. Mira ${a(GOOGLE, 'cómo usa Google los datos')}.`,
      ], itens: [
        `Para desactivar los anuncios personalizados de Google, usa la ${a(PREFERENCIAS, 'configuración de anuncios')}.`,
        `Para otros proveedores, usa ${a(FORNECEDORES, 'aboutads.info')}.`,
        'Para rechazar todas las cookies, bloquéalas o bórralas en la configuración del navegador. El sitio funciona igual.',
      ] },
      { titulo: 'Con quién los compartimos', textos: [
        `Con Cloudflare, Microsoft (${a(MICROSOFT, 'política de privacidad')}) y Google y sus socios de publicidad, solo para lo descrito arriba. Estas empresas pueden tratar los datos fuera de Brasil, por ejemplo en Estados Unidos. También podemos compartir datos con autoridades, cuando la ley lo exija. No vendemos tus datos.`,
      ] },
      { titulo: 'Por cuánto tiempo', itens: [
        'Clarity: grabaciones por 30 días; grabaciones marcadas o de muestra, clics y mapas de calor por 9 meses.',
        'Anuncios: en los plazos de Google. Solo recibimos informes agregados, que no identifican a nadie.',
        'Conversaciones por WhatsApp, Telegram, Signal o correo: mientras sean necesarias para la atención o el contrato, o hasta que pidas eliminarlas, salvo que la ley exija guardarlas.',
      ] },
      { titulo: 'Tus derechos', textos: [
        `Puedes pedir, sin costo, la confirmación de que usamos tus datos, el acceso, la corrección, la eliminación, la portabilidad e información sobre con quién los compartimos, y puedes oponerte a un uso. Escribe a ${email}. Respondemos en un máximo de 15 días. Si no quedas conforme, puedes reclamar ante la ${a('https://www.gov.br/anpd', 'ANPD')}, la autoridad brasileña.`,
      ] },
      { titulo: 'Cambios', textos: ['Podemos actualizar esta política. La fecha de la última actualización está al inicio.'] },
    ],
  },
};
