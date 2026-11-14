import React from 'react';
import { SegmentPageTemplate } from '../../../components/SegmentPageTemplate';

export const ControleBiometriaPage: React.FC = () => {
  return (
    <SegmentPageTemplate
      title="Controle de Acesso por Biometria em Curitiba | Intelsecsul"
      metaDescription="Instalação de leitores biométricos para empresas e condomínios em Curitiba e região. Gestão de fluxo de pessoas. Peça um orçamento."
      h1="Controle de acesso por biometria em Curitiba e região"
      introText="Instalamos sistemas de controle de acesso por biometria digital, indicados para empresas que precisam registrar a entrada e a saída das pessoas ou restringir o acesso a áreas específicas com segurança e praticidade."
      destaques={[
        'Reconhecimento por impressão digital',
        'Ideal para áreas restritas e registro de entradas e saídas',
        'Cadastro de múltiplos usuários com diferentes permissões',
        'Relatórios de acesso por data e horário',
      ]}
      secoes={[
        {
          title: 'Quando a biometria é a melhor escolha',
          text: 'A biometria é indicada para grupos fixos de pessoas, como funcionários e moradores, e para áreas restritas em que um cartão poderia ser emprestado ou perdido. Cada pessoa é identificada pela própria digital.',
        },
        {
          title: 'Cuidados com a leitura',
          text: 'Dedos muito secos, úmidos, sujos ou com ferimentos podem dificultar a leitura. Por isso o sistema pode ser combinado com cartão ou senha como alternativa. Para fins de ponto trabalhista, confirme com o seu contador ou com o RH se o equipamento atende às exigências legais.',
        },
      ]}
      faq={[
        {
          question: 'Biometria ou reconhecimento facial: qual escolher?',
          answer: 'A biometria funciona bem para grupos fixos de pessoas; o reconhecimento facial agiliza o fluxo e dispensa o contato. Avaliamos o ambiente e o número de usuários e indicamos a melhor opção.',
        },
        {
          question: 'Quantas pessoas podem ser cadastradas?',
          answer: 'Depende do modelo do leitor. Informamos a capacidade na proposta.',
        },
        {
          question: 'A biometria funciona com catraca e fechadura eletrônica?',
          answer: 'Sim, pode ser integrada a catracas, fechaduras eletrônicas e portas.',
        },
      ]}
      relatedLinks={[
        {
          label: 'Reconhecimento facial',
          url: '/servicos/controle-de-acesso/reconhecimento-facial/',
        },
        {
          label: 'Catracas de acesso',
          url: '/servicos/cancelas-e-catracas/catracas-de-acesso/',
        },
        {
          label: 'Biometria, cartão RFID ou reconhecimento facial: qual escolher?',
          url: '/blog/biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher/',
        },
        {
          label: 'Controle de acesso não libera a porta mesmo com biometria aprovada',
          url: '/blog/controle-de-acesso-nao-libera-porta-mesmo-com-biometria-aprovada/',
        },
      ]}
      pillarLink={{
        url: '/servicos/controle-de-acesso/',
        label: 'Veja todos os detalhes sobre Controle de Acesso',
      }}
      ctaFinal={{
        title: 'Solicite um orçamento para controle de acesso por biometria',
        text: 'Avaliamos o local e apresentamos a solução de biometria mais adequada para a sua empresa ou condomínio.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      segmentBadge="Biometria Digital"
    />
  );
};
