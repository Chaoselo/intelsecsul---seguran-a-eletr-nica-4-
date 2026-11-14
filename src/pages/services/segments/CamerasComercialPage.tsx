import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const CamerasComercialPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Câmeras de Segurança para Empresas em Curitiba"
      metaDescription="Instalação e manutenção de câmeras de segurança para empresas, lojas e indústrias em Curitiba: CFTV IP com acesso pelo celular. Solicite orçamento."
      h1="Câmeras de segurança para empresas em Curitiba e região"
      introText="Instalação e manutenção de sistemas de câmeras de segurança e CFTV para empresas, lojas, indústrias e galpões em Curitiba e Região Metropolitana. Cobertura de caixa, estoque, entradas e fluxo de clientes com acesso remoto pelo celular."
      destaques={[
        'Cobertura de caixa, estoque e áreas de atendimento',
        'Gravação em DVR ou NVR, conforme a necessidade do negócio',
        'Acesso remoto para acompanhar o comércio à distância',
        'Projeto adaptado ao layout do estabelecimento',
      ]}
      secoes={[
        {
          title: 'Lojas, escritórios e galpões',
          text: 'Lojas priorizam caixa, estoque e entrada de clientes; escritórios, recepção e acessos; galpões e indústrias, perímetro, docas e áreas de carga. O projeto muda para cada tipo de negócio.',
        },
        {
          title: 'Integração com alarme e controle de acesso',
          text: 'As câmeras podem ser combinadas com alarme e controle de acesso, conforme os equipamentos escolhidos, para reforçar a segurança do estabelecimento.',
        },
      ]}
      faq={[
        {
          question: 'Quantas câmeras uma loja precisa?',
          answer: 'Depende do tamanho e do layout. Avaliamos o espaço e indicamos pontos de caixa, estoque, entrada e áreas externas.',
        },
        {
          question: 'Vocês instalam câmeras em galpões e indústrias?',
          answer: 'Sim, com cobertura de perímetro, docas e áreas de carga, conforme o projeto.',
        },
        {
          question: 'Dá para ver as câmeras da empresa pelo celular?',
          answer: 'Sim. O acesso remoto é feito pelo aplicativo, de qualquer lugar com internet.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Manutenção de câmeras e CFTV',
          url: '/servicos/cameras-de-seguranca/manutencao/',
        },
        {
          label: 'Aluguel de câmeras de segurança',
          url: '/servicos/aluguel-de-cameras-de-seguranca/',
        },
        {
          label: 'Segurança para empresas e indústrias',
          url: '/blog/seguranca-para-empresas-e-industrias/',
        },
      ]}
      pillarLink={{
        url: '/servicos/cameras-de-seguranca/',
        label: 'Veja todos os detalhes sobre Câmeras de Segurança',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para câmeras comerciais',
        text: 'Avaliamos o seu estabelecimento e apresentamos o projeto de CFTV ideal para a sua empresa.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Comercial & Empresarial"
    />
  );
};
