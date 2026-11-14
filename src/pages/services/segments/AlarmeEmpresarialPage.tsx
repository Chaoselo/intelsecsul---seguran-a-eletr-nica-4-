import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const AlarmeEmpresarialPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Alarme Empresarial em Curitiba: Instalação e Manutenção"
      metaDescription="Sistemas de alarme para empresas, lojas e galpões em Curitiba e região. Instalação e assistência técnica especializada. Peça um orçamento."
      h1="Instalação de alarme empresarial em Curitiba e região"
      introText="Projetamos, instalamos e mantemos sistemas de alarme para empresas, comércios e galpões. Sensores perimétricos e de presença dimensionados para grandes áreas, com alertas instantâneos no celular e integração com câmeras."
      destaques={[
        'Sensores dimensionados para áreas comerciais e industriais',
        'Notificações instantâneas e controle via aplicativo',
        'Integração com sistemas de câmeras CFTV e controle de acesso',
        'Manutenção preventiva, corretiva e suporte técnico próprio',
      ]}
      secoes={[
        {
          title: 'Alarme para loja, galpão e escritório',
          text: 'Lojas protegem o salão e o estoque; galpões precisam de sensores para grandes áreas e perímetro; escritórios priorizam portas de acesso e salas de equipamentos. O projeto muda para cada tipo de negócio.',
        },
        {
          title: 'Integração com câmeras e controle de acesso',
          text: 'O alarme pode ser combinado com câmeras e controle de acesso, conforme os equipamentos escolhidos, para reforçar a segurança da empresa.',
        },
      ]}
      faq={[
        {
          question: 'O alarme empresarial avisa mais de uma pessoa no celular?',
          answer: 'Nos sistemas com aplicativo, o aviso pode ser configurado para mais de um usuário, conforme o modelo.',
        },
        {
          question: 'Dá para integrar o alarme às câmeras da empresa?',
          answer: 'Sim, conforme os equipamentos. Avaliamos o que já existe antes de indicar a integração.',
        },
        {
          question: 'Vocês fazem manutenção de alarme empresarial?',
          answer: 'Sim. Fazemos manutenção preventiva e corretiva, inclusive em sistemas instalados por outra empresa.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Manutenção e conserto de alarme',
          url: '/servicos/instalacao-de-alarmes/manutencao/',
        },
        {
          label: 'Segurança para empresas e indústrias',
          url: '/blog/seguranca-para-empresas-e-industrias/',
        },
      ]}
      pillarLink={{
        url: '/servicos/instalacao-de-alarmes/',
        label: 'Veja todos os detalhes sobre Instalação e Manutenção de Alarmes',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para alarme empresarial',
        text: 'Avaliamos o seu comércio ou empresa e apresentamos a solução de alarme ideal.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Empresarial & Comercial"
    />
  );
};
