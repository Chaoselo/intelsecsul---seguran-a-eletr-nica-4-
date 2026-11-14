import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const CamerasCelularPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Câmeras com Acesso pelo Celular em Curitiba: Instalação"
      metaDescription="Instalação de câmeras de segurança com acesso pelo celular em Curitiba: Wi-Fi ou cabeadas, com imagens ao vivo e gravadas. Diagnóstico gratuito pelo WhatsApp."
      h1="Câmeras de monitoramento com acesso pelo celular em Curitiba e região"
      introText="Instalamos câmeras de segurança para você acompanhar a sua casa ou empresa pelo celular, ao vivo e nas gravações. O acompanhamento é feito por você, pelo aplicativo; não oferecemos central de monitoramento. Fazemos a instalação e a manutenção de produtos de diversas marcas, como Intelbras e Hikvision."
      whenToHireTitle="Quando instalar câmeras com acesso pelo celular"
      whenToHireText="Instale câmeras com acesso remoto quando quiser acompanhar o imóvel, a loja ou a empresa à distância, conferir o que aconteceu em um horário específico ou receber aviso quando houver movimento. O número de câmeras e o tipo (Wi-Fi ou cabeada) dependem do local."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Situações em que o acesso pelo celular ajuda"
      sintomasFrequentes={[
        {
          titulo: 'Acompanhar a casa à distância',
          descricao: 'Veja as imagens ao vivo de qualquer lugar com internet.',
        },
        {
          titulo: 'Conferir o que aconteceu',
          descricao: 'Reveja as gravações de um horário específico.',
        },
        {
          titulo: 'Acompanhar a loja ou a empresa',
          descricao: 'Acesse as câmeras fora do horário de funcionamento.',
        },
        {
          titulo: 'Receber aviso de movimento',
          descricao: 'Alertas no celular nas câmeras com essa função.',
        },
      ]}
      tiposAplicacaoTitle="Opções de câmeras com acesso pelo celular"
      tiposAplicacao={[
        {
          title: 'Câmera Wi-Fi',
          description: 'Instalação mais simples e flexível, ideal quando o sinal de Wi-Fi é bom no ponto da câmera.',
        },
        {
          title: 'Câmera IP com cabo',
          description: 'Sinal mais estável, indicada para áreas externas e para muitas câmeras.',
        },
        {
          title: 'Sistema com DVR ou NVR',
          description: 'Gravação centralizada e acesso às imagens pelo celular.',
        },
        {
          title: 'Aviso de movimento no celular',
          description: 'Alertas quando a câmera detecta movimento, nos modelos com essa função.',
        },
        {
          title: 'Câmeras de marcas como Intelbras e Hikvision',
          description: 'Instalação e configuração do aplicativo e do acesso remoto.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Câmeras residenciais',
          description: 'Proteção para casas e apartamentos com foco em pontos de entrada, garagem e quintal.',
          url: '/servicos/cameras-de-seguranca/residencial/',
        },
        {
          title: 'Câmeras para empresas',
          description: 'Cobertura de caixa, estoque e fluxo de clientes para lojas e escritórios.',
          url: '/servicos/cameras-de-seguranca/comercial/',
        },
        {
          title: 'Manutenção de câmeras',
          description: 'Conserto de câmera sem imagem, offline no celular ou que não grava.',
          url: '/servicos/cameras-de-seguranca/manutencao/',
        },
        {
          title: 'Aluguel de câmeras',
          description: 'Câmeras IP em comodato com instalação e manutenção inclusas na mensalidade.',
          url: '/servicos/aluguel-de-cameras-de-seguranca/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação das câmeras e configuração completa do acesso no aplicativo feitas por técnicos da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Envie fotos ou descreva o imóvel pelo WhatsApp e receba a orientação inicial sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Prefere não investir na compra?',
        linkText: 'Veja o aluguel de câmeras de segurança',
        url: '/servicos/aluguel-de-cameras-de-seguranca/',
      }}
      relatedLinks={[
        {
          label: 'Câmeras de segurança: instalação e manutenção',
          url: '/servicos/cameras-de-seguranca/',
        },
        {
          label: 'Câmera com fio ou Wi-Fi: qual escolher?',
          url: '/blog/camera-com-fio-ou-wifi-qual-escolher/',
        },
        {
          label: 'Quantas câmeras de segurança preciso para minha casa?',
          url: '/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa/',
        },
        {
          label: 'Câmera fora do ar: causas e soluções',
          url: '/blog/camera-fora-do-ar-causas-solucoes/',
        },
      ]}
      faq={[
        {
          question: 'Preciso de internet para ver as câmeras no celular?',
          answer: 'Sim, o acesso remoto depende de conexão com a internet no local e no celular. A gravação pode continuar sem internet se houver gravador (DVR/NVR) ou cartão de memória.',
        },
        {
          question: 'Câmera Wi-Fi ou câmera com cabo: qual escolher?',
          answer: 'A câmera Wi-Fi tem instalação mais simples, mas depende da qualidade do sinal. A câmera cabeada tem sinal mais estável e é indicada para áreas externas e muitas câmeras. Avaliamos o local e indicamos.',
        },
        {
          question: 'Posso ver várias câmeras no mesmo aplicativo?',
          answer: 'Sim, nos sistemas que instalamos você acompanha várias câmeras no mesmo aplicativo.',
        },
        {
          question: 'Vocês fazem o monitoramento das câmeras?',
          answer: 'Não. Instalamos e fazemos a manutenção do sistema, e o acompanhamento das imagens é feito por você pelo celular.',
        },
        {
          question: 'Quantas câmeras eu preciso?',
          answer: 'Depende do tamanho do imóvel e dos pontos que você quer proteger. Envie fotos do local pelo WhatsApp para um diagnóstico gratuito.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
      ]}
      ctaFinal={{
        title: 'Quer acompanhar suas câmeras pelo celular?',
        text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="cameras-de-seguranca/monitoramento"
      canonicalPath="/servicos/cameras-de-seguranca/monitoramento/"
    />
  );
};
