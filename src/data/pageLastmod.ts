/**
 * Data padrão de última modificação para páginas institucionais, hubs, cidades e serviços.
 * Formato ISO YYYY-MM-DD exigido pelo protocolo do Sitemap (sitemaps.org).
 */
export const DEFAULT_PAGE_LASTMOD = '2026-11-04';

/**
 * Sobrescritas pontuais de lastmod por rota (sempre normalizadas, ex.: '/servicos/cameras-de-seguranca').
 * Serve para registrar quando uma página específica (institucional, cidade, serviço ou hub)
 * sofrer atualização substancial de conteúdo em data posterior à data padrão.
 */
export const PAGE_LASTMOD_OVERRIDES: Record<string, string> = {
  '/': '2026-11-10',
  '/cidades': '2026-11-10',
  '/cidades/curitiba': '2026-11-10',
  '/cidades/pinhais': '2026-11-10',
  '/cidades/sao-jose-dos-pinhais': '2026-11-10',
  '/cidades/araucaria': '2026-11-10',
  '/cidades/almirante-tamandare': '2026-11-10',
  '/cidades/colombo': '2026-11-10',
  '/cidades/campo-largo': '2026-11-10',
  '/cidades/fazenda-rio-grande': '2026-11-10',
  '/cidades/campo-magro': '2026-11-10',
  '/cidades/quatro-barras': '2026-11-10',
  '/cidades/campina-grande-do-sul': '2026-11-10',
  '/servicos/cameras-de-seguranca': '2026-11-10',
  '/servicos/cameras-de-seguranca/residencial': '2026-11-09',
  '/servicos/cameras-de-seguranca/comercial': '2026-11-09',
  '/servicos/cameras-de-seguranca/condominio': '2026-11-10',
  '/servicos/instalacao-de-alarmes': '2026-11-10',
  '/servicos/instalacao-de-alarmes/residencial': '2026-11-10',
  '/servicos/instalacao-de-alarmes/empresarial': '2026-11-10',
  '/servicos/cerca-eletrica': '2026-11-10',
  '/servicos/cerca-eletrica/residencial': '2026-11-09',
  '/servicos/cerca-eletrica/condominio': '2026-11-09',
  '/servicos/controle-de-acesso': '2026-11-10',
  '/servicos/controle-de-acesso/biometria': '2026-11-09',
  '/servicos/controle-de-acesso/reconhecimento-facial': '2026-11-10',
  '/servicos/portao-automatico': '2026-11-10',
  '/servicos/portas-automaticas': '2026-11-10',
  '/servicos/interfonia': '2026-11-10',
  '/servicos/interfonia/condominio': '2026-11-10',
  '/servicos/cancelas-e-catracas': '2026-11-10',
  '/servicos/fechaduras-eletronicas': '2026-11-10',
  '/servicos/manutencao': '2026-11-10',
  '/servicos/aluguel-de-cameras-de-seguranca': '2026-11-09',
  '/sobre': '2026-11-10',
  '/por-que-escolher-a-intelsecsul': '2026-11-10',
  '/perguntas-frequentes': '2026-11-09',
  '/comparativos': '2026-11-09',
  '/comparativos/compra-x-aluguel-de-cameras': '2026-11-09',
  '/comparativos/intelsecsul-x-verisure': '2026-11-10',
  '/blog': '2026-11-10',
  '/contato': '2026-11-09',
};
