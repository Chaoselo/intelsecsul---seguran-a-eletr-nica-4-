import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const FechadurasEletronicasPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Fechadura Eletrônica e Digital: Instalação em Curitiba"
      metaDescription="Instalação e manutenção de fechadura eletrônica e digital em Curitiba: biometria, senha, cartão e eletroímã. Integra ao controle de acesso. Solicite orçamento."
      h1="Fechaduras eletrônicas em Curitiba e Região Metropolitana"
      introText="Instalamos fechadura eletrônica e digital, com abertura por biometria, senha, cartão ou tag, além de fechadura eletroímã (trava magnética), integradas ao controle de acesso para residências, condomínios e empresas em Curitiba e região. Realizamos instalação e manutenção de produtos de marcas como Intelbras e outros fabricantes renomados."
      whenToHireTitle="Quando instalar fechadura eletrônica"
      whenToHireText="As fechaduras eletrônicas são indicadas para portas de áreas que precisam de controle rígido de acesso, como salas de servidores, almoxarifados, salas de reunião, consultórios, laboratórios ou áreas restritas de condomínios e empresas. O sistema pode utilizar modelos com eletroímã (travamento magnético por força de atração), fechaduras de embutir solenoide ou fechaduras digitais por biometria e senha. Diferente de uma fechadura convencional, elas são liberadas eletronicamente, o que permite integrar o travamento a um sistema de controle de acesso e manter um registro confiável de quem entrou em cada ambiente."
      sintomasFrequentes={[
        {
          titulo: "Eletroímã fraco e abrindo com um empurrão leve",
          descricao: "Limpeza da placa de atração (bloco de atrito), alinhamento de suporte ZL e regulagem de tensão 12V.",
        },
        {
          titulo: "Porta de vidro/madeira desalinhada raspando no batente e não trancando",
          descricao: "Ajuste e regulagem de pivôs de porta de vidro, dobradiças e alinhamento do suporte do magneto.",
        },
        {
          titulo: "Fechadura eletrônica fazendo barulho de zumbido contínuo/chiado",
          descricao: "Substituição da fonte de alimentação com ruído AC por fonte chaveada com saída DC regulada.",
        },
        {
          titulo: "Fechadura soltando sozinha durante o dia e deixando a porta destravada",
          descricao: "Troca do relé da placa de acionamento por falha de retenção de corrente.",
        },
        {
          titulo: "Porta destravada mas o leitor biométrico/cartão continua dando sinal verde",
          descricao: "Verificação da fiação do sensor de estado da porta (reed switch interno do eletroímã).",
        },
        {
          titulo: "Botoeira de saída não liberta o eletroímã quando pressionada",
          descricao: "Troca do micro-switch da botoeira e checagem do circuito de interrupção NC (Normalmente Fechado).",
        },
        {
          titulo: "Eletroímã esquentando excessivamente até queimar a pintura da porta",
          descricao: "Dimensionamento da voltagem da fonte (redução de 15V para 12V estáveis) e troca do eletroímã danificado.",
        },
        {
          titulo: "Porta de emergência com fechadura eletrônica travada durante queda de energia",
          descricao: "Instalação de no-break dedicado e botoeira de emergência do tipo 'Quebre o Vidro' (Fail-Safe).",
        },
        {
          titulo: "Fechadura solenóide com pino emperrado dentro do orifício do batente",
          descricao: "Desmontagem, limpeza do cilindro de passagem do pino de aço e lubrificação com grafite.",
        },
        {
          titulo: "Fechadura elétrica com barulho seco de 'estalo' mas sem abrir a porta",
          descricao: "Troca da bobina elétrica de pulso e ajuste da pressão da mola do batente mecânico.",
        },
      ]}
      tiposAplicacaoTitle="Tipos e aplicações"
      tiposAplicacao={[
        {
          title: 'Fechadura eletroímã',
          description: 'Trava magnética para portas de entrada de empresas, condomínios e salas restritas, liberada por botoeira, cartão, biometria ou interfone, e integrada ao controle de acesso.',
        },
        {
          title: 'Fechadura digital com biometria',
          description: 'Liberação por impressão digital de alta precisão, ideal para residências, escritórios e salas de diretoria.',
        },
        {
          title: 'Fechadura digital com senha',
          description: 'Teclado touch screen com senhas personalizadas para moradores, funcionários e visitantes.',
        },
        {
          title: 'Fechadura com cartão ou tag RFID',
          description: 'Abertura rápida por aproximação de chaveiro ou cartão, muito prática para fluxo de funcionários e moradores.',
        },
        {
          title: 'Fechadura eletrônica de sobrepor',
          description: 'Instalada na parte superior da porta, com alta força de travamento.',
        },
        {
          title: 'Fechadura eletrônica de embutir',
          description: 'Instalação mais discreta, indicada para portas onde a estética é importante.',
        },
        {
          title: 'Botoeira de emergência',
          description: 'Permite liberar a porta manualmente em situações de emergência.',
        },
      ]}
      diferenciais={[
        {
          title: 'Integração com controle de acesso',
          description: 'Funciona junto com biometria, cartão ou senha.',
        },
        {
          title: 'Instalação conforme normas de segurança',
          description: 'Inclui botoeira de emergência para evitar bloqueios em situações de risco.',
        },
        {
          title: 'Suporte técnico especializado',
          description: 'Manutenção e ajustes realizados pela equipe própria.',
        },
      ]}
      faq={[
        {
          question: 'Qual a diferença entre fechadura eletrônica e fechadura digital?',
          answer: 'No dia a dia, os dois nomes são usados para o mesmo tipo de produto: uma fechadura que abre por biometria, senha, cartão ou aplicativo, sem depender só da chave. Avaliamos a sua porta e indicamos o modelo.',
        },
        {
          question: 'O que é uma fechadura eletroímã?',
          answer: 'É uma trava magnética: a porta fica travada enquanto o eletroímã recebe energia e é liberada por botoeira, cartão, biometria ou interfone. É muito usada em empresas e condomínios.',
        },
        {
          question: 'A fechadura digital funciona sem energia?',
          answer: 'Modelos com bateria ou pilhas continuam funcionando em caso de queda de energia, e a maioria tem abertura de emergência. Confirmamos o modelo mais adequado durante o diagnóstico.',
        },
        {
          question: 'A fechadura eletrônica é segura em caso de falta de energia?',
          answer: 'Sim, projetos bem dimensionados incluem botoeira de emergência e, quando necessário, bateria reserva para evitar o travamento indevido da porta.',
        },
        {
          question: 'É possível integrar a fechadura eletrônica à biometria já instalada?',
          answer: 'Sim, é possível integrar a fechadura a sistemas de biometria, cartão ou reconhecimento facial já existentes.',
        },
        {
          question: 'Qual a diferença entre fechadura de sobrepor e embutida?',
          answer: 'A de sobrepor é instalada na superfície da porta e tem maior força de travamento; a embutida é mais discreta esteticamente.',
        },
        {
          question: 'A instalação exige algum tipo de norma de segurança?',
          answer: 'Sim, é necessário prever uma forma de liberação manual em emergências, como uma botoeira, para garantir a saída segura das pessoas.',
        },
        {
          question: 'Vocês fazem manutenção de fechaduras eletrônicas (também chamadas de fechaduras digitais)?',
          answer: 'Sim. Fazemos manutenção e conserto de fechaduras eletrônicas (também chamadas de fechaduras digitais) de todas as marcas e modelos em Curitiba e Região Metropolitana. Comece pelo diagnóstico gratuito pelo WhatsApp; se for necessário ir até o local, consulte a taxa de visita. Também oferecemos contrato de manutenção, com visitas preventivas trimestrais ou conforme a necessidade do cliente.',
        },
      ]}
      ctaFinal={{
        title: 'Solicite um orçamento para fechaduras eletrônicas',
        text: 'Avaliamos o ambiente e indicamos a solução de travamento eletrônico mais adequada.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      relatedLinks={[
        {
          label: 'Produtos Intelbras: instalação e manutenção',
          url: '/marcas/intelbras/',
        },
      ]}
      serviceSlug="fechaduras-eletronicas"
    />
  );
};
