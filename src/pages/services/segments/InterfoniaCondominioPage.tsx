import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const InterfoniaCondominioPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Interfone e Videoporteiro para Condomínios em Curitiba"
      metaDescription="Instalação e manutenção de interfone e vídeo-porteiro para condomínios em Curitiba e região. Suporte a portaria remota. Peça um orçamento."
      h1="Interfone e vídeo-porteiro para condomínios em Curitiba e região"
      introText="Instalamos interfonia condominial (interfone predial) integrada à portaria de condomínios, com opção de vídeo-porteiro para identificação visual de visitantes antes da liberação do acesso, e integração com câmeras e controle de acesso."
      destaques={[
        'Integração com a central da portaria',
        'Opção de vídeo-porteiro com identificação visual',
        'Integração com câmeras e controle de acesso da portaria',
        'Adaptação à estrutura já existente do condomínio',
      ]}
      secoes={[
        {
          title: 'Interfone predial: como funciona',
          text: 'Na interfonia predial, a portaria e cada unidade se comunicam por uma central. O visitante chama pela portaria, o morador atende pelo aparelho do apartamento e libera a entrada. Em sistemas com vídeo-porteiro, o morador também vê o visitante.',
        },
        {
          title: 'Condomínio já construído',
          text: 'Em prédios já construídos, avaliamos a tubulação e a fiação existentes para aproveitar o que for possível e reduzir obras.',
        },
      ]}
      faq={[
        {
          question: 'É possível trocar o interfone do prédio sem fazer obra?',
          answer: 'Em muitos casos aproveitamos a tubulação e a fiação existentes. Avaliamos o prédio antes de indicar a solução.',
        },
        {
          question: 'O videoporteiro do condomínio pode ser integrado ao controle de acesso?',
          answer: 'Sim. O videoporteiro pode liberar portões, portas e fechaduras integrados ao controle de acesso do condomínio.',
        },
        {
          question: 'Vocês fazem manutenção de interfonia predial?',
          answer: 'Sim, em sistemas de diversas marcas, mesmo que não tenham sido instalados por nós.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Manutenção e conserto de interfone',
          url: '/servicos/interfonia/manutencao/',
        },
        {
          label: 'Videoporteiro e porteiro eletrônico',
          url: '/servicos/interfonia/videoporteiro/',
        },
        {
          label: 'Segurança eletrônica para condomínios',
          url: '/blog/seguranca-eletronica-para-condominios/',
        },
      ]}
      pillarLink={{
        url: '/servicos/interfonia/',
        label: 'Veja todos os detalhes sobre Interfonia',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para interfonia em condomínios',
        text: 'Avaliamos a estrutura do condomínio e indicamos o sistema de interfonia ou vídeo-porteiro ideal.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Condomínios"
    />
  );
};
