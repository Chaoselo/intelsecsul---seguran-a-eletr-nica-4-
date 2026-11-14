import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';
import { MAINTENANCE_COMMON_FAQ } from '../../data/maintenanceCommonFaq';

export const InterfoneManutencaoPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Manutenção e Conserto de Interfone em Curitiba"
      metaDescription="Manutenção e conserto de interfone em Curitiba: sem áudio, não toca ou não abre o portão, residencial e predial. Diagnóstico gratuito pelo WhatsApp."
      h1="Manutenção e conserto de interfone em Curitiba e Região Metropolitana"
      introText="Fazemos manutenção preventiva e conserto de interfones residenciais e prediais, em casas, prédios, condomínios e empresas. Atendemos interfones de diversas marcas, como Intelbras, e também sistemas instalados por outra empresa."
      whenToHireTitle="Quando chamar a manutenção do interfone"
      whenToHireText="Chame a manutenção quando o interfone não tocar, estiver sem áudio ou com chiado, não abrir o portão ou a porta, ou quando a portaria não conseguir chamar os apartamentos. Quanto antes o defeito for corrigido, menos moradores ficam sem comunicação."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Problemas comuns em interfones"
      sintomasFrequentes={[
        {
          titulo: 'O interfone não toca no apartamento',
          descricao: 'Pode ser defeito no aparelho, na fiação ou na central.',
        },
        {
          titulo: 'Sem áudio ou com chiado',
          descricao: 'Aparelho, fonte ou cabeamento precisam de teste.',
        },
        {
          titulo: 'Fala, mas não abre o portão',
          descricao: 'Pode ser botoeira, fechadura ou relé de acionamento.',
        },
        {
          titulo: 'A portaria não chama os apartamentos',
          descricao: 'Falha na central ou em um trecho da instalação.',
        },
        {
          titulo: 'Videoporteiro sem imagem',
          descricao: 'Câmera, cabo ou fonte com defeito.',
        },
        {
          titulo: 'Interfone sem energia',
          descricao: 'Fonte e conexões precisam de diagnóstico.',
        },
      ]}
      tiposAplicacaoTitle="O que fazemos na manutenção"
      tiposAplicacao={[
        {
          title: 'Interfone residencial',
          description: 'Diagnóstico e conserto de aparelho, botoeira, fonte e fiação.',
        },
        {
          title: 'Interfone predial e de condomínio',
          description: 'Manutenção de central, portaria e interfones dos apartamentos.',
        },
        {
          title: 'Videoporteiro',
          description: 'Conserto de câmera, tela e comunicação de áudio e imagem.',
        },
        {
          title: 'Abertura de portão e fechadura',
          description: 'Ajuste do acionamento do portão ou da fechadura pelo interfone.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Videoporteiro e porteiro eletrônico',
          description: 'Instalação de porteiro com áudio e câmera para ver quem chama antes de abrir.',
          url: '/servicos/interfonia/videoporteiro/',
        },
        {
          title: 'Interfonia para condomínio',
          description: 'Comunicação integrada à portaria, vídeo-porteiro e suporte a portaria remota.',
          url: '/servicos/interfonia/condominio/',
        },
        {
          title: 'Contrato de manutenção',
          description: 'Visitas preventivas periódicas e suporte contínuo para prédios e empresas.',
          url: '/servicos/contrato-de-manutencao/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Diagnóstico e conserto de interfone feitos por técnicos da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Descreva o defeito ou envie foto do aparelho pelo WhatsApp para triagem inicial sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Prédio ou condomínio?',
        linkText: 'Veja o contrato de manutenção',
        url: '/servicos/contrato-de-manutencao/',
      }}
      relatedLinks={[
        {
          label: 'Interfonia: instalação e manutenção',
          url: '/servicos/interfonia/',
        },
        {
          label: 'Interfone não toca no apartamento: causas e sequência de testes',
          url: '/blog/interfone-nao-toca-no-apartamento-causas-testes/',
        },
        {
          label: 'Interfone funciona para falar, mas não abre o portão: causas',
          url: '/blog/interfone-funciona-para-falar-mas-nao-abre-o-portao/',
        },
        {
          label: 'Contrato de manutenção ou chamar quando quebra?',
          url: '/blog/contrato-manutencao-ou-chamar-quando-quebra/',
        },
      ]}
      faq={[
        {
          question: 'Por que o interfone não toca no apartamento?',
          answer: 'As causas mais comuns são aparelho com defeito, fiação interrompida ou falha na central. O diagnóstico identifica o ponto do problema.',
        },
        {
          question: 'O interfone fala mas não abre o portão. O que pode ser?',
          answer: 'Pode ser defeito na botoeira, na fechadura ou no relé de acionamento. Descreva o que acontece pelo WhatsApp para um diagnóstico gratuito.',
        },
        {
          question: 'Vocês consertam interfone Intelbras e de outras marcas?',
          answer: 'Fazemos a manutenção de produtos de diversas marcas, como Intelbras. Informe o modelo pelo WhatsApp.',
        },
        {
          question: 'Vocês consertam interfone instalado por outra empresa?',
          answer: 'Sim. Fazemos o diagnóstico e o conserto mesmo em sistemas que não foram instalados por nós.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
        ...MAINTENANCE_COMMON_FAQ.slice(1),
      ]}
      ctaFinal={{
        title: 'Interfone com defeito?',
        text: 'Descreva o problema pelo WhatsApp e receba um diagnóstico gratuito.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="interfonia/manutencao"
      canonicalPath="/servicos/interfonia/manutencao/"
    />
  );
};
