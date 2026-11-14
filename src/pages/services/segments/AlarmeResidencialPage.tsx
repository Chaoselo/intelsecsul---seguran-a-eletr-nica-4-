import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const AlarmeResidencialPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Alarme Residencial em Curitiba: Instalação e Manutenção"
      metaDescription="Instalação e manutenção de alarme para casas e apartamentos em Curitiba e região. Sensores de presença e alertas no celular. Peça um orçamento."
      h1="Instalação de alarme residencial em Curitiba e região"
      introText="Instalamos e realizamos manutenção em sistemas de alarme residenciais com sensores de presença e abertura para casas e apartamentos, com alertas instantâneos no celular. Proteja sua família e seu patrimônio com equipamentos de alta tecnologia. Atendemos casas e apartamentos, com alarme com fio ou sem fio."
      destaques={[
        'Sensores de presença e abertura em portas e janelas',
        'Notificação instantânea no celular pelo aplicativo',
        'Ativação e desativação remota pelo smartphone',
        'Bateria reserva para proteção em quedas de energia',
        'Sensores com imunidade a animais de estimação, conforme o modelo',
      ]}
      secoes={[
        {
          title: 'Alarme para casa e para apartamento',
          text: 'Em casas, o projeto costuma proteger portas, janelas, garagem e áreas externas. Em apartamentos, o foco é a porta de entrada, a varanda e os cômodos de maior circulação. O alarme pode funcionar com ou sem fio, conforme o imóvel.',
        },
        {
          title: 'Alarme em casa com pets',
          text: 'Em casas com cachorros ou gatos, usamos sensores de presença com imunidade a animais, conforme o modelo, para reduzir disparos falsos sem deixar o ambiente desprotegido.',
        },
      ]}
      faq={[
        {
          question: 'Alarme com fio ou sem fio: qual é melhor para casa?',
          answer: 'O alarme com fio liga os sensores à central por cabos; o sem fio usa sensores com bateria e comunicação por rádio. Avaliamos o imóvel e indicamos o mais adequado.',
        },
        {
          question: 'O alarme residencial funciona se faltar energia?',
          answer: 'Sim, a central conta com bateria reserva para manter a proteção durante quedas de energia.',
        },
        {
          question: 'O alarme funciona com cachorros e gatos em casa?',
          answer: 'Sim. Usamos sensores de presença com imunidade a animais de estimação, conforme o modelo, e ajustamos a posição para reduzir disparos falsos.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Manutenção e conserto de alarme',
          url: '/servicos/instalacao-de-alarmes/manutencao/',
        },
        {
          label: 'Como escolher o sistema de segurança ideal',
          url: '/blog/como-escolher-sistema-de-seguranca/',
        },
        {
          label: 'Alarme disparando sozinho: causas e como reduzir falsos alarmes',
          url: '/blog/alarme-disparando-sozinho-causas-reduzir-falsos-alarmes/',
        },
      ]}
      pillarLink={{
        url: '/servicos/instalacao-de-alarmes/',
        label: 'Veja todos os detalhes sobre Instalação e Manutenção de Alarmes',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para alarme residencial',
        text: 'Avaliamos o seu imóvel e indicamos o sistema de alarme ideal para a sua residência.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Residencial"
    />
  );
};
