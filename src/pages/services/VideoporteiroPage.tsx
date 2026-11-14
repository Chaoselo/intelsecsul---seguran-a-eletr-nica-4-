import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const VideoporteiroPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Videoporteiro e Porteiro Eletrônico em Curitiba: Instalação"
      metaDescription="Instalação de videoporteiro, porteiro eletrônico e interfone com câmera em Curitiba, para casas, prédios e empresas. Diagnóstico gratuito pelo WhatsApp."
      h1="Videoporteiro e porteiro eletrônico em Curitiba e região"
      introText="Instalamos videoporteiro, porteiro eletrônico e interfone com câmera em casas, prédios e empresas. Você vê e fala com quem chama, libera o portão ou a porta à distância e ganha mais segurança na entrada. Fazemos a instalação e a manutenção de produtos de diversas marcas, como Intelbras."
      whenToHireTitle="Quando instalar um videoporteiro"
      whenToHireText="Instale o videoporteiro quando quiser ver quem está no portão antes de abrir, substituir um interfone antigo ou integrar a entrada ao portão eletrônico e à fechadura. Em prédios e condomínios, a escolha depende do número de unidades e do tipo de portaria."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Situações em que o videoporteiro resolve"
      sintomasFrequentes={[
        {
          titulo: 'Ver quem chama antes de abrir',
          descricao: 'A imagem na tela evita abrir o portão ou a porta para desconhecidos.',
        },
        {
          titulo: 'Abrir o portão sem sair de dentro',
          descricao: 'O videoporteiro pode acionar o motor do portão ou a fechadura eletrônica.',
        },
        {
          titulo: 'Receber encomendas e visitas com mais segurança',
          descricao: 'Você atende, vê quem é e decide se libera a entrada.',
        },
        {
          titulo: 'Substituir um interfone antigo',
          descricao: 'Trocamos o aparelho e adaptamos a instalação existente sempre que possível.',
        },
      ]}
      tiposAplicacaoTitle="Opções de videoporteiro e interfone"
      tiposAplicacao={[
        {
          title: 'Videoporteiro residencial',
          description: 'Câmera e tela para ver e falar com quem chama, com acionamento do portão ou da fechadura.',
        },
        {
          title: 'Porteiro eletrônico',
          description: 'Atendimento por áudio na entrada de casas e comércios, com abertura à distância.',
        },
        {
          title: 'Interfone com câmera',
          description: 'Interfone com imagem para ver o visitante antes de atender.',
        },
        {
          title: 'Interfone sem fio',
          description: 'Para casas em que passar cabos é difícil; avaliamos o alcance e a interferência do local.',
        },
        {
          title: 'Videoporteiro para prédio e condomínio',
          description: 'Sistemas com várias unidades e portaria. Veja a página de interfonia para condomínios.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Interfonia para condomínio',
          description: 'Comunicação integrada à portaria, vídeo-porteiro e suporte a portaria remota.',
          url: '/servicos/interfonia/condominio/',
        },
        {
          title: 'Manutenção de interfone',
          description: 'Diagnóstico e conserto de interfone sem áudio, que não toca ou não abre o portão.',
          url: '/servicos/interfonia/manutencao/',
        },
        {
          title: 'Fechaduras eletrônicas',
          description: 'Travamento eletrônico de portas e portões integrado ao videoporteiro e ao controle de acesso.',
          url: '/servicos/fechaduras-eletronicas/',
        },
        {
          title: 'Portão eletrônico',
          description: 'Instalação, automação e abertura à distância integrada ao porteiro eletrônico.',
          url: '/servicos/portao-automatico/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação de videoporteiro e porteiro eletrônico feita por técnicos da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Descreva o tipo de entrada pelo WhatsApp e receba a orientação inicial sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Quer abrir o portão pelo videoporteiro?',
        linkText: 'Veja a instalação de portão eletrônico',
        url: '/servicos/portao-automatico/',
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
          label: 'Segurança eletrônica para condomínios',
          url: '/blog/seguranca-eletronica-para-condominios/',
        },
      ]}
      faq={[
        {
          question: 'Qual a diferença entre porteiro eletrônico e videoporteiro?',
          answer: 'O porteiro eletrônico atende por áudio; o videoporteiro acrescenta câmera e tela para ver quem está chamando.',
        },
        {
          question: 'O videoporteiro abre o portão?',
          answer: 'Sim. Ele pode acionar o motor do portão eletrônico ou a fechadura eletrônica, conforme a instalação.',
        },
        {
          question: 'Dá para atender pelo celular?',
          answer: 'Alguns modelos permitem atender e abrir pelo celular. A disponibilidade depende do aparelho. Conte a sua necessidade pelo WhatsApp.',
        },
        {
          question: 'Interfone sem fio funciona bem?',
          answer: 'Funciona bem quando há bom alcance e pouca interferência. Em distâncias maiores ou paredes espessas, a instalação com fio é mais estável. Avaliamos o local.',
        },
        {
          question: 'Vocês instalam videoporteiro de quais marcas?',
          answer: 'Fazemos a instalação e a manutenção de produtos de diversas marcas, como Intelbras. Informe o modelo ou peça uma indicação pelo WhatsApp.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
      ]}
      ctaFinal={{
        title: 'Quer instalar um videoporteiro?',
        text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="interfonia/videoporteiro"
      canonicalPath="/servicos/interfonia/videoporteiro/"
    />
  );
};
