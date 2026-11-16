export interface MaintenanceFaqItem {
  question: string;
  answer: string;
}

export const MAINTENANCE_COMMON_FAQ: MaintenanceFaqItem[] = [
  {
    question: 'Qual é o prazo de atendimento em caso de emergência?',
    answer: 'O atendimento emergencial em até 12 horas é um benefício dos clientes com contrato de manutenção, mediante disponibilidade técnica e taxa de emergência. Para os demais clientes, o atendimento depende da disponibilidade da equipe: descreva o problema pelo WhatsApp e informamos o prazo possível.',
  },
  {
    question: 'Como funciona o diagnóstico e a taxa de visita técnica?',
    answer: 'O primeiro diagnóstico para triagem inicial do problema é gratuito e realizado pelo WhatsApp com nossa equipe técnica. Caso seja necessária a ida de um técnico até o local para inspeção detalhada, medições ou testes elétricos, será informada previamente a taxa de visita técnica correspondente à região.',
  },
  {
    question: 'Os serviços de manutenção e conserto têm garantia?',
    answer: 'Sim. Todos os serviços prestados pela Intelsecsul contam com garantia de 3 meses na mão de obra e nas peças ou componentes eventualmente substituídos no conserto.',
  },
];
