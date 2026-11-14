import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const CamerasResidencialPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Instalação de Câmeras Residenciais em Curitiba"
      metaDescription="Instalação de câmeras de segurança para casas e apartamentos em Curitiba: Wi-Fi ou cabeadas, com acesso pelo celular. Diagnóstico gratuito pelo WhatsApp."
      h1="Instalação de câmeras residenciais em Curitiba e região"
      introText="Instalação de câmeras de segurança para casas e apartamentos em Curitiba e Região Metropolitana. Opções de câmeras Wi-Fi ou cabeadas, com pontos estratégicos de entrada, garagens e quintais, e acesso às imagens em tempo real pelo celular."
      destaques={[
        'Cobertura dos pontos de entrada e áreas externas da casa',
        'Acesso pelo aplicativo, de qualquer lugar',
        'Discrição na instalação, sem prejudicar a estética do imóvel',
        'Projeto adaptado ao tamanho do terreno e da residência',
      ]}
      secoes={[
        {
          title: 'Casa e apartamento: onde instalar as câmeras',
          text: 'Em casas, os pontos mais comuns são entrada, garagem, quintal e área de serviço. Em apartamentos, o foco costuma ser a porta de entrada e a varanda, respeitando as regras do condomínio. Avaliamos o imóvel e indicamos os pontos.',
        },
        {
          title: 'Câmeras 360 graus e câmeras externas',
          text: 'Existem câmeras 360 graus panorâmicas, que cobrem uma área ampla com uma só lente, e modelos giratórios, que se movem e podem acompanhar o movimento. Em áreas externas, usamos câmeras com proteção contra chuva e poeira.',
        },
      ]}
      faq={[
        {
          question: 'Quantas câmeras preciso para a minha casa?',
          answer: 'Depende do tamanho do imóvel e dos pontos a proteger. Envie fotos pelo WhatsApp para um diagnóstico gratuito.',
        },
        {
          question: 'Câmera Wi-Fi ou câmera com fio: qual escolher?',
          answer: 'A Wi-Fi tem instalação mais simples, mas depende do sinal; a cabeada é mais estável e indicada para áreas externas e muitas câmeras.',
        },
        {
          question: 'As câmeras gravam à noite?',
          answer: 'A maioria dos modelos tem visão noturna por infravermelho. Se a imagem fica preta à noite, o problema pode ser configuração ou fonte.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Câmeras com acesso pelo celular',
          url: '/servicos/cameras-de-seguranca/monitoramento/',
        },
        {
          label: 'Quantas câmeras de segurança preciso para minha casa?',
          url: '/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa/',
        },
        {
          label: 'Câmera com fio ou Wi-Fi: qual escolher?',
          url: '/blog/camera-com-fio-ou-wifi-qual-escolher/',
        },
        {
          label: 'Câmera de segurança fica preta à noite: causas e soluções',
          url: '/blog/camera-de-seguranca-fica-preta-a-noite-infravermelho-fonte-configuracao/',
        },
      ]}
      pillarLink={{
        url: '/servicos/cameras-de-seguranca/',
        label: 'Veja todos os detalhes sobre Câmeras de Segurança',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para câmeras residenciais',
        text: 'Avaliamos o seu imóvel e apresentamos o projeto de câmeras de segurança ideal para a sua casa.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Residencial"
    />
  );
};
