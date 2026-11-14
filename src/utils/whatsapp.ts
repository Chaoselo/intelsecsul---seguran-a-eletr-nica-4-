import { COMPANY_INFO } from '../constants';

const ROUTE_MESSAGES: Record<string, string> = {
  '/': 'Olá! Vi o site da Intelsecsul e gostaria de solicitar um orçamento para segurança eletrônica.',
  '/servicos': 'Olá! Gostaria de um diagnóstico gratuito pelo WhatsApp e de solicitar um orçamento.',
  '/servicos/cameras-de-seguranca': 'Olá! Gostaria de um orçamento para instalação de Câmeras de Segurança em meu imóvel.',
  '/servicos/cameras-de-seguranca/manutencao': 'Olá! Gostaria de um orçamento para manutenção e conserto de câmeras e CFTV.',
  '/servicos/instalacao-de-alarmes': 'Olá! Gostaria de um orçamento para Instalação/Manutenção de Alarme em meu imóvel.',
  '/servicos/cerca-eletrica': 'Olá! Gostaria de um orçamento para instalação de Cerca Elétrica.',
  '/servicos/aluguel-de-cameras-de-seguranca': 'Olá! Tenho interesse no Aluguel de Câmeras de Segurança sem taxa de instalação e gostaria de um orçamento.',
  '/servicos/locacao-de-cameras-de-seguranca': 'Olá! Tenho interesse no Aluguel de Câmeras de Segurança sem taxa de instalação e gostaria de um orçamento.',
  '/servicos/controle-de-acesso': 'Olá! Preciso de um orçamento para Controle de Acesso (biometria/reconhecimento facial).',
  '/servicos/portao-automatico': 'Olá! Gostaria de um orçamento para automação ou manutenção de portão eletrônico.',
  '/servicos/portao-automatico/motor': 'Olá! Gostaria de um orçamento para motor de portão eletrônico (instalação ou troca).',
  '/servicos/portao-automatico/manutencao': 'Olá! Gostaria de um orçamento para manutenção e conserto de portão eletrônico.',
  '/servicos/portao-eletronico': 'Olá! Gostaria de um orçamento para automação ou manutenção de portão eletrônico.',
  '/servicos/controle-remoto-para-portao': 'Olá! Gostaria de um orçamento para controle remoto de portão eletrônico.',
  '/servicos/portas-automaticas/porta-de-enrolar': 'Olá! Gostaria de um orçamento para automação ou conserto de porta de enrolar.',
  '/servicos/cancelas-e-catracas/catracas-de-acesso': 'Olá! Gostaria de um orçamento para instalação ou manutenção de catraca de acesso.',
  '/servicos/cancelas-e-catracas/cancelas-automaticas': 'Olá! Gostaria de um orçamento para cancela automática.',
  '/servicos/fechaduras-eletronicas': 'Olá! Gostaria de um orçamento para instalação de Fechaduras Eletrônicas.',
  '/servicos/interfonia': 'Olá! Preciso de um orçamento para sistema de Interfonia / Vídeo Porteiro.',
  '/servicos/interfonia/videoporteiro': 'Olá! Gostaria de um orçamento para videoporteiro ou porteiro eletrônico.',
  '/servicos/interfonia/manutencao': 'Olá! Gostaria de um diagnóstico para conserto de interfone.',
  '/servicos/cerca-eletrica/manutencao': 'Olá! Gostaria de um diagnóstico para manutenção da cerca elétrica.',
  '/servicos/instalacao-de-alarmes/manutencao': 'Olá! Gostaria de um diagnóstico para manutenção do alarme.',
  '/servicos/cameras-de-seguranca/monitoramento': 'Olá! Gostaria de um orçamento para câmeras com acesso pelo celular.',
  '/servicos/contrato-de-manutencao': 'Olá! Gostaria de um orçamento para Contrato de Manutenção de segurança eletrônica.',
  '/marcas/intelbras': 'Olá! Gostaria de um orçamento para instalação ou manutenção de produtos Intelbras.',
  '/contato': 'Olá! Vim pela página de contato e gostaria de falar com a equipe comercial da Intelsecsul.',
};

export const DEFAULT_FALLBACK_MESSAGE = 'Olá! Gostaria de mais informações sobre os serviços de segurança eletrônica da Intelsecsul.';

/**
 * Retorna a mensagem pré-preenchida do WhatsApp com base na rota ou mensagem personalizada.
 */
export function getWhatsAppMessage(routePath?: string, customMessage?: string): string {
  if (customMessage) return customMessage;
  if (!routePath) return DEFAULT_FALLBACK_MESSAGE;

  // Remove trailing slashes unless it's root
  const cleanPath = routePath.length > 1 && routePath.endsWith('/') ? routePath.slice(0, -1) : routePath;

  return ROUTE_MESSAGES[cleanPath] || DEFAULT_FALLBACK_MESSAGE;
}

/**
 * Retorna a URL wa.me completa formatada com a mensagem contextual da rota.
 */
export function getWhatsAppUrl(routePath?: string, customMessage?: string): string {
  const message = getWhatsAppMessage(routePath, customMessage);
  return `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}
