import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const CercaCondominioPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Cerca Elétrica para Condomínios em Curitiba | Intelsecsul"
      metaDescription="Proteção perimetral com cerca elétrica para condomínios residenciais e comerciais em Curitiba e região. Peça um orçamento."
      h1="Cerca elétrica para condomínios em Curitiba e região"
      introText="Projetamos cerca elétrica para perímetros extensos de condomínios residenciais e comerciais, integrada ao sistema de segurança da portaria, reforçando a proteção das áreas externas e de fundo do terreno."
      destaques={[
        'Dimensionamento para perímetros extensos',
        'Integração com a portaria e o controle de acesso',
        'Sinalização conforme normas de segurança',
        'Manutenção periódica para garantir o funcionamento',
      ]}
      secoes={[
        {
          title: 'Perímetros extensos e setores independentes',
          text: 'Em condomínios, o perímetro costuma ser dividido em setores, o que facilita localizar o ponto de disparo e manter o restante do muro protegido durante uma manutenção.',
        },
        {
          title: 'Manutenção periódica no condomínio',
          text: 'Vegetação, chuva e desgaste afetam o desempenho da cerca. Recomendamos revisões periódicas, e o contrato de manutenção prevê visitas preventivas trimestrais.',
        },
      ]}
      faq={[
        {
          question: 'A cerca elétrica pode ser integrada à portaria?',
          answer: 'Sim, a cerca pode ser integrada ao sistema de segurança da portaria, conforme o modelo da central.',
        },
        {
          question: 'Vocês instalam cerca elétrica em empresas e indústrias?',
          answer: 'Sim. Reforçamos perímetros de galpões, terrenos e áreas externas de empresas.',
        },
        {
          question: 'Quem faz a manutenção depois da instalação?',
          answer: 'A mesma equipe que instala. Também fazemos manutenção em cercas instaladas por outra empresa.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Manutenção de cerca elétrica',
          url: '/servicos/cerca-eletrica/manutencao/',
        },
        {
          label: 'Contrato de manutenção de segurança eletrônica',
          url: '/servicos/contrato-de-manutencao/',
        },
        {
          label: 'Cerca elétrica x concertina: diferenças e quando usar',
          url: '/blog/cerca-eletrica-x-concertina-diferenca/',
        },
      ]}
      pillarLink={{
        url: '/servicos/cerca-eletrica/',
        label: 'Veja todos os detalhes sobre Cerca Elétrica',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para cerca elétrica em condomínios',
        text: 'Avaliamos o perímetro do condomínio e apresentamos o projeto de cerca elétrica ideal.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Condomínios"
    />
  );
};
