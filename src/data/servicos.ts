/** Camadas do desenho, de cima para baixo: site, sistema, integrações, dados, infraestrutura. */
export type Camada = 0 | 1 | 2 | 3 | 4;

export interface Servico {
  slug: string;
  nome: string;
  /** Como o nome aparece no meio de uma frase. */
  emFrase: string;
  /** O problema, na voz do cliente. */
  problema: string;
  descricao: string;
  recebe: string[];
  /** Situações em que o serviço ajuda. */
  quando: string[];
  /** O que vale a pena ter em mãos para a primeira conversa. */
  prepare: string[];
  camadas: Camada[];
  /** Título e descrição para o Google. */
  seo: { titulo: string; descricao: string };
}

export interface Grupo {
  id: string;
  nome: string;
  resumo: string;
  servicos: Servico[];
}

export const grupos: Grupo[] = [
  {
    id: 'criar',
    nome: 'Criar',
    resumo: 'O que o seu cliente vê e usa.',
    servicos: [
      {
        slug: 'sites-e-portais',
        nome: 'Sites e portais',
        emFrase: 'sites e portais',
        problema: 'Um site simples não dá conta do que a empresa precisa.',
        descricao:
          'Site ou portal feito do zero para a sua marca, com área restrita quando precisa e um painel para a sua equipe atualizar.',
        recebe: ['Design feito para a sua marca', 'Painel para editar textos e páginas', 'Área com login, quando precisa', 'SEO e carregamento rápido'],
        quando: [
          'O site atual não explica o que a empresa faz hoje.',
          'Mudar um texto depende de outra pessoa.',
          'Clientes, alunos ou associados precisam de uma área só deles.',
        ],
        prepare: ['O que a pessoa deve fazer depois de ver o site', 'Quem vai atualizar o conteúdo', 'Sites de que você gosta e de que não gosta'],
        camadas: [0],
        seo: { titulo: 'Sites e portais sob medida', descricao: 'Sites e portais feitos do zero para a sua marca, com área restrita e painel para a sua equipe atualizar o conteúdo.' },
      },
      {
        slug: 'lojas-virtuais',
        nome: 'Lojas virtuais',
        emFrase: 'lojas virtuais',
        problema: 'Cada venda vira trabalho manual para alguém.',
        descricao: 'Loja virtual com pagamento, frete e estoque no mesmo lugar, do catálogo à entrega.',
        recebe: ['Loja com pagamento e frete', 'Catálogo e controle de estoque', 'Painel de pedidos', 'Medição de vendas configurada'],
        quando: [
          'Os pedidos chegam por mensagem e se perdem.',
          'O estoque do site não bate com o da loja física.',
          'A loja atual é lenta ou difícil de usar no celular.',
        ],
        prepare: ['Quantos produtos você vende e como eles variam', 'Como você entrega e como recebe hoje', 'Quais programas controlam estoque e notas'],
        camadas: [0, 1],
        seo: { titulo: 'Criação de lojas virtuais', descricao: 'Loja virtual com pagamento, frete, catálogo e estoque no mesmo lugar, e painel para acompanhar os pedidos.' },
      },
      {
        slug: 'sistemas-e-aplicativos',
        nome: 'Sistemas e aplicativos',
        emFrase: 'sistemas e aplicativos',
        problema: 'As ferramentas prontas não acompanham o jeito da empresa trabalhar.',
        descricao: 'Sistemas web e aplicativos para iPhone e Android, desenhados a partir da rotina de quem vai usar.',
        recebe: ['Levantamento das regras com quem usa', 'Protótipo das telas antes do código', 'Painel administrativo', 'Código-fonte e documentação'],
        quando: [
          'A operação depende de planilhas que só uma pessoa entende.',
          'A equipe usa três programas para fazer uma tarefa.',
          'O seu cliente precisa de um aplicativo para usar o serviço.',
        ],
        prepare: ['Como a tarefa é feita hoje, passo a passo', 'Quem vai usar e em que aparelho', 'O que não pode faltar na primeira versão'],
        camadas: [1],
        seo: { titulo: 'Sistemas e aplicativos sob medida', descricao: 'Sistemas web e aplicativos para iPhone e Android feitos para a rotina da sua empresa, com protótipo antes do código.' },
      },
    ],
  },
  {
    id: 'conectar',
    nome: 'Conectar',
    resumo: 'O que faz tudo conversar.',
    servicos: [
      {
        slug: 'integracoes',
        nome: 'Integrações',
        emFrase: 'integrações',
        problema: 'A mesma informação é digitada em três lugares.',
        descricao: 'Ligamos os programas que a empresa já usa, para o dado entrar uma vez e aparecer em todos.',
        recebe: ['Ligação entre os sistemas por API', 'Documentação do que foi ligado', 'Aviso quando algo falha'],
        quando: [
          'Alguém copia dados de um programa para outro.',
          'Os números de dois sistemas nunca batem.',
          'Um programa novo precisa conversar com o antigo.',
        ],
        prepare: ['A lista dos programas que a empresa usa', 'Que informação precisa ir de um para o outro', 'Quem tem o acesso de administrador de cada um'],
        camadas: [2],
        seo: { titulo: 'Integração de sistemas', descricao: 'Integração entre loja, ERP, CRM e outros programas da empresa, para o dado entrar uma vez e aparecer em todos.' },
      },
      {
        slug: 'automacao-e-ia',
        nome: 'Automação e IA',
        emFrase: 'automação e IA',
        problema: 'As mesmas tarefas se repetem todo dia.',
        descricao:
          'Rotinas que rodam sozinhas, com IA para ler documentos, resumir e responder dúvidas comuns. Uma pessoa confirma o que for importante.',
        recebe: ['Lista das tarefas que vale automatizar', 'Rotinas prontas e em uso', 'Conferência por uma pessoa quando precisa'],
        quando: [
          'A equipe passa horas lendo e classificando documentos.',
          'O mesmo relatório é montado à mão toda semana.',
          'As dúvidas dos clientes são quase sempre as mesmas.',
        ],
        prepare: ['Quais tarefas mais se repetem', 'Quanto tempo elas tomam por semana', 'Que decisões precisam passar por uma pessoa'],
        camadas: [1, 2],
        seo: { titulo: 'Automação de processos com IA', descricao: 'Automação de tarefas repetidas e uso de IA para ler documentos, resumir e responder dúvidas, com conferência humana.' },
      },
      {
        slug: 'dados-e-metricas',
        nome: 'Dados e métricas',
        emFrase: 'dados e métricas',
        problema: 'Ninguém sabe dizer o que está funcionando.',
        descricao: 'Organização dos dados, painéis e medição de uso, para decidir com número na mão.',
        recebe: ['Analytics e eventos configurados', 'Painel com os números do negócio', 'Relatório com gargalos e próximos passos'],
        quando: [
          'Cada área mostra um número diferente na reunião.',
          'O site recebe visitas, mas ninguém sabe de onde elas vêm.',
          'Para responder uma pergunta, alguém cruza várias planilhas.',
        ],
        prepare: ['As perguntas que você gostaria de responder', 'Onde os dados estão hoje', 'Quem vai olhar o painel e com que frequência'],
        camadas: [3],
        seo: { titulo: 'Análise de dados e métricas', descricao: 'Configuração de analytics, painéis e relatórios para a sua empresa entender o que funciona e decidir com números.' },
      },
    ],
  },
  {
    id: 'cuidar',
    nome: 'Cuidar',
    resumo: 'O que mantém no ar.',
    servicos: [
      {
        slug: 'manutencao-e-evolucao',
        nome: 'Manutenção e evolução',
        emFrase: 'manutenção e evolução',
        problema: 'Cada ajuste pequeno vira um projeto novo.',
        descricao: 'Acompanhamento depois do lançamento: correções, melhorias e atualizações de segurança.',
        recebe: ['Suporte', 'Melhorias por prioridade', 'Atualizações de segurança'],
        quando: [
          'O sistema funciona, mas ninguém cuida dele.',
          'A lista de pequenas melhorias só cresce.',
          'As atualizações estão paradas há muito tempo.',
        ],
        prepare: ['O endereço do site ou do sistema', 'O que mais incomoda hoje', 'Quem tem acesso ao código e ao servidor'],
        camadas: [0, 1],
        seo: { titulo: 'Manutenção de sites e sistemas', descricao: 'Correções, melhorias e atualizações de segurança para sites e sistemas que já estão no ar.' },
      },
      {
        slug: 'infraestrutura-e-devops',
        nome: 'Infraestrutura e DevOps',
        emFrase: 'infraestrutura e DevOps',
        problema: 'O sistema cai e ninguém sabe por quê.',
        descricao: 'Servidores, publicação e monitoramento organizados, com tudo documentado.',
        recebe: ['Publicação automatizada', 'Backup', 'Monitoramento e alertas'],
        quando: [
          'Publicar uma mudança dá medo.',
          'É o cliente que avisa quando o site sai do ar.',
          'Ninguém sabe se o backup funciona.',
        ],
        prepare: ['Onde o sistema está hospedado', 'O que acontece quando ele para', 'Quem publica as mudanças hoje'],
        camadas: [4],
        seo: { titulo: 'Infraestrutura e DevOps', descricao: 'Servidores, publicação automatizada, backup e monitoramento para manter o seu sistema no ar.' },
      },
      {
        slug: 'recuperacao-de-sistemas',
        nome: 'Recuperação de sistemas',
        emFrase: 'recuperação de sistemas',
        problema: 'O sistema é antigo e todo mundo tem medo de mexer.',
        descricao: 'Estudamos o que você tem hoje e mostramos o melhor caminho: arrumar, trocar ou refazer.',
        recebe: ['Diagnóstico por escrito', 'Lista do que está em risco', 'Plano com os próximos passos'],
        quando: [
          'Quem fez o sistema não está mais disponível.',
          'Não existe documentação.',
          'O sistema para de funcionar a cada atualização.',
        ],
        prepare: ['O que o sistema faz e quem depende dele', 'Que acessos a empresa ainda tem', 'O que já tentaram arrumar'],
        camadas: [1, 4],
        seo: { titulo: 'Recuperação de sistemas antigos', descricao: 'Diagnóstico de sistemas sem documentação ou sem manutenção, com um plano para arrumar, trocar ou refazer.' },
      },
    ],
  },
];

export const servicos = grupos.flatMap((g) => g.servicos);
export const linkServico = (slug: string) => `/servicos/${slug}`;
