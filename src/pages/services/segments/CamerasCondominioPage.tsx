import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const CamerasCondominioPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Câmeras de Segurança para Condomínios em Curitiba"
      metaDescription="Sistemas de CFTV para portaria, garagens e áreas comuns de condomínios em Curitiba e região. Integração e acompanhamento remoto. Peça um orçamento."
      h1="Câmeras de segurança para condomínios em Curitiba e região"
      introText="Projetamos sistemas de CFTV para áreas comuns, portaria, garagens e perímetro de condomínios residenciais e comerciais, com possibilidade de integração ao controle de acesso e acompanhamento remoto pelo síndico ou pela administradora."
      destaques={[
        'Cobertura de portaria, garagens e áreas comuns',
        'Integração com o controle de acesso do condomínio',
        'Acesso remoto para síndico e administradora',
        'Projeto dimensionado para o perímetro do condomínio',
      ]}
      secoes={[
        {
          title: 'Portaria, garagem e áreas comuns',
          text: 'Em condomínios, as câmeras cobrem portaria, garagens, halls, playground e perímetro. A posição de cada câmera é definida pelo risco de cada área.',
        },
        {
          title: 'Integração com interfonia e controle de acesso',
          text: 'As câmeras podem trabalhar junto com o videoporteiro e o controle de acesso do condomínio, conforme os equipamentos escolhidos.',
        },
      ]}
      faq={[
        {
          question: 'Quem acessa as imagens das câmeras do condomínio?',
          answer: 'O acesso é definido pelo condomínio, em geral síndico e administradora, com senha própria. Orientamos a configuração.',
        },
        {
          question: 'Dá para ver as câmeras do condomínio pelo celular?',
          answer: 'Sim, por aplicativo, para os usuários autorizados.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Interfonia para condomínios',
          url: '/servicos/interfonia/condominio/',
        },
        {
          label: 'Controle de acesso',
          url: '/servicos/controle-de-acesso/',
        },
        {
          label: 'Segurança eletrônica para condomínios',
          url: '/blog/seguranca-eletronica-para-condominios/',
        },
      ]}
      pillarLink={{
        url: '/servicos/cameras-de-seguranca/',
        label: 'Veja todos os detalhes sobre Câmeras de Segurança',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para câmeras em condomínios',
        text: 'Avaliamos o condomínio e apresentamos o projeto de câmeras e CFTV ideal.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Condomínios"
    />
  );
};
