import React from 'react';
import { ServicePageTemplate } from '../components/ServicePageTemplate';

export const MarcaIntelbrasPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Produtos Intelbras em Curitiba: Instalação e Manutenção"
      metaDescription="Instalação e manutenção de produtos Intelbras em Curitiba: câmeras, alarmes, cerca elétrica, interfones e fechaduras. Diagnóstico gratuito pelo WhatsApp."
      h1="Instalação e manutenção de produtos Intelbras em Curitiba"
      introText="A Intelsecsul faz a instalação e a manutenção de produtos Intelbras em residências, condomínios, comércios e empresas de Curitiba e Região Metropolitana: câmeras e gravadores, alarmes, centrais de cerca elétrica, interfones e videoporteiros, fechaduras digitais e controle de acesso. Somos uma empresa independente de instalação e manutenção; não somos revendedora nem assistência técnica autorizada da marca."
      whenToHireTitle="Quando contar com a Intelsecsul"
      whenToHireText="Chame a Intelsecsul para instalar e configurar um sistema com produtos Intelbras, para fazer a manutenção de um sistema já instalado ou para corrigir defeitos como câmera sem imagem, alarme que não arma, interfone que não toca ou fechadura que não responde. Informe o modelo pelo WhatsApp para avaliarmos o seu caso."
      bairrosCuritiba={true}
      sintomasFrequentesTitle="Também atendemos outras marcas"
      sintomasFrequentes={[
        {
          titulo: 'Hikvision',
          descricao: 'Instalação e manutenção de câmeras e gravadores da marca.',
        },
        {
          titulo: 'Positivo',
          descricao: 'Instalação e manutenção de produtos da marca.',
        },
        {
          titulo: 'PPA',
          descricao: 'Instalação e manutenção de motores e centrais de portão da marca.',
        },
        {
          titulo: 'Garen',
          descricao: 'Instalação e manutenção de motores e centrais de portão da marca.',
        },
      ]}
      tiposAplicacaoTitle="Produtos Intelbras que instalamos e mantemos"
      tiposAplicacao={[
        {
          title: 'Câmeras e gravadores (DVR e NVR)',
          description: 'Instalação, configuração do acesso remoto e manutenção de câmeras e gravadores de CFTV.',
        },
        {
          title: 'Alarmes',
          description: 'Instalação e manutenção de centrais, sensores e sirenes.',
        },
        {
          title: 'Cerca elétrica',
          description: 'Instalação e manutenção de centrais e acessórios de cerca elétrica.',
        },
        {
          title: 'Interfones e videoporteiros',
          description: 'Instalação e manutenção de interfones e videoporteiros residenciais e prediais.',
        },
        {
          title: 'Fechaduras digitais e controle de acesso',
          description: 'Instalação e manutenção de fechaduras digitais e de sistemas de acesso.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Câmeras de segurança',
          description: 'Instalação e manutenção de câmeras IP, Wi-Fi, DVR e NVR com acesso pelo celular.',
          url: '/servicos/cameras-de-seguranca/',
        },
        {
          title: 'Instalação de alarmes',
          description: 'Centrais, sensores de presença e abertura, sirene e aviso no celular.',
          url: '/servicos/instalacao-de-alarmes/',
        },
        {
          title: 'Interfonia',
          description: 'Interfones residenciais, prediais e videoporteiros integrados à entrada.',
          url: '/servicos/interfonia/',
        },
        {
          title: 'Fechaduras eletrônicas',
          description: 'Fechaduras digitais por biometria, senha, cartão e travas eletroímã.',
          url: '/servicos/fechaduras-eletronicas/',
        },
        {
          title: 'Cerca elétrica',
          description: 'Instalação conforme normas técnicas, centrais, bateria reserva e manutenção.',
          url: '/servicos/cerca-eletrica/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipe técnica própria',
          description: 'Instalação, configuração e manutenção de produtos da marca realizadas por técnicos da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Diagnóstico gratuito pelo WhatsApp',
          description: 'Informe o modelo do equipamento ou descreva o defeito pelo WhatsApp e receba a orientação inicial sem custo.',
        },
        {
          title: 'Atendimento em toda a Região Metropolitana',
          description: 'Cobertura em Curitiba e nas 11 cidades da Região Metropolitana para residências, condomínios e empresas.',
        },
      ]}
      crossLink={{
        text: 'Já tem um sistema instalado?',
        linkText: 'Veja a manutenção de sistemas de segurança',
        url: '/servicos/manutencao/',
      }}
      relatedLinks={[
        {
          label: 'Serviços de segurança eletrônica',
          url: '/servicos/',
        },
        {
          label: 'Câmera com fio ou Wi-Fi: qual escolher?',
          url: '/blog/camera-com-fio-ou-wifi-qual-escolher/',
        },
        {
          label: 'Como escolher o sistema de segurança ideal',
          url: '/blog/como-escolher-sistema-de-seguranca/',
        },
        {
          label: 'Contrato de manutenção ou chamar quando quebra?',
          url: '/blog/contrato-manutencao-ou-chamar-quando-quebra/',
        },
      ]}
      faq={[
        {
          question: 'A Intelsecsul é revendedora ou assistência autorizada Intelbras?',
          answer: 'Não. Somos uma empresa independente de instalação e manutenção. Fazemos a instalação, a configuração e a manutenção de produtos da marca.',
        },
        {
          question: 'Quais produtos Intelbras vocês instalam?',
          answer: 'Câmeras e gravadores, alarmes, centrais de cerca elétrica, interfones e videoporteiros, fechaduras digitais e controle de acesso.',
        },
        {
          question: 'Vocês fazem manutenção em produtos Intelbras já instalados?',
          answer: 'Sim, mesmo em sistemas instalados por outra empresa. Informe o modelo e o defeito pelo WhatsApp para um diagnóstico gratuito.',
        },
        {
          question: 'Vocês atendem outras marcas além da Intelbras?',
          answer: 'Sim. Também fazemos a instalação e a manutenção de produtos de marcas como Hikvision, Positivo, PPA e Garen.',
        },
        {
          question: 'Vocês atendem toda a Região Metropolitana?',
          answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
        },
      ]}
      ctaFinal={{
        title: 'Precisa instalar ou consertar um produto Intelbras?',
        text: 'Informe o modelo e o problema pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      serviceSlug="cameras-de-seguranca"
      canonicalPath="/marcas/intelbras/"
    />
  );
};
