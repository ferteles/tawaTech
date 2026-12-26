/** A Tauá, o criador de sites. Criar e baixar é grátis; os extras são pagos. */
const app = 'https://app.tauatech.com';

export const criador = {
  /** Recebe a descrição do site em ?q= e passa pelo cadastro. */
  novoSite: `${app}/sites/new`,
  templates: 106,
  exemplos: ['Restaurante', 'Advocacia', 'Salão de beleza', 'Academia', 'Loja'],
  gratis: [
    'Escolher entre 106 templates',
    'Mudar textos, cores e fotos, no chat ou direto na tela',
    'Ver como fica no computador e no celular',
    'Baixar o site pronto',
    'Hospedar onde quiser',
  ],
};

export const extras = [
  { nome: 'Seu domínio', texto: 'O site abre no endereço da sua empresa, como www.suaempresa.com.br.', botao: 'Quero meu domínio', assunto: 'Ligar meu domínio' },
  { nome: 'Site no ar', texto: 'A gente publica no servidor da TauáTech, e você não precisa cuidar de hospedagem.', botao: 'Quero meu site no ar', assunto: 'Colocar meu site no ar' },
  { nome: 'Mudança sob medida', texto: 'O que o criador não faz: uma função específica, um formulário diferente, a ligação com outro programa.', botao: 'Quero uma mudança', assunto: 'Mudança no meu site' },
];

/** Assuntos do formulário de contato ligados ao site grátis. */
export const assuntosSite = [...extras.map((e) => e.assunto), 'Dúvida sobre o site grátis'];
