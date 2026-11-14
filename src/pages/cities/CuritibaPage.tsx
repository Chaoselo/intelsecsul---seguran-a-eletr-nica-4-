import React from 'react';
import { CityPageTemplate } from '../../components/CityPageTemplate';

export const CuritibaPage: React.FC = () => {
  return (
    <CityPageTemplate
      title="Segurança Eletrônica em Curitiba: Câmeras, Alarme e Acesso"
      metaDescription="Câmeras, alarme, portão eletrônico, cerca elétrica e acesso em Curitiba: Batel, Água Verde, Santa Felicidade e mais. Diagnóstico gratuito pelo WhatsApp."
      h1="Segurança eletrônica em Curitiba"
      introText="A Intelsecsul é sediada em Curitiba e atende toda a cidade, de bairros centrais como Batel, Bigorrilho e Água Verde a regiões como Santa Felicidade, Boqueirão, Portão, Cabral, Cajuru e Sítio Cercado. Atendemos residências, comércios, empresas e condomínios com instalação e manutenção de câmeras de segurança, alarme, portão eletrônico, cerca elétrica e concertina, controle de acesso, interfone e fechadura eletrônica, além de aluguel de câmeras de segurança."
      servicosDestaque={[
        {
          name: 'Câmeras de Segurança',
          slug: 'cameras-de-seguranca',
          description: 'Sistemas de CFTV HD e 4K com gravação e acesso remoto pelo celular para imóveis e empresas em Curitiba.',
        },
        {
          name: 'Instalação de Alarmes',
          slug: 'instalacao-de-alarmes',
          description: 'Sistemas de alarme residencial e comercial com sensores de presença e alerta no celular em Curitiba.',
        },
        {
          name: 'Controle de Acesso',
          slug: 'controle-de-acesso',
          description: 'Gerenciamento inteligente de entradas e saídas por biometria, cartão RFID e reconhecimento facial.',
        },
        {
          name: 'Aluguel de Câmeras de Segurança',
          slug: 'aluguel-de-cameras-de-seguranca',
          description: 'Aluguel de câmeras de segurança IP por mensalidade fixa, sem investimento inicial e com manutenção inclusa.',
        },
        {
          name: 'Portão Eletrônico',
          slug: 'portao-automatico',
          description: 'Instalação, automação e conserto de portão eletrônico em Curitiba: basculante, deslizante, pivotante e seccionado.',
        },
        {
          name: 'Cerca Elétrica e Concertina',
          slug: 'cerca-eletrica',
          description: 'Instalação e manutenção de cerca elétrica e concertina para residências, condomínios e empresas em Curitiba.',
        },
        {
          name: 'Fechaduras Eletrônicas',
          slug: 'fechaduras-eletronicas',
          description: 'Fechadura eletrônica e digital com biometria, senha ou cartão, integrada ao controle de acesso.',
        },
        {
          name: 'Interfonia',
          slug: 'interfonia',
          description: 'Interfone, videoporteiro e porteiro eletrônico para casas, prédios e empresas em Curitiba.',
        },
      ]}
      faq={[
        {
          question: 'A Intelsecsul atende toda Curitiba?',
          answer: 'Sim, atendemos todos os bairros de Curitiba, além de toda a Região Metropolitana.',
        },
        {
          question: 'Quanto tempo leva para agendar uma visita técnica em Curitiba?',
          answer: 'Por sermos sediados na cidade, normalmente conseguimos agendar a visita técnica em poucos dias úteis.',
        },
        {
          question: 'Vocês atendem condomínios e empresas, além de residências?',
          answer: 'Sim, atendemos residências, condomínios, comércios e empresas em Curitiba.',
        },
        {
          question: 'Vocês fazem conserto de portão eletrônico em Curitiba?',
          answer: 'Sim. Fazemos conserto e manutenção de motor, placa, controle e sensores em portões de residências, condomínios e empresas. Descreva o problema pelo WhatsApp para um diagnóstico gratuito.',
        },
        {
          question: 'Vocês instalam câmeras de segurança em apartamentos em Curitiba?',
          answer: 'Sim. Instalamos câmeras Wi-Fi ou cabeadas em apartamentos, casas, comércios e condomínios, com acesso às imagens pelo celular.',
        },
        {
          question: 'Quais serviços a Intelsecsul oferece em Curitiba?',
          answer: 'Instalação e manutenção de câmeras de segurança, alarme, portão eletrônico, cerca elétrica e concertina, controle de acesso, interfone e fechadura eletrônica, além de aluguel de câmeras de segurança.',
        },
      ]}
      ctaFinal={{
        title: 'Solicite um orçamento em Curitiba',
        text: 'Nossa equipe avalia o imóvel e apresenta o melhor projeto de segurança para o seu caso.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      bairrosCuritiba={true}
      cityName="Curitiba"
      citySlug="curitiba"
    />
  );
};
