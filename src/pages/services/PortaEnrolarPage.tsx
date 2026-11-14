import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const PortaEnrolarPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Porta de Enrolar Automática: Instalação e Conserto"
      metaDescription="Automação, motor e conserto de porta de enrolar automática em Curitiba: comércios, garagens e galpões. Diagnóstico gratuito pelo WhatsApp."
      h1="Porta de enrolar automática em Curitiba e Região Metropolitana"
      introText="Automatizamos porta de enrolar e fazemos a manutenção e o conserto do motor, da central e do controle em comércios, garagens, galpões e indústrias. Se a sua porta de enrolar está pesada, trava ou não responde ao controle, descreva o problema pelo WhatsApp."
      whenToHireTitle="Quando automatizar ou consertar"
      whenToHireText="Automatize a porta de enrolar quando o acionamento manual for pesado, demorado ou incômodo no dia a dia da loja, da garagem ou do galpão. Chame a manutenção quando a porta travar, descer torta, fizer barulho ou o motor perder força."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Problemas comuns em porta de enrolar"
      sintomasFrequentes={[
        {
          titulo: 'A porta trava no meio do caminho',
          descricao: 'Guias desalinhadas, falta de lubrificação ou esforço excessivo do motor.',
        },
        {
          titulo: 'O motor zumbe mas a porta não se move',
          descricao: 'Pode ser defeito no motor, no capacitor ou na mecânica da porta.',
        },
        {
          titulo: 'A porta desce torta ou sai da guia',
          descricao: 'Lâminas ou guias desalinhadas precisam de ajuste antes de qualquer automação.',
        },
        {
          titulo: 'O controle não aciona',
          descricao: 'Bateria do controle, receptor ou placa podem estar com defeito.',
        },
        {
          titulo: 'Barulho excessivo e vibração',
          descricao: 'Eixo, mola ou rolamentos desgastados precisam de revisão.',
        },
        {
          titulo: 'A porta não para no ponto certo',
          descricao: 'O fim de curso precisa de regulagem.',
        },
      ]}
      tiposAplicacaoTitle="O que fazemos em porta de enrolar"
      tiposAplicacao={[
        {
          title: 'Automação de porta de enrolar manual',
          description: 'Instalação de motor e central para transformar a porta manual em automática.',
        },
        {
          title: 'Troca e manutenção de motor',
          description: 'Diagnóstico e troca de motor, central e componentes de acionamento.',
        },
        {
          title: 'Controle remoto e receptor',
          description: 'Cadastro, troca e reprogramação de controles e receptores.',
        },
        {
          title: 'Porta de comércio, garagem e galpão',
          description: 'Atendimento a lojas, estacionamentos, garagens residenciais, galpões e indústrias.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Motor para portão eletrônico',
          description: 'Instalação e troca de motor para portões deslizantes, basculantes, pivotantes e seccionados.',
          url: '/servicos/portao-automatico/motor/',
        },
        {
          title: 'Portão eletrônico',
          description: 'Instalação, automação e manutenção de portões residenciais e comerciais.',
          url: '/servicos/portao-automatico/',
        },
        {
          title: 'Controle remoto para portão',
          description: 'Cópia, programação e fornecimento de controles de diversas marcas.',
          url: '/servicos/controle-remoto-para-portao/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Automação e conserto de porta de enrolar feitos por profissionais da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Descreva o problema ou envie fotos e vídeos pelo WhatsApp para receber orientação sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para comércios, garagens, galpões e indústrias.',
        },
      ]}
      crossLink={{
        text: 'Também automatizamos portões',
        linkText: 'Veja a instalação e a manutenção de portão eletrônico',
        url: '/servicos/portao-automatico/',
      }}
      relatedLinks={[
        {
          label: 'Portas automáticas: instalação e manutenção',
          url: '/servicos/portas-automaticas/',
        },
        {
          label: 'Porta automática não abre: sensor, energia ou mecanismo?',
          url: '/blog/porta-automatica-nao-abre-causas-sensor-alimentacao-mecanismo/',
        },
        {
          label: 'Contrato de manutenção ou chamar quando quebra?',
          url: '/blog/contrato-manutencao-ou-chamar-quando-quebra/',
        },
      ]}
      faq={[
        {
          question: 'Vocês automatizam uma porta de enrolar que já está instalada?',
          answer: 'Sim. Avaliamos o eixo, as lâminas e as guias da porta e instalamos o motor e a central adequados.',
        },
        {
          question: 'O que faz a porta de enrolar travar?',
          answer: 'Guias desalinhadas, mola ou eixo com problema, lâminas empenadas, falta de lubrificação ou defeito no motor e na central. O diagnóstico identifica a causa.',
        },
        {
          question: 'Dá para abrir a porta manualmente se faltar energia?',
          answer: 'A maioria dos motores permite destravamento manual de emergência. Confirmamos o procedimento do seu modelo durante o atendimento.',
        },
        {
          question: 'Vocês consertam motor de porta de enrolar de qualquer marca?',
          answer: 'Fazemos a manutenção de produtos de diversas marcas. Informe a marca e o modelo pelo WhatsApp.',
        },
        {
          question: 'Como funciona a visita técnica?',
          answer: 'O primeiro diagnóstico é gratuito pelo WhatsApp. Se for preciso ir até o local, consulte a taxa de visita.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
      ]}
      ctaFinal={{
        title: 'Quer automatizar ou consertar a sua porta de enrolar?',
        text: 'Descreva a situação pelo WhatsApp e receba um diagnóstico gratuito.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="portas-automaticas/porta-de-enrolar"
      canonicalPath="/servicos/portas-automaticas/porta-de-enrolar/"
    />
  );
};
