import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const CamerasSegurancaPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Câmeras de Segurança: Instalação e Manutenção em Curitiba"
      metaDescription="Instalação e manutenção de câmeras de segurança e CFTV em Curitiba e região: IP, Wi-Fi, dome e bullet, acesso pelo celular. Diagnóstico gratuito pelo WhatsApp."
      h1="Câmeras de segurança em Curitiba e Região Metropolitana"
      introText="Instalação e manutenção de câmeras de segurança e CFTV para residências, comércios e condomínios em Curitiba e região. Trabalhamos com câmeras IP, Wi-Fi, dome e bullet, além de instalação e manutenção de produtos Intelbras, Hikvision e outras marcas, com gravação local ou em nuvem e acesso pelo aplicativo do celular. Somos uma empresa de câmeras de segurança em Curitiba, com instalação, manutenção e aluguel."
      whenToHireTitle="Quando instalar câmeras de segurança"
      whenToHireText="Câmeras de segurança fazem sentido em praticamente qualquer imóvel, mas alguns sinais indicam que a instalação não deve esperar: se a região já registrou furtos ou tentativas de invasão, se você precisa controlar entrada e saída de veículos ou visitantes, se o negócio lida com estoque, dinheiro ou equipamentos de valor, ou se o condomínio quer reduzir conflitos e ocorrências nas áreas comuns. Também é comum famílias instalarem câmeras para acompanhar a casa durante viagens ou monitorar crianças e idosos à distância. Em todos esses casos, o primeiro passo é uma visita técnica: avaliamos os pontos cegos do imóvel, o tipo de iluminação disponível e a necessidade real de cobertura antes de sugerir qualquer equipamento."
      bairrosCuritiba={true}
      sintomasFrequentes={[
        {
          titulo: "Câmera com tela preta ou aviso de 'Sem Sinal' (No Signal)",
          descricao: "Troca de fonte queimada, conectores BNC/Balun com mau contato ou reparo no cabo de vídeo.",
        },
        {
          titulo: "Imagem da câmera chiando, trêmula ou com listras horizontais",
          descricao: "Eliminação de ruídos na rede, troca de conectores oxidados e instalação de cabos blindados.",
        },
        {
          titulo: "Visão noturna (infravermelho/IR) apagada ou escura à noite",
          descricao: "Substituição de LEDs IR queimados, ajuste de iluminação auxiliar ou troca do sensor dia/noite.",
        },
        {
          titulo: "DVR/NVR apitando sem parar",
          descricao: "Solução de erro no HD de gravação, troca de disco rígido corrompido ou correção de sobreaquecimento.",
        },
        {
          titulo: "Sistema não grava ou perdeu gravações antigas",
          descricao: "Recuperação do sistema de armazenamento, formatação técnica e configuração de sobregravação.",
        },
        {
          titulo: "Lente da câmera embaçada, desfocada ou com vapor por dentro",
          descricao: "Limpeza interna, vedação contra chuva e ajuste do foco manual ou varifocal.",
        },
        {
          titulo: "Aplicativo no celular desconectado ou câmera 'Offline'",
          descricao: "Reconfiguração de IP fixo, DDNS, P2P no roteador e sincronização do app do smartphone.",
        },
        {
          titulo: "Câmera pisca, congela a imagem ou cai aleatoriamente",
          descricao: "Redimensionamento da fonte de alimentação centralizada e correção de queda de voltagem.",
        },
        {
          titulo: "Fonte colmeia/plugue queimada ou esquentando demais",
          descricao: "Substituição por fontes chaveadas com proteção contra surto elétrico e filtro contra ruído.",
        },
        {
          titulo: "Imagem com cores distorcidas (roxa, esverdeada ou preto e branco de dia)",
          descricao: "Desbloqueio e reparo do filtro mecânico IR-Cut travado no bloco óptico da câmera.",
        },
        {
          titulo: "Conector BNC ou Balun oxidado e com zinabre",
          descricao: "Troca completa dos conectores de sinal com decapagem e solda técnica para evitar perdas.",
        },
        {
          titulo: "Câmera desalinhada ou fora do ângulo correto após vento/chuva",
          descricao: "Reaperto de suportes, realinhamento de campo de visão e blindagem do ponto de fixação.",
        },
        {
          titulo: "Cabo coaxial/rede partido ou ressecado pelo sol",
          descricao: "Substituição por cabos com proteção UV para áreas externas e passagem por conduítes apropriados.",
        },
        {
          titulo: "Câmera PTZ / Speed Dome não gira ou não aceita comandos",
          descricao: "Manutenção no motor de passo, placa de comunicação RS485 e reconfiguração de protocolos.",
        },
      ]}
      tiposAplicacaoTitle="Tipos de câmera e aplicação"
      tiposAplicacao={[
        {
          title: 'Câmera Bullet (externa)',
          description: 'Formato alongado, ideal para áreas externas, muros e entradas, com alcance de visão maior.',
        },
        {
          title: 'Câmera Wi-Fi',
          description: 'Instalação simples e flexível, indicada quando o sinal de Wi-Fi é bom no ponto da câmera.',
        },
        {
          title: 'Câmera IP com cabo',
          description: 'Sinal mais estável, indicada para áreas externas e sistemas com muitas câmeras.',
        },
        {
          title: 'Câmeras com acesso pelo celular',
          description: 'Imagens ao vivo e gravadas no aplicativo, de qualquer lugar com internet. Veja a página de câmeras com acesso pelo celular.',
        },
        {
          title: 'Câmera com visão noturna',
          description: 'Capta imagens mesmo em ambientes escuros, essencial para gravação contínua e acesso às imagens pelo celular.',
        },
        {
          title: 'Câmera com detecção de movimento por IA',
          description: 'Envia alertas automáticos ao identificar movimento ou pessoas na área monitorada.',
        },
        {
          title: 'Câmeras Intelbras, Hikvision e outras marcas',
          description: 'Instalação e manutenção de produtos de diversas marcas.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Câmeras com acesso pelo celular',
          description: 'Câmeras Wi-Fi ou cabeadas para acompanhar ao vivo e nas gravações pelo aplicativo.',
          url: '/servicos/cameras-de-seguranca/monitoramento/',
        },
        {
          title: 'Câmeras Residencial',
          description: 'Proteção para casas e apartamentos com foco em pontos de entrada, garagem e quintal.',
          url: '/servicos/cameras-de-seguranca/residencial/',
        },
        {
          title: 'Câmeras Comercial',
          description: 'Cobertura de caixa, estoque e fluxo de clientes para lojas e escritórios.',
          url: '/servicos/cameras-de-seguranca/comercial/',
        },
        {
          title: 'Câmeras para Condomínios',
          description: 'Sistemas de CFTV para portaria, garagens e perímetro de condomínios.',
          url: '/servicos/cameras-de-seguranca/condominio/',
        },
        {
          title: 'Manutenção de Câmeras',
          description: 'Conserto de câmera sem imagem, que não grava ou offline no celular.',
          url: '/servicos/cameras-de-seguranca/manutencao/',
        },
        {
          title: 'Aluguel de Câmeras',
          description: 'Câmeras IP em comodato com instalação e manutenção preventiva e corretiva inclusas.',
          url: '/servicos/aluguel-de-cameras-de-seguranca/',
        },
      ]}
      diferenciais={[
        {
          title: 'Equipamentos homologados',
          description: 'Trabalhamos com marcas confiáveis e equipamentos adequados para uso contínuo.',
        },
        {
          title: 'Equipe técnica própria',
          description: 'Instalação feita por profissionais da própria Intelsecsul, sem terceirização.',
        },
        {
          title: 'Suporte pós-instalação',
          description: 'Acompanhamento e manutenção disponíveis após a entrega do sistema.',
        },
      ]}
      faq={[
        {
          question: 'Quanto custa instalar câmeras de segurança em Curitiba?',
          answer: 'O valor varia de acordo com a quantidade de câmeras, a resolução escolhida e a complexidade da instalação. Fazemos o diagnóstico gratuito pelo WhatsApp e, a partir dele, você solicita o orçamento, apresentado caso a caso.',
        },
        {
          question: 'É possível ver as câmeras pelo celular de qualquer lugar?',
          answer: 'Sim, em sistemas com acesso remoto você acompanha as câmeras pelo aplicativo, de qualquer lugar com internet.',
        },
        {
          question: 'Câmera Wi-Fi ou câmera com cabo: qual escolher?',
          answer: 'A câmera Wi-Fi tem instalação mais simples e flexível, mas depende da qualidade do sinal. A câmera cabeada (IP com PoE ou analógica HD) tem sinal mais estável e é indicada para áreas externas e para muitas câmeras. Avaliamos o local e indicamos a melhor opção.',
        },
        {
          question: 'Vocês instalam câmeras Intelbras, Hikvision e de outras marcas?',
          answer: 'Fazemos a instalação e a manutenção de câmeras de diversas marcas, como Intelbras e Hikvision. Informe a marca ou peça uma indicação pelo WhatsApp.',
        },
        {
          question: 'A câmera continua gravando se a internet cair?',
          answer: 'Sim, se houver gravador (DVR/NVR) ou cartão de memória, a gravação continua. O acesso pelo celular é que depende de conexão com a internet.',
        },
        {
          question: 'As câmeras funcionam bem à noite?',
          answer: 'Sim, modelos com visão noturna infravermelha mantêm a qualidade de imagem mesmo sem iluminação no ambiente.',
        },
        {
          question: 'Qual a diferença entre câmera IP e câmera analógica HD?',
          answer: 'A câmera IP envia imagem digital pela rede e costuma ter mais resolução e recursos; a analógica HD usa cabo coaxial e permite reaproveitar a fiação de sistemas antigos. Indicamos a melhor opção para o seu caso.',
        },
      ]}
      ctaFinal={{
        title: 'Solicite um orçamento para câmeras de segurança',
        text: 'Nossa equipe avalia o imóvel e apresenta o melhor projeto de câmeras para o seu caso.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      relatedLinks={[
        {
          label: 'Manutenção e conserto de câmeras e CFTV',
          url: '/servicos/cameras-de-seguranca/manutencao/',
        },
        {
          label: 'Produtos Intelbras: instalação e manutenção',
          url: '/marcas/intelbras/',
        },
      ]}
      serviceSlug="cameras-de-seguranca"
    />
  );
};
