/** Camadas do desenho, de cima para baixo: site, sistema, integrações, dados, infraestrutura. */
export type Camada = 0 | 1 | 2 | 3 | 4;

/** Que camadas acendem na página de cada serviço. */
export const camadasDoServico: Record<string, Camada[]> = {
  'sites-e-portais': [0],
  'lojas-virtuais': [0, 1],
  'sistemas-e-aplicativos': [1],
  'integracoes': [2],
  'automacao-e-ia': [1, 2],
  'dados-e-metricas': [3],
  'manutencao-e-evolucao': [0, 1],
  'infraestrutura-e-devops': [4],
  'recuperacao-de-sistemas': [1, 4],
};
