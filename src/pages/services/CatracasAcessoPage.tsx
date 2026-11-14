import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const CatracasAcessoPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Catraca de Acesso em Curitiba: Instalação e Manutenção"
      metaDescription="Instalação e manutenção de catraca de acesso em Curitiba: com cartão, biometria ou reconhecimento facial, para empresas e condomínios. Solicite orçamento."
      h1="Catraca de acesso em Curitiba e Região Metropolitana"
      introText="Instalamos e fazemos a manutenção de catracas de acesso para empresas, indústrias e condomínios, com leitor de cartão, biometria ou reconhecimento facial e integração ao sistema de controle de acesso. Se a sua catraca travou ou não reconhece mais os usuários, descreva o problema pelo WhatsApp."
      whenToHireTitle="Quando instalar ou consertar uma catraca"
      whenToHireText="Instale uma catraca quando precisar controlar quem entra e quem sai, registrar horários e impedir acessos sem autorização. Chame a manutenção quando a catraca não girar, travar, não reconhecer cartão ou biometria, ou quando o braço estiver solto ou quebrado."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Problemas comuns em catracas"
      sintomasFrequentes={[
        {
          titulo: 'A catraca não gira',
          descricao: 'Pode ser falha de energia, fechadura da catraca ou comando da placa.',
        },
        {
          titulo: 'A catraca trava e não libera o giro',
          descricao: 'Mecanismo travado, sensor de giro com defeito ou configuração incorreta.',
        },
        {
          titulo: 'O leitor não reconhece cartão ou biometria',
          descricao: 'Leitor sujo ou com defeito, cadastro incorreto ou falha de comunicação.',
        },
        {
          titulo: 'A catraca gira livre, sem autorização',
          descricao: 'Falha no mecanismo de bloqueio ou na placa de comando.',
        },
        {
          titulo: 'O braço está solto ou quebrado',
          descricao: 'Precisa de reparo ou troca para voltar a funcionar com segurança.',
        },
        {
          titulo: 'A catraca não liga',
          descricao: 'Fonte, cabos ou placa precisam de diagnóstico.',
        },
      ]}
      tiposAplicacaoTitle="Tipos de catraca e de identificação"
      tiposAplicacao={[
        {
          title: 'Catraca de braços',
          description: 'Modelo com braços giratórios para portarias, recepções e entradas de empresas.',
        },
        {
          title: 'Catraca com cartão ou tag',
          description: 'Liberação por cartão de proximidade (RFID) para funcionários e moradores.',
        },
        {
          title: 'Catraca com biometria',
          description: 'Liberação por impressão digital, indicada para grupos fixos de pessoas.',
        },
        {
          title: 'Catraca com reconhecimento facial',
          description: 'Liberação sem contato, que agiliza o fluxo de pessoas.',
        },
        {
          title: 'Integração com controle de acesso',
          description: 'Registro de quem passou e em que horário, com relatórios pelo software.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Cancelas automáticas',
          description: 'Controle de entrada e saída de veículos em condomínios, empresas e estacionamentos.',
          url: '/servicos/cancelas-e-catracas/cancelas-automaticas/',
        },
        {
          title: 'Controle de acesso',
          description: 'Gestão completa de portarias, entradas e áreas restritas com relatórios.',
          url: '/servicos/controle-de-acesso/',
        },
        {
          title: 'Controle por biometria',
          description: 'Leitores biométricos integrados a catracas, portas e portarias.',
          url: '/servicos/controle-de-acesso/biometria/',
        },
        {
          title: 'Reconhecimento facial',
          description: 'Liberação sem contato e ágil para portarias e recepções.',
          url: '/servicos/controle-de-acesso/reconhecimento-facial/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação e manutenção de catracas realizadas por profissionais da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Descreva o problema ou o modelo de catraca pelo WhatsApp e receba orientação técnica sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para empresas, indústrias e condomínios.',
        },
      ]}
      crossLink={{
        text: 'Quer integrar a catraca a um sistema completo?',
        linkText: 'Veja o controle de acesso',
        url: '/servicos/controle-de-acesso/',
      }}
      relatedLinks={[
        {
          label: 'Cancelas e catracas: visão geral',
          url: '/servicos/cancelas-e-catracas/',
        },
        {
          label: 'Cancela ou catraca travou: diagnóstico rápido por sintoma',
          url: '/blog/cancela-ou-catraca-travou-diagnostico-rapido/',
        },
        {
          label: 'Biometria, RFID ou reconhecimento facial: qual escolher?',
          url: '/blog/biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher/',
        },
        {
          label: 'Controle de acesso não libera a porta com biometria aprovada',
          url: '/blog/controle-de-acesso-nao-libera-porta-mesmo-com-biometria-aprovada/',
        },
      ]}
      faq={[
        {
          question: 'Qual a diferença entre catraca e cancela?',
          answer: 'A catraca controla a passagem de pessoas; a cancela controla veículos. As duas podem fazer parte do mesmo sistema de controle de acesso.',
        },
        {
          question: 'Catraca com biometria ou com reconhecimento facial: qual escolher?',
          answer: 'A biometria funciona bem para grupos fixos de pessoas; o reconhecimento facial agiliza o fluxo e dispensa o contato. Avaliamos o ambiente e o número de usuários e indicamos a melhor opção.',
        },
        {
          question: 'A catraca registra o horário de entrada e saída?',
          answer: 'Quando está integrada ao software de controle de acesso, sim: o sistema registra quem passou e em que horário.',
        },
        {
          question: 'Vocês fazem manutenção de catraca já instalada?',
          answer: 'Sim, em catracas de diversas marcas. Descreva o defeito pelo WhatsApp para um diagnóstico gratuito.',
        },
        {
          question: 'Como funciona a visita técnica?',
          answer: 'O primeiro diagnóstico é gratuito pelo WhatsApp. Se for preciso ir até o local, consulte a taxa de visita.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
      ]}
      ctaFinal={{
        title: 'Precisa instalar ou consertar uma catraca?',
        text: 'Descreva o local e o problema pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="cancelas-e-catracas/catracas-de-acesso"
      canonicalPath="/servicos/cancelas-e-catracas/catracas-de-acesso/"
    />
  );
};
