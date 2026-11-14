import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const CancelasAutomaticasPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Cancela Automática em Curitiba: Instalação e Manutenção"
      metaDescription="Instalação e manutenção de cancela automática para estacionamento, condomínio e empresa em Curitiba, com controle remoto ou tag. Solicite orçamento."
      h1="Cancela automática em Curitiba e Região Metropolitana"
      introText="Instalamos e fazemos a manutenção de cancelas automáticas (cancelas de estacionamento) para condomínios, empresas e estacionamentos, com acionamento por controle remoto, tag veicular ou integração ao controle de acesso."
      whenToHireTitle="Quando instalar ou consertar uma cancela"
      whenToHireText="Instale a cancela quando precisar organizar a entrada e a saída de veículos, evitar acessos não autorizados e agilizar a portaria. Chame a manutenção quando o braço não subir ou não descer, bater nos veículos, ficar lento ou parar de responder ao controle."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Problemas comuns em cancelas"
      sintomasFrequentes={[
        {
          titulo: 'O braço não sobe ou não desce',
          descricao: 'Pode ser motor, placa, fim de curso ou comando com defeito.',
        },
        {
          titulo: 'A cancela bate no veículo',
          descricao: 'Sensor de presença desregulado ou com defeito.',
        },
        {
          titulo: 'O braço está quebrado ou desalinhado',
          descricao: 'Precisa de reparo ou substituição e de nova regulagem.',
        },
        {
          titulo: 'A cancela fica lenta ou para no meio',
          descricao: 'Desgaste do motor, falta de lubrificação ou problema de alimentação.',
        },
        {
          titulo: 'Não responde ao controle ou à tag',
          descricao: 'Receptor, leitor ou cadastro podem estar com defeito.',
        },
        {
          titulo: 'Barulho excessivo no motor',
          descricao: 'Engrenagens e rolamentos precisam de revisão.',
        },
      ]}
      tiposAplicacaoTitle="Onde instalamos cancelas automáticas"
      tiposAplicacao={[
        {
          title: 'Cancela para condomínio',
          description: 'Controle de entrada e saída de moradores e visitantes, integrado à portaria.',
        },
        {
          title: 'Cancela de estacionamento comercial',
          description: 'Organização do fluxo de veículos em estacionamentos e áreas de uso comum.',
        },
        {
          title: 'Cancela para empresa e indústria',
          description: 'Controle de acesso de veículos em portarias de empresas e galpões.',
        },
        {
          title: 'Acionamento por controle remoto ou tag',
          description: 'Liberação por controle, tag veicular ou integração ao sistema de acesso.',
        },
        {
          title: 'Sensores de segurança',
          description: 'Dispositivos de presença que ajudam a evitar que o braço desça sobre o veículo.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Catracas de acesso',
          description: 'Controle de passagem de pessoas para empresas, indústrias e condomínios.',
          url: '/servicos/cancelas-e-catracas/catracas-de-acesso/',
        },
        {
          title: 'Portão eletrônico',
          description: 'Instalação, automação e manutenção de portões residenciais e comerciais.',
          url: '/servicos/portao-automatico/',
        },
        {
          title: 'Controle de acesso',
          description: 'Integração com biometria, cartão e reconhecimento facial.',
          url: '/servicos/controle-de-acesso/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação e manutenção de cancelas automáticas feitas por profissionais da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Descreva o local ou o defeito da cancela pelo WhatsApp e receba orientação técnica sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para condomínios, empresas e estacionamentos.',
        },
      ]}
      crossLink={{
        text: 'Condomínio ou empresa com controle de entrada?',
        linkText: 'Veja o controle de acesso',
        url: '/servicos/controle-de-acesso/',
      }}
      relatedLinks={[
        {
          label: 'Cancelas e catracas: visão geral',
          url: '/servicos/cancelas-e-catracas/',
        },
        {
          label: 'Cancela automática para condomínio: como dimensionar',
          url: '/blog/cancela-automatica-condominio-empresa-como-dimensionar-fluxo/',
        },
        {
          label: 'Cancela ou catraca travou: diagnóstico rápido por sintoma',
          url: '/blog/cancela-ou-catraca-travou-diagnostico-rapido/',
        },
        {
          label: 'Segurança eletrônica para condomínios: o que considerar',
          url: '/blog/seguranca-eletronica-para-condominios/',
        },
      ]}
      faq={[
        {
          question: 'Como dimensionar a cancela para o meu local?',
          answer: 'Depende da largura da passagem, do fluxo de veículos e da frequência de uso. Avaliamos o local para indicar o modelo e o tipo de acionamento adequados.',
        },
        {
          question: 'A cancela pode ser acionada por tag ou controle?',
          answer: 'Sim. Ela pode ser acionada por controle remoto, tag veicular ou integrada ao sistema de controle de acesso, conforme a necessidade.',
        },
        {
          question: 'A cancela tem proteção contra acidentes?',
          answer: 'Sensores de presença ajudam a evitar que o braço desça sobre o veículo. Indicamos os dispositivos de segurança durante o projeto.',
        },
        {
          question: 'Vocês fazem manutenção de cancela de qualquer marca?',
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
        title: 'Precisa de cancela automática ou manutenção?',
        text: 'Descreva o local e o problema pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="cancelas-e-catracas/cancelas-automaticas"
      canonicalPath="/servicos/cancelas-e-catracas/cancelas-automaticas/"
    />
  );
};
