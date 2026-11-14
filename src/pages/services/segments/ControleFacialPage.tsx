import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const ControleFacialPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Reconhecimento Facial em Curitiba: Controle de Acesso"
      metaDescription="Reconhecimento facial para portarias e recepções em Curitiba e região. Liberação sem contato e alta agilidade. Peça um orçamento."
      h1="Controle de acesso por reconhecimento facial em Curitiba e região"
      introText="Instalamos sistemas de reconhecimento facial para portarias, recepções e áreas restritas, uma alternativa sem contato físico que agiliza o fluxo de pessoas em horários de maior movimento."
      destaques={[
        'Identificação sem contato físico',
        'Agilidade em horários de pico',
        'Pode ser integrado a catracas e fechaduras eletrônicas',
        'Indicado para portarias, recepções e áreas corporativas',
      ]}
      secoes={[
        {
          title: 'Reconhecimento facial e LGPD',
          text: 'O rosto é um dado biométrico, considerado dado pessoal sensível pela Lei Geral de Proteção de Dados (LGPD). Condomínios e empresas que usam reconhecimento facial devem informar os usuários, definir a finalidade do uso e proteger os dados cadastrados. Recomendamos que o responsável pelo local defina a política de uso e, se necessário, consulte um advogado.',
        },
        {
          title: 'Onde o reconhecimento facial funciona melhor',
          text: 'Em portarias, recepções e entradas de fluxo intenso, onde a identificação sem contato agiliza a passagem. A posição do leitor e a iluminação do local influenciam o desempenho, e avaliamos isso no projeto.',
        },
      ]}
      faq={[
        {
          question: 'O reconhecimento facial está de acordo com a LGPD?',
          answer: 'A lei exige que quem usa o sistema informe os usuários, defina a finalidade e proteja os dados. Orientamos a configuração do equipamento, mas a política de uso é responsabilidade do condomínio ou da empresa.',
        },
        {
          question: 'Dá para usar reconhecimento facial com catraca?',
          answer: 'Sim. O leitor facial pode liberar catracas, portas e fechaduras eletrônicas.',
        },
        {
          question: 'Qual a diferença entre reconhecimento facial e biometria?',
          answer: 'A biometria identifica pela impressão digital, com contato no leitor; o reconhecimento facial identifica pelo rosto, sem contato.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Controle de acesso por biometria',
          url: '/servicos/controle-de-acesso/biometria/',
        },
        {
          label: 'Catracas de acesso',
          url: '/servicos/cancelas-e-catracas/catracas-de-acesso/',
        },
        {
          label: 'Biometria, cartão RFID ou reconhecimento facial: qual escolher?',
          url: '/blog/biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher/',
        },
      ]}
      pillarLink={{
        url: '/servicos/controle-de-acesso/',
        label: 'Veja todos os detalhes sobre Controle de Acesso',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para reconhecimento facial',
        text: 'Avaliamos o ambiente e indicamos os leitores faciais ideais para a sua portaria ou recepção.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Reconhecimento Facial"
    />
  );
};
