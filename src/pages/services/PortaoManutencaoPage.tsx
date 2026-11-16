import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';
import { MAINTENANCE_COMMON_FAQ } from '../../data/maintenanceCommonFaq';

export const PortaoManutencaoPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Conserto e Manutenção de Portão Eletrônico em Curitiba"
      metaDescription="Conserto e manutenção de portão eletrônico em Curitiba: motor, placa, controle e sensor, de qualquer marca. Diagnóstico gratuito pelo WhatsApp."
      h1="Manutenção e conserto de portão eletrônico em Curitiba e Região Metropolitana"
      introText="Fazemos manutenção preventiva e conserto de portão eletrônico, também chamado de portão automático, em residências, condomínios e empresas. Atendemos todas as marcas e modelos de motor e todos os tipos de portão: basculante, deslizante, pivotante e seccionado. Descreva o problema pelo WhatsApp e receba um diagnóstico gratuito."
      whenToHireTitle="Quando chamar a manutenção do portão eletrônico"
      whenToHireText="O portão eletrônico é um dos equipamentos mais usados de uma casa ou empresa, e o desgaste aparece aos poucos: o portão fica mais lento, o motor faz barulho, o controle falha de vez em quando. Esperar quebrar costuma sair mais caro e deixa o imóvel aberto na pior hora, geralmente depois de um temporal ou de uma queda de energia. A manutenção preventiva revisa motor, trilho, cremalheira, placa, sensores e controles antes da falha. O conserto resolve o defeito que já apareceu, seja em motor deslizante, basculante, pivotante ou seccionado."
      sintomasFrequentesTitle="Defeitos e problemas comuns que consertamos"
      sintomasFrequentes={[
        {
          titulo: 'O portão não abre nem fecha',
          descricao: 'Diagnóstico da alimentação elétrica, do motor, do capacitor de partida e da placa de comando.',
        },
        {
          titulo: 'O motor faz barulho ou força para mover o portão',
          descricao: 'Verificação e substituição de engrenagens gastas, cremalheira, destravamento manual e alinhamento do motor.',
        },
        {
          titulo: 'O portão para no meio do percurso',
          descricao: 'Ajuste de força e torque do motor, revisão do capacitor e checagem de atrito ou peso no trilho.',
        },
        {
          titulo: 'O controle remoto não aciona o portão',
          descricao: 'Teste da pilha, da antena receptora e do cadastro de frequência na central de comando.',
        },
        {
          titulo: 'A fotocélula não funciona ou o portão reverte sozinho',
          descricao: 'Alinhamento, limpeza ou substituição do sensor infravermelho de proteção anti-esmagamento.',
        },
        {
          titulo: 'A placa (central) queimou ou não liga',
          descricao: 'Substituição da central eletrônica por modelo compatível e instalação de proteção contra surtos.',
        },
        {
          titulo: 'O portão abre ou fecha só até certo ponto (fim de curso desregulado)',
          descricao: 'Regulagem e substituição dos sensores de fim de curso (ímãs ou chaves reed switch).',
        },
        {
          titulo: 'O portão está desalinhado ou saiu do trilho',
          descricao: 'Alinhamento da estrutura, troca de roldanas gastas e ajuste de cabos de aço e contrapesos.',
        },
      ]}
      tiposAplicacaoTitle="Serviços realizados no conserto e manutenção"
      tiposAplicacao={[
        {
          title: 'Troca de motor',
          description: 'Substituição por motor novo dimensionado para o peso e o fluxo de acionamento do portão.',
        },
        {
          title: 'Troca de placa e central',
          description: 'Instalação e configuração de placa de comando compatível com o motor e receptores.',
        },
        {
          title: 'Troca de fotocélula',
          description: 'Instalação e alinhamento de sensores infravermelhos de barreira para proteção anti-esmagamento.',
        },
        {
          title: 'Regulagem de fim de curso',
          description: 'Ajuste do sensor e dos ímãs de parada para o portão fechar e abrir na posição exata.',
        },
        {
          title: 'Lubrificação e ajuste de trilhos e roldanas',
          description: 'Alinhamento mecânico, regulagem de roldanas e lubrificação com produto adequado.',
        },
        {
          title: 'Troca de engrenagem e cremalheira',
          description: 'Substituição de engrenagens desgastadas e alinhamento milimétrico da cremalheira.',
        },
      ]}
      diferenciais={[
        {
          title: 'Todas as marcas e modelos',
          description: 'Atendemos portão deslizante, basculante, pivotante e seccionado, com motor de qualquer marca.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Envie foto ou vídeo do problema e receba a orientação sem custo.',
        },
        {
          title: 'Atendimento de emergência',
          description: 'Clientes com contrato de manutenção contam com atendimento emergencial em até 12 horas, mediante disponibilidade técnica e taxa.',
        },
        {
          title: 'Garantia de 3 meses nos serviços',
          description: 'Os serviços executados têm garantia de 3 meses.',
        },
      ]}
      crossLink={{
        text: 'Quer manutenção em todos os sistemas de segurança do imóvel?',
        linkText: 'Veja o contrato de manutenção',
        url: '/servicos/contrato-de-manutencao/',
      }}
      relatedLinks={[
        { label: 'Portão eletrônico: instalação e automação', url: '/servicos/portao-automatico/' },
        { label: 'Controle remoto para portão eletrônico: cópia e programação', url: '/servicos/controle-remoto-para-portao/' },
        { label: 'Contrato de manutenção de segurança eletrônica', url: '/servicos/contrato-de-manutencao/' },
      ]}
      faq={[
        {
          question: 'Quanto custa o conserto de um portão eletrônico?',
          answer: 'O valor depende do defeito e das peças necessárias. Descreva o problema pelo WhatsApp para um diagnóstico gratuito e, se for preciso ir até o local, consulte a taxa de visita. Depois do diagnóstico, você pode solicitar um orçamento.',
        },
        {
          question: 'Vale a pena consertar o motor ou trocar por um novo?',
          answer: 'Depende do defeito, da idade do equipamento e da disponibilidade de peças. Fazemos o diagnóstico e indicamos a opção mais vantajosa.',
        },
        {
          question: 'Vocês consertam portão eletrônico de qualquer marca?',
          answer: 'Fazemos manutenção de portões de diversas marcas, como Intelbras, PPA, Garen e Positivo. Informe a marca e o modelo pelo WhatsApp.',
        },
        {
          question: 'Existe contrato de manutenção preventiva?',
          answer: 'Sim. O contrato de manutenção inclui visitas preventivas trimestrais. Fale conosco pelo WhatsApp para saber mais.',
        },
        {
          question: 'Meu portão parou de funcionar. O que posso verificar antes de chamar?',
          answer: 'Veja se há energia (disjuntor e tomada), se a pilha do controle está boa, se existe algo preso no trilho ou na folha e se o sensor de segurança está limpo. Se o portão continuar parado, não force o motor nem mexa em molas ou cabos de aço: chame a assistência técnica.',
        },
        {
          question: 'Como abrir o portão se acabar a energia?',
          answer: 'A maioria dos motores tem destravamento manual, com chave ou alavanca. Depois de destravar, o portão pode ser movido à mão. Se o destravamento não funcionar, chame um técnico para não forçar o equipamento.',
        },
        {
          question: 'Com que frequência fazer a manutenção preventiva?',
          answer: 'Depende de quantas vezes o portão é acionado por dia. Em condomínios e empresas, é comum a revisão trimestral, que pode ser combinada em contrato de manutenção.',
        },
        ...MAINTENANCE_COMMON_FAQ,
      ]}
      ctaFinal={{
        title: 'Solicite um orçamento de manutenção de portão eletrônico',
        text: 'Comece pelo diagnóstico gratuito pelo WhatsApp. O orçamento depende de cada caso.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="portao-automatico/manutencao"
      canonicalPath="/servicos/portao-automatico/manutencao/"
    />
  );
};
