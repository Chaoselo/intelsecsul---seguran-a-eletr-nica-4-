import React from 'react';
import { ServicePageTemplate } from '../../components/ServicePageTemplate';

export const InterfoniaPage: React.FC = () => {
  return (
    <ServicePageTemplate
      title="Interfone e Videoporteiro em Curitiba: Instalação e Conserto"
      metaDescription="Instalação, manutenção e conserto de interfone e videoporteiro para casas, condomínios e empresas em Curitiba e região. Diagnóstico gratuito pelo WhatsApp."
      h1="Interfone e videoporteiro em Curitiba e Região Metropolitana"
      introText="Instalamos e fazemos a manutenção de interfonia (interfone, videoporteiro e porteiro eletrônico) para residências, condomínios e empresas, integrada à portaria e, quando necessário, ao controle de acesso e às câmeras já existentes no imóvel."
      whenToHireTitle="Quando instalar interfone ou vídeo-porteiro"
      whenToHireText="A interfonia é indicada sempre que é importante identificar visitantes antes de liberar a entrada, seja em uma residência, em um condomínio com portaria ou em uma empresa com recepção. O vídeo-porteiro acrescenta a possibilidade de ver quem está chamando antes de atender, o que aumenta a segurança em relação ao interfone tradicional apenas de voz. Também é uma solução comum em condomínios que buscam integrar a comunicação da portaria às câmeras e ao controle de acesso, mantendo a identificação de quem entra no local."
      sintomasFrequentes={[
        {
          titulo: "Interfone com chiado forte, zumbido ou áudio muito baixo",
          descricao: "Troca de fiação com interferência, substituição da cápsula receptora/transmissora do fone ou ajuste de ganho do amplificador.",
        },
        {
          titulo: "Botão do painel de rua não toca no apartamento",
          descricao: "Substituição da chave táctil do painel externo, limpeza de contatos oxidados e teste de continuidade do cabo.",
        },
        {
          titulo: "Vídeo-porteiro sem imagem no monitor interno ou tela azul",
          descricao: "Troca da fonte de alimentação de 12V, reparo da câmera do painel externo ou substituição do cabo de vídeo de 4 vias.",
        },
        {
          titulo: "Interfone não aciona a fechadura elétrica do portão social",
          descricao: "Regulagem de voltagem da saída de fechadura (pulsante 12V), troca do botão de acionamento do fone ou conserto da fiação da trava.",
        },
        {
          titulo: "Central de interfonia do condomínio travada (apartamentos não se falam)",
          descricao: "Reset da central Maxcom/Intelbras, reprogramação das placas de ramais e teste de fusíveis da central.",
        },
        {
          titulo: "Painel externo com teclas coladas, quebradas ou vandalizadas",
          descricao: "Troca do painel frontal por modelo anti-vandalismo em alumínio fundido com botões em inox.",
        },
        {
          titulo: "Áudio com microfonia (apito estridente) ao atender o fone",
          descricao: "Regulagem dos trimpots de volume de conversação (microfone/alto-falante) no painel de rua.",
        },
        {
          titulo: "Porteiro eletrônico residencial chamando sem parar sozinho",
          descricao: "Isolamento da fiação exposta a infiltração de água e troca do botão de chamada com curto interno.",
        },
        {
          titulo: "Linha cruzada (ao falar no interfone escuta a conversa do vizinho)",
          descricao: "Separação de pares de fios em curto na tubulação do condomínio e revisão das placas de distribuição.",
        },
        {
          titulo: "Vídeo-porteiro Wi-Fi não envia notificação no celular quando tocam a campainha",
          descricao: "Reconfiguração da rede Wi-Fi de 2.4GHz no app, atualização de firmware e ajuste de permissões no celular.",
        },
        {
          titulo: "Monofone do apartamento caindo do gancho ou com fio espiral partido",
          descricao: "Substituição do cabo espiralado RJ9 ou troca completa do monofone de parede.",
        },
      ]}
      tiposAplicacaoTitle="Tipos e aplicações"
      tiposAplicacao={[
        {
          title: 'Interfone tradicional',
          description: 'Comunicação por voz entre a portaria e as unidades, solução mais simples e econômica.',
        },
        {
          title: 'Vídeo-porteiro',
          description: 'Permite ver e ouvir o visitante antes de liberar o acesso.',
        },
        {
          title: 'Interfone para condomínios',
          description: 'Integrado à central da portaria, com comunicação entre unidades e portaria.',
        },
        {
          title: 'Portaria integrada',
          description: 'Integração de videoporteiro, câmeras e controle de acesso à portaria do condomínio.',
        },
        {
          title: 'Porteiro eletrônico',
          description: 'Atendimento por áudio na entrada, com abertura do portão à distância. Veja a página de videoporteiro e porteiro eletrônico.',
        },
        {
          title: 'Interfone com câmera',
          description: 'Interfone com imagem para identificar o visitante antes de atender.',
        },
        {
          title: 'Interfone sem fio',
          description: 'Alternativa para casas em que passar cabos é difícil, conforme o alcance e a interferência do local.',
        },
      ]}
      segmentLinks={[
        {
          title: 'Videoporteiro e porteiro eletrônico',
          description: 'Veja e fale com quem chama antes de abrir, com acionamento de portão ou fechadura.',
          url: '/servicos/interfonia/videoporteiro/',
        },
        {
          title: 'Manutenção e conserto de interfone',
          description: 'Conserto de interfone sem áudio, que não toca ou não abre o portão.',
          url: '/servicos/interfonia/manutencao/',
        },
        {
          title: 'Interfonia para Condomínios',
          description: 'Comunicação integrada à portaria, vídeo-porteiro, câmeras e controle de acesso.',
          url: '/servicos/interfonia/condominio/',
        },
      ]}
      diferenciais={[
        {
          title: 'Integração com controle de acesso',
          description: 'Libera portas e portões diretamente pelo sistema de interfonia.',
        },
        {
          title: 'Instalação em condomínios',
          description: 'Experiência em projetos que atendem várias unidades ao mesmo tempo.',
        },
        {
          title: 'Suporte pós-instalação',
          description: 'Manutenção disponível para ajustes e reparos futuros.',
        },
      ]}
      faq={[
        {
          question: 'Qual a diferença entre interfone e vídeo-porteiro?',
          answer: 'O interfone permite apenas comunicação por voz; o vídeo-porteiro acrescenta imagem, permitindo ver quem está chamando antes de atender.',
        },
        {
          question: 'É possível instalar interfonia em um condomínio já construído?',
          answer: 'Sim, adaptamos a instalação à estrutura já existente do condomínio.',
        },
        {
          question: 'O vídeo-porteiro funciona pelo celular?',
          answer: 'Em alguns modelos, sim — é possível atender chamadas e liberar o acesso remotamente pelo aplicativo.',
        },
        {
          question: 'Vocês integram a interfonia com o controle de acesso?',
          answer: 'Sim, é possível integrar a interfonia ao controle de acesso para liberar portas e portões pelo mesmo sistema.',
        },
        {
          question: 'Vocês fazem manutenção de interfones e videoporteiros?',
          answer: 'Sim. Fazemos manutenção e conserto de interfones e videoporteiros de todas as marcas e modelos em Curitiba e Região Metropolitana. Comece pelo diagnóstico gratuito pelo WhatsApp; se for necessário ir até o local, consulte a taxa de visita. Também oferecemos contrato de manutenção, com visitas preventivas trimestrais ou conforme a necessidade do cliente.',
        },
        {
          question: 'O que é interfonia?',
          answer: 'Interfonia é o sistema de comunicação por voz, e às vezes por imagem, entre a entrada, a portaria e as unidades. Inclui interfones, videoporteiros e centrais.',
        },
        {
          question: 'Qual a diferença entre porteiro eletrônico e videoporteiro?',
          answer: 'O porteiro eletrônico atende por áudio; o videoporteiro acrescenta câmera e tela para ver quem está chamando.',
        },
        {
          question: 'Interfone sem fio funciona bem?',
          answer: 'Funciona bem quando há bom alcance e pouca interferência. Em distâncias maiores ou paredes espessas, a instalação com fio é mais estável. Avaliamos o local.',
        },
      ]}
      ctaFinal={{
        title: 'Solicite um orçamento para interfonia',
        text: 'Avaliamos o imóvel ou condomínio e indicamos a melhor solução de interfone ou vídeo-porteiro.',
        buttonText: 'Falar no WhatsApp agora',
      }}
      relatedLinks={[
        {
          label: 'Produtos Intelbras: instalação e manutenção',
          url: '/marcas/intelbras/',
        },
        {
          label: 'Interfone não toca no apartamento: causas e sequência de testes',
          url: '/blog/interfone-nao-toca-no-apartamento-causas-testes/',
        },
        {
          label: 'Interfone funciona para falar, mas não abre o portão: causas e diagnóstico',
          url: '/blog/interfone-funciona-para-falar-mas-nao-abre-o-portao/',
        },
      ]}
      serviceSlug="interfonia"
    />
  );
};
