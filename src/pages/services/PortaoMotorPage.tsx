import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const PortaoMotorPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Motor para Portão Eletrônico: Instalação e Troca em Curitiba"
      metaDescription="Instalação e troca de motor para portão eletrônico em Curitiba: deslizante, basculante, pivotante e seccionado. Diagnóstico gratuito pelo WhatsApp."
      h1="Motor para portão eletrônico em Curitiba e Região Metropolitana"
      introText="Instalamos e trocamos motor para portão eletrônico em residências, condomínios e empresas, com central, receptor, controle e fotocélula dimensionados para o peso e o uso do seu portão. Fazemos a instalação e a manutenção de produtos de marcas como Garen, PPA, Rossi e Peccinin, em portões deslizantes, basculantes, pivotantes e seccionados."
      whenToHireTitle="Quando instalar ou trocar o motor"
      whenToHireText="Instale um motor quando quiser automatizar um portão manual. Troque o motor quando ele perder força, fizer barulho excessivo, esquentar, parar com frequência ou quando o conserto deixar de compensar. Antes de decidir, envie fotos e medidas do portão pelo WhatsApp: o tipo, o peso e a frequência de uso definem o motor adequado."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Sinais de que o motor precisa de troca ou reparo"
      sintomasFrequentes={[
        {
          titulo: 'Motor esquenta e desliga',
          descricao: 'Pode indicar sobrecarga, portão pesado ou sem lubrificação, ou desgaste do motor.',
        },
        {
          titulo: 'Motor faz barulho mas o portão não se move',
          descricao: 'Pode ser engrenagem desgastada, cremalheira danificada ou falha no sistema de tração.',
        },
        {
          titulo: 'Portão abre devagar ou perde força',
          descricao: 'Costuma indicar desgaste do motor, capacitor ou falta de manutenção no portão.',
        },
        {
          titulo: 'Barulho metálico durante o movimento',
          descricao: 'Engrenagens, rolamentos ou trilhos precisam de revisão.',
        },
        {
          titulo: 'O motor não obedece ao controle',
          descricao: 'Pode ser defeito na placa ou no receptor, e não no motor. O diagnóstico identifica a causa.',
        },
      ]}
      tiposAplicacaoTitle="Motores por tipo de portão"
      tiposAplicacao={[
        {
          title: 'Motor para portão deslizante',
          description: 'Para portões que correm sobre trilho, com cremalheira e motor lateral. Indicado para entradas largas e uso frequente.',
        },
        {
          title: 'Motor para portão basculante',
          description: 'Para garagens com portão que sobe e desce em bloco, com motor ajustado ao peso e ao contrapeso do portão.',
        },
        {
          title: 'Motor para portão pivotante',
          description: 'Para portões de abrir, de uma ou duas folhas, com braço articulado ou pistão.',
        },
        {
          title: 'Motor para portão seccionado',
          description: 'Para portões em painéis que sobem pelos trilhos do teto.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Manutenção de portão eletrônico',
          description: 'Conserto e revisão preventiva de motor, placa, engrenagens e estrutura do portão.',
          url: '/servicos/portao-automatico/manutencao/',
        },
        {
          title: 'Controle remoto para portão',
          description: 'Cópia, programação e fornecimento de controle remoto para diversas marcas.',
          url: '/servicos/controle-remoto-para-portao/',
        },
        {
          title: 'Porta de enrolar automática',
          description: 'Automação, instalação e conserto de motor para portas de enrolar.',
          url: '/servicos/portas-automaticas/porta-de-enrolar/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação e troca de motor realizadas por profissionais da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Envie fotos e medidas do portão pelo WhatsApp e receba a indicação do motor sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Seu portão já tem motor e está com defeito?',
        linkText: 'Veja o conserto e a manutenção de portão eletrônico',
        url: '/servicos/portao-automatico/manutencao/',
      }}
      relatedLinks={[
        {
          label: 'Portão eletrônico: instalação e automação',
          url: '/servicos/portao-automatico/',
        },
        {
          label: 'Portão eletrônico fazendo barulho: ajuste ou defeito?',
          url: '/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito/',
        },
        {
          label: 'Portão eletrônico trava no meio do caminho: causas',
          url: '/blog/portao-eletronico-trava-no-meio-do-caminho-causas/',
        },
        {
          label: 'Controle do portão não funciona: bateria, código ou receptor',
          url: '/blog/controle-remoto-portao-nao-funciona-bateria-codificacao-receptor/',
        },
      ]}
      faq={[
        {
          question: 'Qual motor é indicado para o meu portão?',
          answer: 'Depende do tipo, do peso, do tamanho e da frequência de uso do portão. Envie fotos e medidas pelo WhatsApp para um diagnóstico gratuito e indicamos o motor adequado.',
        },
        {
          question: 'Vocês instalam motor de quais marcas?',
          answer: 'Fazemos a instalação e a manutenção de produtos de diversas marcas, como Garen, PPA, Rossi e Peccinin. Informe a marca e o modelo pelo WhatsApp.',
        },
        {
          question: 'Dá para automatizar um portão manual?',
          answer: 'Na maioria dos casos, sim, desde que o portão esteja alinhado e em bom estado. Avaliamos o portão e as guias antes de indicar a automação.',
        },
        {
          question: 'Quando vale trocar o motor em vez de consertar?',
          answer: 'Quando o motor está muito desgastado, esquenta com frequência ou o conserto deixou de compensar. Fazemos o diagnóstico e indicamos a opção mais vantajosa.',
        },
        {
          question: 'O portão pode ser acionado pelo celular?',
          answer: 'Depende do modelo da central. Muitos sistemas usam controle remoto e alguns permitem acionamento pelo celular. Conte o que você precisa pelo WhatsApp.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
      ]}
      ctaFinal={{
        title: 'Precisa de motor para o seu portão?',
        text: 'Envie fotos e medidas pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="portao-automatico/motor"
      canonicalPath="/servicos/portao-automatico/motor/"
    />
  );
};
