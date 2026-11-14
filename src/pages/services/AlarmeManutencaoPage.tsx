import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';
import { MAINTENANCE_COMMON_FAQ } from '../../data/maintenanceCommonFaq';

export const AlarmeManutencaoPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Manutenção e Conserto de Alarme em Curitiba"
      metaDescription="Manutenção e conserto de alarme residencial e empresarial em Curitiba: central, sensores, sirene e bateria. Diagnóstico gratuito pelo WhatsApp."
      h1="Manutenção e conserto de alarme em Curitiba e Região Metropolitana"
      introText="Fazemos manutenção preventiva e conserto de alarmes residenciais e empresariais: central, sensores, sirene, controle remoto e bateria, inclusive em sistemas instalados por outra empresa."
      whenToHireTitle="Quando chamar a manutenção do alarme"
      whenToHireText="Chame a manutenção quando o alarme disparar sem motivo, não armar, avisar bateria fraca, deixar de reconhecer sensores ou não tocar a sirene. Um alarme com defeito passa a falsa sensação de proteção, por isso vale corrigir logo."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Problemas comuns em alarmes"
      sintomasFrequentes={[
        {
          titulo: 'O alarme dispara sozinho',
          descricao: 'Sensor desregulado, bateria fraca, insetos ou interferência podem causar disparos falsos.',
        },
        {
          titulo: 'O alarme não arma',
          descricao: 'Uma zona aberta, sensor com defeito ou bateria baixa impede o armamento.',
        },
        {
          titulo: 'Aviso de bateria fraca',
          descricao: 'A bateria da central ou de um sensor precisa de teste e troca.',
        },
        {
          titulo: 'Sensor sem sinal ou com defeito',
          descricao: 'Sensor sem comunicação com a central precisa de diagnóstico.',
        },
        {
          titulo: 'A sirene não toca',
          descricao: 'Sirene, cabos ou central com defeito.',
        },
        {
          titulo: 'O controle remoto não funciona',
          descricao: 'Bateria do controle ou cadastro na central.',
        },
      ]}
      tiposAplicacaoTitle="O que fazemos na manutenção"
      tiposAplicacao={[
        {
          title: 'Diagnóstico da central',
          description: 'Teste e reprogramação da central de alarme.',
        },
        {
          title: 'Sensores de presença e abertura',
          description: 'Troca, ajuste e reposicionamento de sensores.',
        },
        {
          title: 'Sirene e bateria',
          description: 'Teste e substituição de sirene e bateria.',
        },
        {
          title: 'Controles remotos e teclados',
          description: 'Cadastro, troca e reprogramação.',
        },
        {
          title: 'Aviso no celular',
          description: 'Ajuste da conexão do alarme com o aplicativo, nos sistemas com essa função.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Alarme residencial',
          description: 'Sensores de presença e abertura para casas e apartamentos com alerta no celular.',
          url: '/servicos/instalacao-de-alarmes/residencial/',
        },
        {
          title: 'Alarme empresarial',
          description: 'Proteção perimetral e interna para comércios, escritórios e galpões.',
          url: '/servicos/instalacao-de-alarmes/empresarial/',
        },
        {
          title: 'Contrato de manutenção',
          description: 'Visitas preventivas periódicas e suporte contínuo para residências, condomínios e empresas.',
          url: '/servicos/contrato-de-manutencao/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Diagnóstico e conserto de centrais e sensores feitos por técnicos da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Descreva o aviso no teclado ou o comportamento do alarme pelo WhatsApp e receba triagem inicial sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Quer revisões periódicas?',
        linkText: 'Veja o contrato de manutenção',
        url: '/servicos/contrato-de-manutencao/',
      }}
      relatedLinks={[
        {
          label: 'Instalação e manutenção de alarmes',
          url: '/servicos/instalacao-de-alarmes/',
        },
        {
          label: 'Alarme não arma: causas de zona aberta, bateria e comunicação',
          url: '/blog/alarme-nao-arma-causas-zona-aberta-bateria-falha-comunicacao/',
        },
        {
          label: 'Alarme disparando sozinho: causas e como reduzir falsos alarmes',
          url: '/blog/alarme-disparando-sozinho-causas-reduzir-falsos-alarmes/',
        },
        {
          label: 'Contrato de manutenção ou chamar quando quebra?',
          url: '/blog/contrato-manutencao-ou-chamar-quando-quebra/',
        },
      ]}
      faq={[
        {
          question: 'Por que o meu alarme dispara sozinho?',
          answer: 'As causas mais comuns são sensor desregulado, bateria fraca, insetos, animais e interferência. O diagnóstico identifica o sensor ou o ponto do problema.',
        },
        {
          question: 'Por que o alarme não arma?',
          answer: 'Geralmente há uma zona aberta, sensor com defeito ou bateria baixa. Descreva a mensagem que aparece no teclado pelo WhatsApp.',
        },
        {
          question: 'Vocês consertam alarme instalado por outra empresa?',
          answer: 'Sim. Fazemos o diagnóstico e o conserto de sistemas de diversas marcas, mesmo que não tenham sido instalados por nós.',
        },
        {
          question: 'Vocês oferecem monitoramento 24 horas do alarme?',
          answer: 'Não. Nosso trabalho é a instalação, a manutenção e a assistência técnica dos equipamentos.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
        ...MAINTENANCE_COMMON_FAQ.slice(1),
      ]}
      ctaFinal={{
        title: 'Alarme com defeito?',
        text: 'Descreva o problema pelo WhatsApp e receba um diagnóstico gratuito.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="instalacao-de-alarmes/manutencao"
      canonicalPath="/servicos/instalacao-de-alarmes/manutencao/"
    />
  );
};
