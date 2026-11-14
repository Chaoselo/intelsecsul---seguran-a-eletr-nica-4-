import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';
import { MAINTENANCE_COMMON_FAQ } from '../../data/maintenanceCommonFaq';

export const CercaManutencaoPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Manutenção de Cerca Elétrica em Curitiba: Conserto e Revisão"
      metaDescription="Manutenção e conserto de cerca elétrica em Curitiba: central, sirene, bateria, fios e isoladores, de qualquer marca. Diagnóstico gratuito pelo WhatsApp."
      h1="Manutenção de cerca elétrica em Curitiba e Região Metropolitana"
      introText="Fazemos manutenção preventiva e conserto de cerca elétrica em residências, condomínios e empresas: central, sirene, bateria, fios, hastes e isoladores. Também realizamos a instalação e a manutenção de concertina."
      whenToHireTitle="Quando chamar a manutenção da cerca elétrica"
      whenToHireText="A cerca elétrica precisa de revisão periódica, principalmente quando dispara sem motivo, perde força, não aciona a sirene, ou depois de chuvas fortes e podas de árvores. Uma cerca com defeito deixa o muro desprotegido sem que ninguém perceba."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Problemas comuns em cerca elétrica"
      sintomasFrequentes={[
        {
          titulo: 'A cerca dispara sozinha',
          descricao: 'Vegetação encostando nos fios, isoladores trincados ou umidade podem causar o disparo.',
        },
        {
          titulo: 'A cerca dispara depois da chuva',
          descricao: 'Fuga de corrente por isoladores, fios ou conexões úmidas.',
        },
        {
          titulo: 'A central não liga ou sem pulso',
          descricao: 'Fonte, bateria ou a própria central precisam de teste.',
        },
        {
          titulo: 'A sirene não toca',
          descricao: 'Sirene, cabos ou central com defeito.',
        },
        {
          titulo: 'Fios rompidos ou frouxos',
          descricao: 'O perímetro fica sem proteção e precisa de reparo imediato.',
        },
        {
          titulo: 'O choque está fraco',
          descricao: 'Fuga de corrente, aterramento ou central com problema.',
        },
      ]}
      tiposAplicacaoTitle="O que fazemos na manutenção"
      tiposAplicacao={[
        {
          title: 'Manutenção de central de cerca elétrica',
          description: 'Teste, reparo ou troca da central e da fonte.',
        },
        {
          title: 'Troca de bateria e sirene',
          description: 'Verificação da carga e substituição de componentes sem carga ou com defeito.',
        },
        {
          title: 'Fios, hastes e isoladores',
          description: 'Reposição de fios rompidos, hastes soltas e isoladores trincados.',
        },
        {
          title: 'Revisão preventiva',
          description: 'Inspeção do perímetro para evitar disparos falsos e perda de proteção.',
        },
        {
          title: 'Concertina',
          description: 'Instalação e manutenção de concertina em muros e cercas.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Cerca elétrica residencial',
          description: 'Proteção perimetral sobre muros de casas com central de choque e bateria reserva.',
          url: '/servicos/cerca-eletrica/residencial/',
        },
        {
          title: 'Cerca elétrica para condomínio',
          description: 'Dimensionamento para perímetros extensos e integração com a portaria.',
          url: '/servicos/cerca-eletrica/condominio/',
        },
        {
          title: 'Contrato de manutenção',
          description: 'Visitas preventivas periódicas e suporte contínuo para residências, condomínios e empresas.',
          url: '/servicos/contrato-de-manutencao/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Revisão, reparo de fios, isoladores e central de cerca elétrica feitos por técnicos da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Envie foto do muro ou relate o sintoma pelo WhatsApp e receba a orientação inicial sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Quer revisões periódicas?',
        linkText: 'Veja o contrato de manutenção',
        url: '/servicos/contrato-de-manutencao/',
      }}
      relatedLinks={[
        {
          label: 'Cerca elétrica: instalação e manutenção',
          url: '/servicos/cerca-eletrica/',
        },
        {
          label: 'Cerca elétrica dispara depois da chuva: isoladores ou fuga de corrente',
          url: '/blog/cerca-eletrica-dispara-depois-da-chuva-isoladores-fuga-corrente-instalacao/',
        },
        {
          label: 'Cerca elétrica x concertina: diferenças e quando usar',
          url: '/blog/cerca-eletrica-x-concertina-diferenca/',
        },
        {
          label: 'Contrato de manutenção ou chamar quando quebra?',
          url: '/blog/contrato-manutencao-ou-chamar-quando-quebra/',
        },
      ]}
      faq={[
        {
          question: 'Por que a minha cerca elétrica dispara sozinha?',
          answer: 'As causas mais comuns são vegetação encostando nos fios, isoladores trincados, umidade e fuga de corrente. O diagnóstico identifica a origem.',
        },
        {
          question: 'Cerca eletrônica e cerca elétrica são a mesma coisa?',
          answer: 'No uso comum, sim: são dois nomes para o mesmo tipo de sistema, que emite pulsos nos fios do perímetro.',
        },
        {
          question: 'Com que frequência devo fazer manutenção da cerca elétrica?',
          answer: 'Recomendamos revisões periódicas. O contrato de manutenção prevê visitas preventivas trimestrais.',
        },
        {
          question: 'Vocês consertam cerca elétrica instalada por outra empresa?',
          answer: 'Sim. Fazemos o diagnóstico e o conserto de sistemas de diversas marcas, mesmo que não tenham sido instalados por nós.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
        ...MAINTENANCE_COMMON_FAQ.slice(1),
      ]}
      ctaFinal={{
        title: 'Cerca elétrica com defeito?',
        text: 'Descreva o problema pelo WhatsApp e receba um diagnóstico gratuito.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="cerca-eletrica/manutencao"
      canonicalPath="/servicos/cerca-eletrica/manutencao/"
    />
  );
};
