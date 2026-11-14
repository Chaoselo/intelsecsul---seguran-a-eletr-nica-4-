import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const CercaResidencialPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Cerca Elétrica Residencial em Curitiba | Intelsecsul"
      metaDescription="Instalação de cerca elétrica para muros de casas e residências em Curitiba e região, com certificação e normas de segurança. Peça um orçamento."
      h1="Cerca elétrica residencial em Curitiba e região"
      introText="Instalamos cerca elétrica em muros de residências, com sinalização e dimensionamento conforme as normas de segurança, reforçando a proteção do perímetro da casa contra tentativas de invasão. Instalamos cerca elétrica, também chamada de cerca eletrônica, e, quando necessário, concertina."
      destaques={[
        'Instalação sobre muros residenciais',
        'Sinalização e distâncias conforme normas de segurança',
        'Central com bateria reserva',
        'Pode ser integrada ao alarme e às câmeras já instalados',
        'Opção de concertina para reforçar a barreira física',
      ]}
      secoes={[
        {
          title: 'Aterramento, sinalização e posicionamento da cerca',
          text: 'Uma cerca elétrica bem instalada depende de aterramento adequado, placas de advertência visíveis e posicionamento correto de fios e hastes sobre o muro. Esses cuidados reduzem disparos falsos e riscos para quem circula perto do muro. Avaliamos o seu muro antes de indicar o projeto.',
        },
        {
          title: 'Cerca elétrica ou concertina?',
          text: 'A cerca elétrica dissuade e avisa a tentativa de invasão; a concertina é uma barreira física. Muitos imóveis combinam as duas. Indicamos a melhor combinação para o seu muro e instalamos as duas.',
        },
      ]}
      faq={[
        {
          question: 'A cerca elétrica residencial precisa de sinalização?',
          answer: 'Sim. Ela precisa de placas de advertência visíveis ao longo do muro, e fazemos a sinalização na instalação.',
        },
        {
          question: 'A cerca elétrica pode ser integrada ao alarme e às câmeras?',
          answer: 'Sim, conforme o modelo da central, a cerca pode ser integrada ao alarme e às câmeras já instalados.',
        },
        {
          question: 'Vocês instalam concertina junto com a cerca elétrica?',
          answer: 'Sim. Instalamos concertina isolada ou combinada com a cerca elétrica.',
        },
        {
          question: 'Minha cerca dispara sozinha. O que pode ser?',
          answer: 'As causas mais comuns são vegetação encostando nos fios, isoladores trincados e umidade. Peça um diagnóstico gratuito pelo WhatsApp.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Manutenção de cerca elétrica',
          url: '/servicos/cerca-eletrica/manutencao/',
        },
        {
          label: 'Cerca elétrica x concertina: diferenças e quando usar',
          url: '/blog/cerca-eletrica-x-concertina-diferenca/',
        },
        {
          label: 'Cerca elétrica dispara depois da chuva: isoladores ou fuga de corrente',
          url: '/blog/cerca-eletrica-dispara-depois-da-chuva-isoladores-fuga-corrente-instalacao/',
        },
      ]}
      pillarLink={{
        url: '/servicos/cerca-eletrica/',
        label: 'Veja todos os detalhes sobre Cerca Elétrica',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para cerca elétrica residencial',
        text: 'Avaliamos o seu muro e apresentamos a solução de cerca elétrica mais adequada para a sua residência.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Residencial"
    />
  );
};
