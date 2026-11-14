import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const AlarmeMonitoradoPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Instalação de Alarme em Curitiba: Residencial e Empresa"
      metaDescription="Instalação e manutenção de alarme residencial e empresarial em Curitiba e região: sensores, sirene e aviso no celular. Solicite orçamento."
      h1="Instalação e manutenção de alarme em Curitiba e Região Metropolitana"
      introText="Projetamos, instalamos e realizamos a manutenção preventiva e corretiva de sistemas de alarme para residências, comércios e empresas, com ou sem fio. Sensores de presença e de abertura, sirene e aviso no celular pelo aplicativo protegem o seu imóvel mesmo quando você não está."
      whenToHireTitle="Quando instalar ou realizar manutenção no seu alarme"
      whenToHireText="Um sistema de alarme bem projetado é essencial para prevenir invasões em residências, condomínios e estabelecimentos comerciais. Se você passa longos períodos fora do imóvel, deseja ser notificado instantaneamente pelo smartphone ao sinal de qualquer disparo, ou possui um sistema antigo que necessita de manutenção técnica e troca de baterias, a Intelsecsul oferece a solução ideal. Atuamos com venda, instalação profissional sem fiação exposta e assistência técnica especializada com equipe própria em toda a Região Metropolitana de Curitiba."
      sintomasFrequentes={[
        {
          titulo: "Sensor de presença (PIR) disparando sozinho sem ninguém",
          descricao: "Calibração de sensibilidade, ajuste de função PET e substituição de sensores descalibrados.",
        },
        {
          titulo: "Teclado apitando com aviso de 'Bateria Fraca' ou 'Falha'",
          descricao: "Substituição da bateria selada de 12V da central e teste de carga da rede elétrica.",
        },
        {
          titulo: "Central não aceita a senha master ou exibe 'Zona Aberta'",
          descricao: "Reset técnico, reprogramação do sistema e fechamento de zonas com resistor de fim de linha.",
        },
        {
          titulo: "Sirene do alarme tocando fraca, rouca ou queimada",
          descricao: "Troca de sirene piezoelétrica/bitonal e teste de saída de alta potência da placa do alarme.",
        },
        {
          titulo: "Controle remoto não responde ou funciona apenas colado na central",
          descricao: "Troca de pilha, limpeza de contatos e codificação de novos controles na frequência correta.",
        },
        {
          titulo: "Central desconectada do Wi-Fi sem notificar no celular",
          descricao: "Reconfiguração do módulo IP, atualização de firmware e instalação de chip GSM de backup.",
        },
        {
          titulo: "Sensor magnético de porta/janela descolou ou quebrou",
          descricao: "Reinstalação com fita de alta fixação ou parafusamento e alinhamento de ímã de contato.",
        },
        {
          titulo: "Disparo falso do alarme quando chove, venta ou cai raio",
          descricao: "Isolamento de fiação exposta, troca de sensores externos por modelos com dupla tecnologia (PIR + Micro-ondas).",
        },
        {
          titulo: "Central desligando totalmente durante quedas de energia na rua",
          descricao: "Troca do fusível de proteção e substituição da bateria de backup de emergência.",
        },
        {
          titulo: "Sensor de barreira infravermelha externa desalinhar",
          descricao: "Realinhamento óptico de feixe infravermelho e ajuste de altura para evitar passagem de pequenos animais.",
        },
        {
          titulo: "Botão de pânico da recepção/portaria sem sinal",
          descricao: "Substituição do botão físico de emergência e teste de continuidade do cabo até a central.",
        },
        {
          titulo: "Fiação do alarme partida ou com zinabre nas junções",
          descricao: "Revisão da malha de cabeamento, solda nos pontos de emenda e isolamento contra umidade.",
        },
      ]}
      tiposAplicacaoTitle="Equipamentos e aplicações"
      tiposAplicacao={[
        {
          title: 'Sensores de Abertura Magnéticos',
          description: 'Instalados em portas, portões e janelas, detectam imediatamente qualquer tentativa de intrusão.',
        },
        {
          title: 'Sensores de Presença e Movimento',
          description: 'Detectam movimentação indevida em ambientes internos ou externos, mesmo em escuridão total.',
        },
        {
          title: 'Centrais de Alarme com Wi-Fi/GPRS',
          description: 'Centrais inteligentes que enviam notificações em tempo real direto para o celular dos usuários.',
        },
        {
          title: 'Sirenes de Alto Decibel e Bateria Reserva',
          description: 'Efeito inibidor imediato e autonomia de funcionamento garantida mesmo em quedas de energia elétrica.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Manutenção e conserto de alarme',
          description: 'Conserto e revisão de central, sensores, sirene, controles e bateria de alarmes.',
          url: '/servicos/instalacao-de-alarmes/manutencao/',
        },
        {
          title: 'Alarme Residencial',
          description: 'Sensores de presença e abertura para casas e apartamentos com alerta no celular.',
          url: '/servicos/instalacao-de-alarmes/residencial/',
        },
        {
          title: 'Alarme Empresarial',
          description: 'Proteção perimetral e interna para comércios, escritórios e galpões.',
          url: '/servicos/instalacao-de-alarmes/empresarial/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação ágil, limpa e com configuração completa no seu smartphone.',
        },
        {
          title: 'Sem mensalidades obrigatórias',
          description: 'O equipamento e a instalação são seus, sem ficar preso a contratos abusivos.',
        },
        {
          title: 'Notificações e controle via App',
          description: 'Arme, desarme e receba alertas de disparo instantâneos de qualquer lugar.',
        },
      ]}
      faq={[
        {
          question: 'Qual a diferença entre alarme com fio e sem fio?',
          answer: 'No alarme com fio, os sensores se ligam à central por cabos; no sem fio, os sensores usam bateria e comunicação por rádio. Avaliamos o imóvel e indicamos o mais adequado.',
        },
        {
          question: 'Vocês oferecem monitoramento 24 horas do alarme?',
          answer: 'Não. Nosso trabalho é a instalação, a manutenção e a assistência técnica dos equipamentos. O alarme dispara a sirene no local e, nos sistemas com aplicativo, avisa você pelo celular.',
        },
        {
          question: 'Vocês fazem manutenção em alarme já instalado, de outra empresa?',
          answer: 'Sim. Fazemos troca de bateria, sensor e sirene, reprogramação e diagnóstico de falhas em sistemas de diversas marcas, como Intelbras. Descreva o problema pelo WhatsApp.',
        },
        {
          question: 'O alarme avisa no meu celular?',
          answer: 'Sim, nos sistemas com conectividade o aplicativo envia notificação de disparo e permite armar e desarmar o alarme à distância.',
        },
        {
          question: 'O alarme funciona mesmo se acabar a energia elétrica?',
          answer: 'Sim, instalamos centrais com bateria de nobreak integrada que mantêm o alarme operando normalmente durante quedas de energia.',
        },
        {
          question: 'Vocês cobram mensalidade pelo uso do alarme?',
          answer: 'Nossos projetos de instalação e venda de equipamentos não possuem mensalidades obrigatórias. O sistema é 100% seu.',
        },
      ]}
      ctaFinal={{
        title: 'Solicite um orçamento para o seu alarme',
        text: 'Nossa equipe técnica avalia suas necessidades e oferece o projeto ideal para seu imóvel em Curitiba e Região.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="instalacao-de-alarmes"
    />
  );
};
