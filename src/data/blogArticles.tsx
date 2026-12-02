import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export interface BlogArticleSection {
  h2: string;
  content: React.ReactNode;
}

export interface BlogArticleMeta {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  category: string;
  readTime: string;
  publishedDate: string;
  updatedDate?: string;
  summary: string;
  intro: string;
  sections: BlogArticleSection[];
  ctaFinal: {
    title: string;
    text: string;
    buttonText?: string;
  };
  keywords?: string[];
  ogImage?: string;
  whatsappMessage?: string;
  internalLink?: {
    text: string;
    url: string;
    linkText: string;
  };
  relatedQuestions?: Array<{
    question: string;
    answer: string;
  }>;
}

export type BlogArticle = BlogArticleMeta;

export const BLOG_ARTICLES: BlogArticleMeta[] = [
  {
    id: 'como-escolher-sistema-de-seguranca',
    slug: 'como-escolher-sistema-de-seguranca',
    title: 'Como Escolher o Sistema de Segurança Ideal para o Imóvel',
    metaTitle: 'Como Escolher o Sistema de Segurança Ideal para o Imóvel',
    metaDescription: 'Guia para escolher entre câmeras, alarme, cerca elétrica e controle de acesso, considerando o perfil do seu imóvel e o orçamento disponível.',
    h1: 'Como escolher o sistema de segurança ideal para sua casa ou empresa',
    category: 'Guia Prático',
    readTime: '4 min de leitura',
    publishedDate: '2026-08-28',
    updatedDate: '2026-11-13',
    summary: 'Com tantas opções disponíveis — câmeras, sistema de alarme com aviso no celular, cerca elétrica, controle de acesso — é comum sentir dificuldade para saber por onde começar. Este guia ajuda a organizar a decisão em passos simples.',
    intro: 'Com tantas opções disponíveis — câmeras, sistema de alarme com aviso no celular, cerca elétrica, controle de acesso — é comum sentir dificuldade para saber por onde começar. Este guia ajuda a organizar a decisão em passos simples.',
    sections: [
      {
        h2: 'Identifique o principal risco do seu imóvel',
        content:
          'Antes de escolher um equipamento, vale entender o que você mais quer evitar: um furto durante a noite, a entrada de visitantes não identificados, ou simplesmente a tranquilidade de acompanhar o imóvel à distância. Cada objetivo aponta para uma combinação diferente de sistemas.',
      },
      {
        h2: 'Avalie o tamanho e os pontos de acesso do imóvel',
        content:
          'Residências pequenas costumam precisar de poucos pontos de câmera bem posicionados, enquanto imóveis maiores, condomínios e empresas exigem um projeto mais completo, com cobertura de várias entradas e áreas comuns. Uma visita técnica ajuda a mapear esses pontos com precisão.',
      },
      {
        h2: 'Decida entre comprar ou alugar os equipamentos',
        content: (
          <div className="space-y-4">
            <p>
              Comprar significa um investimento maior no início, mas sem mensalidade pelo equipamento. Já o aluguel permite começar sem custo inicial, com manutenção inclusa.
            </p>
            <div className="p-4 rounded-xl bg-[#141A29] border border-[#0091FF]/30 inline-block">
              <Link
                to="/comparativos/compra-x-aluguel-de-cameras/"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#00C5FF] hover:text-white transition-colors"
              >
                <span>Veja o comparativo completo entre compra e aluguel de câmeras</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ),
      },
      {
        h2: 'Escolha uma empresa com equipe própria e suporte contínuo',
        content:
          'Depois da instalação, é importante saber que existe suporte disponível caso algo precise de ajuste ou manutenção. Empresas com equipe técnica própria, em vez de terceirizada, costumam responder com mais agilidade.',
      },
    ],
    ctaFinal: {
      title: 'Ainda com dúvidas sobre qual sistema escolher?',
      text: 'Fale com a Intelsecsul pelo WhatsApp e comece pelo diagnóstico gratuito.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'seguranca-eletronica-para-condominios',
    slug: 'seguranca-eletronica-para-condominios',
    title: 'Segurança Eletrônica para Condomínios: O Que Considerar',
    metaTitle: 'Segurança Eletrônica para Condomínios: O Que Considerar',
    metaDescription: 'O que considerar antes de instalar câmeras, controle de acesso e portaria remota em condomínios residenciais e comerciais.',
    h1: 'Segurança eletrônica para condomínios: o que considerar antes de instalar',
    category: 'Condomínios',
    readTime: '5 min de leitura',
    publishedDate: '2026-08-28',
    updatedDate: '2026-11-10',
    summary: 'Condomínios têm necessidades diferentes de uma residência isolada — várias unidades, áreas comuns, portaria e um fluxo maior de pessoas e veículos circulando todos os dias.',
    intro: 'Condomínios têm necessidades diferentes de uma residência isolada — várias unidades, áreas comuns, portaria e um fluxo maior de pessoas e veículos circulando todos os dias.',
    sections: [
      {
        h2: 'Cobertura das áreas comuns e garagens',
        content:
          'O projeto de câmeras em um condomínio precisa cobrir portaria, garagens, áreas de lazer e o perímetro externo, sempre respeitando a privacidade das áreas privativas dos moradores.',
      },
      {
        h2: 'Integração entre câmeras e controle de acesso',
        content:
          'Combinar câmeras com controle de acesso por biometria, cartão ou reconhecimento facial reduz a dependência de porteiro presencial e facilita o registro de quem entra e sai do condomínio.',
      },
      {
        h2: 'Portaria remota como tendência',
        content:
          'Muitos condomínios estão migrando total ou parcialmente para portaria remota, monitorada à distância, como forma de reduzir custos com funcionários sem abrir mão do controle de acesso.',
      },
      {
        h2: 'Aprovação em assembleia e planejamento do orçamento',
        content:
          'Por envolver decisão coletiva, projetos de segurança em condomínios costumam passar por aprovação em assembleia. Ter um orçamento detalhado facilita a apresentação da proposta aos moradores.',
      },
    ],
    ctaFinal: {
      title: 'Precisa de um projeto de segurança para o seu condomínio?',
      text: 'Comece pelo diagnóstico gratuito pelo WhatsApp e solicite um projeto personalizado para o seu condomínio.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'seguranca-para-empresas-e-industrias',
    slug: 'seguranca-para-empresas-e-industrias',
    title: 'Segurança para Empresas e Indústrias: CFTV e Acesso',
    metaTitle: 'Segurança para Empresas e Indústrias: CFTV e Acesso',
    metaDescription: 'Cuidados na hora de projetar CFTV e controle de acesso para empresas, galpões e indústrias em Curitiba e região, do projeto à manutenção.',
    h1: 'Segurança para empresas e indústrias: cuidados no projeto de CFTV e controle de acesso',
    category: 'Empresas & Indústrias',
    readTime: '4 min de leitura',
    publishedDate: '2026-08-28',
    updatedDate: '2026-11-10',
    summary: 'Empresas e indústrias lidam com perímetros maiores, fluxo de funcionários e visitantes, e muitas vezes ativos de alto valor, o que exige um projeto de segurança mais robusto do que o residencial.',
    intro: 'Empresas e indústrias lidam com perímetros maiores, fluxo de funcionários e visitantes, e muitas vezes ativos de alto valor, o que exige um projeto de segurança mais robusto do que o residencial.',
    sections: [
      {
        h2: 'Mapeie as áreas mais críticas primeiro',
        content:
          'Antes de definir os equipamentos, identifique os pontos mais sensíveis: almoxarifado, sala de servidores, entrada de caminhões, áreas de carga e descarga. Esses pontos costumam merecer atenção prioritária no projeto.',
      },
      {
        h2: 'Controle de acesso por níveis de permissão',
        content:
          'Nem todo funcionário precisa ter acesso a todas as áreas. Um sistema de controle de acesso bem planejado define permissões diferentes por setor, turno ou cargo.',
      },
      {
        h2: 'CFTV interno e externo trabalhando juntos',
        content:
          'Câmeras externas monitoram o perímetro e a movimentação de veículos, enquanto câmeras internas acompanham áreas de estoque, produção e circulação de pessoas.',
      },
      {
        h2: 'Equipe técnica local faz diferença na manutenção',
        content:
          'Empresas que não podem parar a operação por muito tempo se beneficiam de ter um fornecedor com equipe técnica local, capaz de atender rapidamente em caso de falha em algum equipamento.',
      },
    ],
    ctaFinal: {
      title: 'Precisa de um projeto de segurança para sua empresa ou indústria?',
      text: 'Avaliamos o local e apresentamos uma proposta sob medida.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'checklist-seguranca-antes-de-viajar',
    slug: 'checklist-seguranca-antes-de-viajar',
    title: 'Checklist de Segurança Antes de Viajar: Casa Protegida',
    metaTitle: 'Checklist de Segurança Antes de Viajar: Casa Protegida',
    metaDescription: 'Cuidados simples para deixar a casa mais protegida antes de viajar, com ou sem sistema de segurança instalado.',
    h1: 'Checklist de segurança para deixar a casa protegida antes de viajar',
    category: 'Dicas de Segurança',
    readTime: '3 min de leitura',
    publishedDate: '2026-08-28',
    updatedDate: '2026-11-10',
    summary: 'Períodos de viagem costumam ser momentos de maior vulnerabilidade para residências, já que o imóvel fica sem ninguém por dias ou semanas. Alguns cuidados simples ajudam a reduzir os riscos.',
    intro: 'Períodos de viagem costumam ser momentos de maior vulnerabilidade para residências, já que o imóvel fica sem ninguém por dias ou semanas. Alguns cuidados simples ajudam a reduzir os riscos.',
    sections: [
      {
        h2: 'Evite divulgar a viagem publicamente',
        content:
          'Postar em redes sociais que a casa ficará vazia, com datas específicas, facilita a ação de quem está de olho em imóveis desocupados. O ideal é compartilhar fotos da viagem só depois de voltar.',
      },
      {
        h2: 'Combine com vizinhos ou uma pessoa de confiança',
        content:
          'Pedir para alguém recolher a correspondência e dar uma passada de vez em quando ajuda a manter a aparência de que a casa está ocupada.',
      },
      {
        h2: 'Use temporizadores em luzes',
        content:
          'Timers que acendem e apagam luzes em horários programados ajudam a simular presença durante a noite.',
      },
      {
        h2: 'Teste o sistema de segurança antes de viajar',
        content:
          'Se você já tem câmeras e alarme instalados, vale testar o funcionamento do acesso remoto e confirmar que o monitoramento está ativo antes de sair de viagem.',
      },
    ],
    ctaFinal: {
      title: 'Vai viajar e quer reforçar a segurança da casa antes?',
      text: 'Fale com a Intelsecsul e avaliamos o que faz sentido para o seu caso.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'portao-eletronico-nao-abre-ou-nao-fecha',
    slug: 'portao-eletronico-nao-abre-ou-nao-fecha',
    title: 'Portão Eletrônico Não Abre ou Não Fecha: Principais Causas',
    metaTitle: 'Portão Eletrônico Não Abre ou Não Fecha: Principais Causas',
    metaDescription: 'Portão eletrônico não abre ou não fecha? Veja as causas mais comuns (fotocélula, fim de curso, placa e corrente) e quando chamar o técnico em Curitiba.',
    h1: 'Por que meu portão eletrônico não abre ou não fecha completamente?',
    category: 'Portão Eletrônico',
    readTime: '4 min de leitura',
    publishedDate: '2026-08-29',
    updatedDate: '2026-11-10',
    summary: 'Na maioria dos casos, um portão eletrônico que não abre ou não fecha totalmente tem um destes três problemas: a fotocélula (sensor de segurança) está desalinhada ou suja, o fim de curso perdeu a referência de onde o portão deve parar, ou há um obstáculo físico no trilho ou na cremalheira.',
    intro: 'Na maioria dos casos, um portão eletrônico (ou portão automático) que não abre ou não fecha totalmente tem um destes três problemas: a fotocélula (sensor de segurança) está desalinhada ou suja, o fim de curso perdeu a referência de onde o portão deve parar, ou há um obstáculo físico no trilho ou na cremalheira. Também é comum ser um problema na placa da central ou no próprio motor, especialmente em portões com mais de 5 anos de uso sem manutenção preventiva. Abaixo, detalhamos cada causa, do problema mais simples (e mais barato de resolver) ao mais sério.',
    sections: [
      {
        h2: '1. Fotocélula desalinhada, suja ou com objeto na frente',
        content:
          'A fotocélula é o sensor que impede o portão de fechar em cima de um carro, pessoa ou animal. Se ela estiver suja, desalinhada por uma pancada, ou com qualquer objeto (até uma folha de árvore) bloqueando o feixe, o motor entende isso como "obstáculo" e recusa a fechar — ou abre e fecha alguns centímetros e para. É a causa mais comum e também a mais rápida de checar: limpe as duas lentes (emissor e receptor) com um pano seco e confirme visualmente se elas estão apontadas exatamente uma para a outra.',
      },
      {
        h2: '2. Fim de curso ou memória de percurso perdida',
        content:
          'O motor "memoriza" os pontos exatos de abertura total e fechamento total. Uma queda de energia, uma reprogramação incompleta, ou o desgaste natural da placa podem apagar essa referência. O sintoma típico é o portão parar sempre no mesmo ponto, alguns centímetros antes de abrir ou fechar totalmente. A solução é reprogramar o curso do motor — um procedimento técnico rápido, mas que exige acesso à central e conhecimento do modelo específico do motor.',
      },
      {
        h2: '3. Obstáculo no trilho, na cremalheira ou na dobradiça',
        content:
          'Sujeira acumulada, uma pedra pequena, ou até o desalinhamento do próprio portão com o trilho (comum depois de anos de uso, ou após reformas na calçada/muro) fazem o motor "sentir" mais resistência do que o normal e interromper o movimento como medida de segurança. Vale uma inspeção visual completa do trilho e da cremalheira antes de qualquer intervenção elétrica.',
      },
      {
        h2: '4. Placa eletrônica com defeito',
        content:
          'Se o motor não reage a nenhum comando (nem controle, nem botoeira) e não há nenhum obstáculo visível, é provável que a placa tenha queimado — geralmente por uma descarga elétrica (raio) ou pela ausência de um bom aterramento. Nesse caso, o reparo exige um técnico, já que envolve testar e, se necessário, substituir componentes eletrônicos.',
      },
      {
        h2: '5. Corrente ou correia frouxa ou rompida (motores basculantes)',
        content:
          'Em motores basculantes, a corrente que puxa o portão pode esticar com o tempo, saltar do carretel, ou até romper. O sintoma costuma ser o motor "rodando no vazio" — você ouve o motor funcionando, mas o portão não se move.',
      },
      {
        h2: 'Quando chamar assistência técnica',
        content: (
          <div className="space-y-4">
            <p>
              Se você já limpou a fotocélula e confirmou que não há obstáculo visível e o problema persistir, é hora de chamar um técnico — mexer na placa ou na regulagem de fim de curso sem experiência pode piorar o problema ou até queimar o motor. A Intelsecsul atende esse tipo de chamado em Curitiba e Região Metropolitana, com diagnóstico técnico no local antes de qualquer orçamento.
            </p>
            <p>
              Se o problema continuar, veja nossa página de <Link to="/servicos/portao-automatico/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de portão automático</Link> e faça um diagnóstico gratuito pelo WhatsApp.
            </p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O motor do meu portão está fazendo barulho, isso está relacionado?',
        answer:
          'Sim — barulho excessivo geralmente acompanha os mesmos problemas de trilho/corrente descritos acima, e tende a piorar até a parada completa se não for resolvido.',
      },
      {
        question: 'Quanto custa consertar um portão eletrônico?',
        answer:
          'Depende da causa: uma simples reprogramação de fim de curso custa uma fração do preço de uma troca de placa. Fazemos diagnóstico antes de fechar orçamento.',
      },
    ],
    internalLink: {
      text: 'Precisa de assistência técnica ou automação de portão?',
      url: '/servicos/portao-automatico/',
      linkText: 'Ver Portão Automático',
    },
    whatsappMessage: 'Vim do blog e meu portão não está abrindo/fechando direito',
    ctaFinal: {
      title: 'Seu portão não está abrindo ou fechando direito?',
      text: 'A Intelsecsul atende chamados em Curitiba e Região Metropolitana com diagnóstico no local.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'cerca-eletrica-x-concertina-diferenca',
    slug: 'cerca-eletrica-x-concertina-diferenca',
    title: 'Cerca Elétrica x Concertina: Diferença e Qual Protege Mais',
    metaTitle: 'Cerca Elétrica x Concertina: Diferença e Qual Protege Mais',
    metaDescription: 'Cerca elétrica ou concertina? Veja a diferença, qual protege mais, o que diz a legislação e qual escolher para residência, comércio ou indústria.',
    h1: 'Cerca elétrica x concertina: qual a diferença?',
    category: 'Cerca Elétrica',
    readTime: '4 min de leitura',
    publishedDate: '2026-08-29',
    updatedDate: '2026-11-10',
    summary: 'A diferença central é o princípio de funcionamento: a cerca elétrica usa fios energizados por uma central que aplica pulsos de choque, enquanto a concertina é uma barreira física cortante em espiral. Nenhuma das duas é melhor de forma absoluta — a escolha certa depende do imóvel.',
    intro: `A diferença central é o princípio de funcionamento: a cerca elétrica usa fios energizados por uma central que aplica pulsos de choque (de alerta, não letais quando instalada corretamente), enquanto a concertina é uma barreira física cortante, feita de lâminas de aço em espiral, que impede a passagem por dano físico direto a quem tenta escalar. Uma depende de eletricidade para funcionar; a outra funciona mesmo sem energia. Nenhuma das duas é "melhor" de forma absoluta — a escolha certa depende do tipo de imóvel, da altura do muro disponível e do nível de dissuasão que você precisa.`,
    sections: [
      {
        h2: 'Como funciona cada uma',
        content: (
          <div className="space-y-4">
            <p>
              Cerca elétrica: fios paralelos instalados no topo do muro (ou em suportes próprios), ligados a uma central que envia pulsos elétricos de curtíssima duração. O objetivo é o choque de alerta, que assusta e afasta sem causar lesão grave — desde que a instalação siga a norma técnica (NBR 14522, entre outras). A central também pode disparar um alarme sonoro e, dependendo da integração, avisar o proprietário pelo celular.
            </p>
            <p>
              Concertina: lâminas de aço em formato de espiral (também chamada de "arame farpado circular" ou "razor wire"), instalada no topo de muros ou grades. Funciona por dissuasão e barreira física — quem tenta passar sofre cortes, então a proteção não depende de nenhum sistema elétrico funcionando.
            </p>
          </div>
        ),
      },
      {
        h2: 'Qual protege mais?',
        content: (
          <div className="space-y-4">
            <p>
              Em termos de dissuasão psicológica, a cerca elétrica costuma ser mais eficaz porque o risco de choque assusta antes mesmo da tentativa. Em termos de proteção física continuada (funciona mesmo sem energia, não depende de manutenção elétrica), a concertina tem uma vantagem prática — mas seu aspecto visual é mais agressivo, o que pode não ser desejável em residências (é mais comum em indústrias, presídios e áreas de alta segurança).
            </p>
            <p>
              Uma combinação das duas — concertina em pontos estratégicos de mais fácil escalada, e cerca elétrica no restante do perímetro — é uma opção usada em imóveis com necessidade de proteção elevada.
            </p>
          </div>
        ),
      },
      {
        h2: 'O que diz a legislação',
        content:
          'Em área residencial, a instalação de cerca elétrica é permitida, mas precisa seguir a norma técnica (altura mínima acima do muro, sinalização obrigatória de "risco de choque", aterramento correto). A concertina também é permitida, mas alguns municípios e regulamentos de condomínio podem restringir seu uso em fachadas residenciais por questão estética ou de imagem do bairro — vale confirmar isso antes de decidir.',
      },
      {
        h2: 'Qual escolher para o seu caso',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li>
              <strong className="text-white">Residência em bairro urbano:</strong> cerca elétrica costuma ser a escolha mais comum, por ser discreta e eficaz.
            </li>
            <li>
              <strong className="text-white">Indústria, galpão ou depósito:</strong> concertina é frequentemente usada isoladamente ou combinada com cerca elétrica, priorizando barreira física contínua.
            </li>
            <li>
              <strong className="text-white">Condomínio:</strong> depende do regulamento interno e da altura do muro perimetral — vale uma visita técnica para avaliar o melhor ponto de instalação.
            </li>
          </ul>
        ),
      },
      {
        h2: 'Como a Intelsecsul pode ajudar',
        content:
          'Fazemos instalação de cerca elétrica residencial, comercial e para condomínios em Curitiba e Região Metropolitana, seguindo as normas técnicas de segurança e sinalização. Se o seu caso pede uma combinação com concertina, avaliamos isso no diagnóstico pelo WhatsApp. Se for necessário ir até o local, consulte a taxa de visita.',
      },
    ],
    relatedQuestions: [
      {
        question: 'A cerca elétrica é perigosa para quem mora na casa?',
        answer:
          'Não, quando instalada conforme as normas — o choque é de alerta, não letal.',
      },
      {
        question: 'É obrigatório sinalizar a cerca elétrica?',
        answer:
          'Sim, a sinalização faz parte da instalação correta e é exigida por norma.',
      },
    ],
    internalLink: {
      text: 'Deseja proteger o perímetro da sua casa, condomínio ou empresa?',
      url: '/servicos/cerca-eletrica/',
      linkText: 'Ver Cerca Elétrica',
    },
    whatsappMessage: 'Solicitar orçamento de cerca elétrica',
    ctaFinal: {
      title: 'Proteja o perímetro do seu imóvel com segurança',
      text: 'Comece pelo diagnóstico gratuito pelo WhatsApp e solicite um orçamento de cerca elétrica.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'camera-com-fio-ou-wifi-qual-escolher',
    slug: 'camera-com-fio-ou-wifi-qual-escolher',
    title: 'Câmera com Fio ou Wi-Fi: Qual Escolher? Prós e Contras',
    metaTitle: 'Câmera com Fio ou Wi-Fi: Qual Escolher? Prós e Contras',
    metaDescription: 'Câmera de segurança com fio ou Wi-Fi? Veja vantagens, limites e qual escolher para casa, comércio ou área externa.',
    h1: 'Câmera com fio ou Wi-Fi: qual escolher?',
    category: 'Câmeras de Segurança',
    readTime: '4 min de leitura',
    publishedDate: '2026-08-29',
    updatedDate: '2026-11-10',
    summary: 'Em geral, a câmera com fio é a mais indicada para instalações permanentes (residência, comércio, fachada externa), porque oferece conexão mais estável. Já a câmera Wi-Fi é ideal para pontos onde passar cabo é inviável, priorizando praticidade.',
    intro: `Em geral, a câmera com fio é a mais indicada para instalações permanentes (residência, comércio, fachada externa), porque oferece conexão mais estável e não depende da qualidade do sinal Wi-Fi no local. Já a câmera Wi-Fi é mais indicada para pontos onde passar cabo é difícil ou inviável (um cômodo isolado, uma área alugada, uma instalação temporária), priorizando praticidade sobre estabilidade máxima. Não existe uma resposta "certa" universal — a escolha depende do ambiente, da distância até o roteador e do nível de confiabilidade que a aplicação exige.`,
    sections: [
      {
        h2: 'Vantagens da câmera com fio',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li>Conexão estável, sem interferência de outros aparelhos Wi-Fi da casa/empresa nem de paredes grossas no caminho do sinal.</li>
            <li>Sem depender da internet para gravar localmente — mesmo que a internet caia, a gravação no DVR/NVR continua (o acesso remoto pelo celular é que fica indisponível até a conexão voltar).</li>
            <li>Ideal para fachadas, portões e áreas externas, onde a distância do roteador costuma ser maior.</li>
            <li>Menor risco de interferência ou de alguém tentar "derrubar" a câmera bloqueando o Wi-Fi (um risco real de segurança em Wi-Fi mal configurado).</li>
          </ul>
        ),
      },
      {
        h2: 'Vantagens da câmera Wi-Fi',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li>Instalação mais rápida e sem obra, já que não precisa passar cabo pela parede ou pelo forro.</li>
            <li>Boa opção para imóveis alugados, onde furar parede para passar cabeamento nem sempre é permitido.</li>
            <li>Fácil de realocar se você mudar o layout do ambiente.</li>
            <li>Suficiente para ambientes internos pequenos, próximos do roteador.</li>
          </ul>
        ),
      },
      {
        h2: 'E os pontos de atenção de cada uma',
        content:
          'Câmera Wi-Fi tende a perder qualidade de imagem (ou até a conexão) se estiver longe do roteador ou se houver muitas paredes de concreto no caminho — comum em apartamentos e casas com estrutura mais robusta. Já a câmera com fio exige mais planejamento na hora da instalação (definir o caminho do cabo antes da obra ou usar canaletas), o que pode encarecer um pouco o serviço se a estrutura já estiver pronta e sem previsão de passagem de cabo.',
      },
      {
        h2: 'Dá para misturar os dois tipos no mesmo sistema?',
        content:
          'Sim. É comum um projeto usar câmeras com fio na fachada e áreas externas (onde a estabilidade importa mais) e câmeras Wi-Fi em pontos internos específicos, de mais difícil acesso para cabeamento. A Intelsecsul avalia o melhor mix na visita técnica, considerando o layout do imóvel e o alcance real do seu roteador.',
      },
      {
        h2: 'Qual escolher para o seu caso',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Fachada, portão, área externa:</strong> com fio.</li>
            <li><strong className="text-white">Comércio com CFTV central (DVR/NVR):</strong> com fio, para garantir gravação contínua independente da internet.</li>
            <li><strong className="text-white">Um cômodo isolado, ou instalação temporária:</strong> Wi-Fi.</li>
            <li><strong className="text-white">Imóvel alugado, sem previsão de obra:</strong> Wi-Fi.</li>
          </ul>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Câmera de segurança funciona sem internet?',
        answer:
          'A câmera com fio ligada a um DVR/NVR local grava normalmente sem internet; só o acesso remoto pelo celular depende de conexão. Câmeras Wi-Fi puras geralmente precisam de internet para funcionar.',
      },
      {
        question: 'Quantas câmeras eu preciso para minha casa?',
        answer:
          'Depende do tamanho do imóvel e dos pontos de entrada — fazemos essa avaliação a partir do diagnóstico gratuito pelo WhatsApp.',
      },
    ],
    internalLink: {
      text: 'Procurando projeto ou instalação de câmeras de segurança?',
      url: '/servicos/cameras-de-seguranca/',
      linkText: 'Ver Câmeras de Segurança',
    },
    whatsappMessage: 'Solicitar orçamento de câmeras de segurança',
    ctaFinal: {
      title: 'Precisa de câmeras de segurança para o seu imóvel?',
      text: 'Comece pelo diagnóstico gratuito pelo WhatsApp e solicite um orçamento para o posicionamento ideal das câmeras.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'camera-fora-do-ar-causas-solucoes',
    slug: 'camera-fora-do-ar-causas-solucoes',
    title: 'Câmera de Segurança Fora do Ar: 5 Causas e Como Resolver',
    metaTitle: 'Câmera de Segurança Fora do Ar: 5 Causas e Como Resolver',
    metaDescription: 'Câmera de segurança fora do ar? Veja as 5 causas mais comuns (energia, rede, configuração, firmware e hardware) e o passo a passo para resolver.',
    h1: 'Câmera fora do ar: as 5 causas mais comuns e como resolver',
    category: 'Câmeras de Segurança',
    readTime: '7 min de leitura',
    publishedDate: '2026-09-20',
    updatedDate: '2026-11-10',
    summary: 'Uma câmera de segurança fora do ar — seja exibindo "offline" no aplicativo, tela preta no DVR ou simplesmente sem imagem — tem, na grande maioria dos casos, uma destas cinco origens: falha de energia, problema de conectividade, configuração de rede alterada, firmware desatualizado ou corrompido, ou falha no próprio hardware.',
    intro: 'Uma câmera de segurança fora do ar — seja exibindo "offline" no aplicativo, tela preta no DVR ou simplesmente sem imagem — tem, na grande maioria dos casos, uma destas cinco origens: falha de energia (fonte queimada, cabo rompido ou tomada sem contato), problema de conectividade (Wi-Fi fraco, cabo de rede desconectado ou interferência), configuração de rede alterada (mudança de senha do Wi-Fi, IP conflitante ou porta errada no DVR/NVR), firmware desatualizado ou corrompido, ou falha no próprio hardware (câmera, DVR/NVR ou fonte com defeito). A boa notícia: a maioria dessas causas pode ser diagnosticada com verificações simples, sem necessidade de ferramentas especializadas.',
    sections: [
      {
        h2: '1. Falha de energia: a causa mais comum e mais fácil de verificar',
        content: (
          <div className="space-y-4">
            <p>Se a câmera está completamente "morta" — sem LED aceso, sem imagem, sem resposta no aplicativo — o primeiro lugar a verificar é a alimentação elétrica.</p>
            <div>
              <p className="font-bold text-white mb-2">Sintomas típicos:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Câmera sem nenhum LED indicador aceso.</li>
                <li>DVR/NVR não reconhece a câmera no canal correspondente.</li>
                <li>Câmera que funcionava e parou após uma queda de energia ou tempestade.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">Como diagnosticar e resolver:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-white">Verifique a fonte de alimentação.</strong> Confirme se o LED da fonte está aceso. Se a fonte esquentar demais ou não acender, substitua por uma de mesma especificação (geralmente 12V 1A ou 12V 2A, dependendo do modelo).</li>
                <li><strong className="text-white">Teste a tomada.</strong> Ligue a câmera em outra tomada para descartar problema no ponto elétrico.</li>
                <li><strong className="text-white">Inspecione o cabo de alimentação.</strong> Cabos rompidos, conectores oxidados ou emendas mal feitas são causas frequentes — especialmente em instalações externas expostas a chuva e sol.</li>
                <li><strong className="text-white">Para câmeras PoE:</strong> verifique se o switch PoE está fornecendo energia suficiente para todas as câmeras conectadas. Se o switch estiver no limite de potência, câmeras podem desligar intermitentemente.</li>
              </ul>
            </div>
            <p><strong className="text-white">Quando é problema técnico:</strong> se a fonte nova não resolve e a câmera continua sem ligar, o problema pode estar na própria câmera (placa queimada) ou no cabo embutido na parede — nesse caso, é necessário um técnico com equipamento de teste.</p>
          </div>
        ),
      },
      {
        h2: '2. Problema de conectividade: Wi-Fi fraco, cabo desconectado ou interferência',
        content: (
          <div className="space-y-4">
            <p>A câmera tem energia (LED aceso) mas não aparece no aplicativo ou no DVR. Isso indica que o problema está na comunicação — seja por Wi-Fi instável ou por cabo de rede com defeito.</p>
            <div>
              <p className="font-bold text-white mb-2">Sintomas típicos:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Câmera aparece como "offline" no aplicativo, mas o LED está aceso.</li>
                <li>Imagem congela, pixeliza ou cai intermitentemente antes de ficar offline.</li>
                <li>DVR/NVR mostra "sem vídeo" em um ou mais canais.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">Como diagnosticar e resolver:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-white">Verifique a conexão física (câmeras com fio).</strong> Confirme se o cabo de rede está firmemente conectado tanto na câmera quanto no roteador ou switch. Um conector RJ45 mal crimpado é uma causa clássica.</li>
                <li><strong className="text-white">Verifique a qualidade do sinal Wi-Fi (câmeras sem fio).</strong> A maioria das câmeras Wi-Fi opera exclusivamente na frequência 2.4 GHz. Se o roteador estiver com as bandas 2.4 GHz e 5 GHz "mescladas" (mesmo nome de rede), a câmera pode tentar conectar na 5 GHz — que ela não suporta — e falhar. A solução é separar as redes ou desabilitar temporariamente a banda 5 GHz durante a configuração.</li>
                <li><strong className="text-white">Aproxime a câmera do roteador.</strong> Paredes de concreto, espelhos, micro-ondas e outros dispositivos Wi-Fi causam interferência significativa. Se a câmera funciona perto do roteador mas falha no local definitivo, considere um repetidor ou migrar para uma câmera com fio.</li>
                <li><strong className="text-white">Reinicie os equipamentos de rede.</strong> Desligue o roteador e o switch da tomada por 10-15 segundos, religue e aguarde a rede estabilizar. Em seguida, reinicie a câmera.</li>
                <li><strong className="text-white">Verifique se a câmera está na rede local.</strong> Acesse o painel do roteador (geralmente 192.168.0.1 ou 192.168.1.1) e confira a lista de dispositivos conectados.</li>
              </ul>
            </div>
            <p><strong className="text-white">Quando é problema técnico:</strong> se o cabo de rede estiver danificado internamente (sem sinal) ou se o módulo Wi-Fi da câmera tiver queimado, a substituição é necessária.</p>
          </div>
        ),
      },
      {
        h2: '3. Configuração de rede alterada: senha do Wi-Fi, IP conflitante ou porta errada',
        content: (
          <div className="space-y-4">
            <p>Este é um dos casos mais frustrantes: a câmera tem energia, o cabo está conectado, mas ela simplesmente "desapareceu" do sistema. Geralmente acontece após uma mudança no roteador ou nas configurações da rede.</p>
            <div>
              <p className="font-bold text-white mb-2">Sintomas típicos:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Câmera funcionava perfeitamente e parou de repente após troca de roteador ou provedor de internet.</li>
                <li>Aplicativo mostra câmera offline, mas outros dispositivos da casa navegam normalmente.</li>
                <li>DVR/NVR lista a câmera com IP "0.0.0.0" ou como "não conectada".</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">Como diagnosticar e resolver:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-white">Senha ou nome do Wi-Fi alterados.</strong> Acesse o aplicativo da câmera e reconfigure a rede, ou faça um reset de fábrica e configure novamente.</li>
                <li><strong className="text-white">IP conflitante.</strong> Configure um IP fixo para a câmera (fora da faixa de DHCP do roteador) ou reserve o IP no próprio roteador.</li>
                <li><strong className="text-white">Porta errada no DVR/NVR.</strong> Se a câmera foi movida fisicamente de porta e a configuração não foi atualizada, o canal correspondente fica sem imagem.</li>
                <li><strong className="text-white">Configuração de gravação desabilitada.</strong> Verifique em Menu &gt; Gravação se o canal está habilitado.</li>
              </ul>
            </div>
            <p><strong className="text-white">Quando é problema técnico:</strong> se a câmera não aceita reconfiguração e continua offline mesmo após reset de fábrica, pode haver um defeito na placa de rede do equipamento.</p>
          </div>
        ),
      },
      {
        h2: '4. Firmware desatualizado ou corrompido',
        content: (
          <div className="space-y-4">
            <p>O firmware é o "sistema operacional" da câmera. Versões antigas podem ter bugs de conectividade, e atualizações interrompidas ou mal aplicadas podem corromper o sistema, deixando a câmera inoperante.</p>
            <div>
              <p className="font-bold text-white mb-2">Sintomas típicos:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Câmera que funcionava e parou após uma tentativa de atualização.</li>
                <li>Câmera reinicia sozinha repetidamente.</li>
                <li>Funções específicas (detecção de movimento, áudio, acesso remoto) param de funcionar sem motivo aparente.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">Como diagnosticar e resolver:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-white">Verifique a versão atual do firmware.</strong> Procure por "Informações do dispositivo" no app ou na interface web e compare com a versão mais recente no site do fabricante.</li>
                <li><strong className="text-white">Atualize com cuidado.</strong> Use apenas arquivos oficiais. Durante a atualização, não desligue a câmera nem interrompa a conexão.</li>
              </ul>
            </div>
            <p><strong className="text-white">Quando é problema técnico:</strong> se a câmera não responde a nenhuma tentativa de acesso (web, app ou rede local) e o reset de fábrica não funciona, o firmware pode estar corrompido a ponto de exigir reprogramação em bancada.</p>
          </div>
        ),
      },
      {
        h2: '5. Falha no hardware: câmera, DVR/NVR ou fonte com defeito',
        content: (
          <div className="space-y-4">
            <p>Quando todas as verificações acima foram feitas e o problema persiste, a causa mais provável é uma falha física em um dos componentes do sistema.</p>
            <div>
              <p className="font-bold text-white mb-2">Como diagnosticar e resolver:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-white">Teste a câmera em outro canal do DVR/NVR.</strong> Se funcionar em outro canal, o problema é na porta do gravador, não na câmera.</li>
                <li><strong className="text-white">Teste com outra fonte de alimentação.</strong> Se a câmera ligar com uma fonte nova, o problema era a fonte.</li>
                <li><strong className="text-white">Teste outra câmera no mesmo cabo e porta.</strong> Se outra câmera funcionar no mesmo ponto, o problema é a câmera original.</li>
                <li><strong className="text-white">Verifique a temperatura.</strong> Câmeras externas expostas ao sol podem superaquecer e desligar como proteção; o mesmo vale para DVRs/NVRs sem ventilação.</li>
                <li><strong className="text-white">Verifique a saúde do HD do DVR/NVR.</strong> Um HD com setores defeituosos pode causar travamentos e perda de gravação.</li>
              </ul>
            </div>
            <p><strong className="text-white">Quando é problema técnico:</strong> falhas de hardware geralmente exigem substituição de componentes. Se o equipamento estiver na garantia, acione o fabricante.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>Se você já passou pelas verificações de energia, conexão e configuração e a câmera continua fora do ar, é hora de chamar um profissional. Alguns cenários exigem conhecimento técnico específico:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Cabo de rede rompido dentro da parede — exige teste com equipamento adequado.</li>
              <li>Placa da câmera queimada — só um técnico pode confirmar e substituir.</li>
              <li>DVR/NVR travando ou sem reconhecer canais.</li>
              <li>Sistema inteiro fora do ar após queda de energia.</li>
              <li>Configuração de rede complexa (múltiplas câmeras IP, VLANs, switch gerenciável).</li>
            </ul>
            <p>A Intelsecsul atende chamados de manutenção e diagnóstico de CFTV em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>
              Câmera fora do ar não significa, necessariamente, equipamento perdido. Na maioria das vezes, a causa está em algo simples — uma fonte queimada, um cabo solto, uma senha de Wi-Fi alterada ou um firmware desatualizado. O diagnóstico metódico, começando pela energia e avançando para rede, configuração e hardware, resolve a maior parte dos casos sem custo elevado. Se após essas verificações o problema persistir, a avaliação de um técnico especializado evita tentativas que podem piorar o quadro.
            </p>
            <p>
              Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.
            </p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Por que minha câmera fica offline à noite?',
        answer: 'Quedas noturnas geralmente estão relacionadas a instabilidade na rede Wi-Fi ou a configurações de economia de energia do roteador. Verifique se o roteador não está reiniciando automaticamente em algum horário programado.',
      },
      {
        question: 'Câmera de segurança funciona sem internet?',
        answer: 'Sim. Câmeras com fio conectadas a um DVR/NVR local continuam gravando normalmente mesmo sem internet — apenas o acesso remoto pelo celular fica indisponível. Já câmeras Wi-Fi que dependem exclusivamente de nuvem geralmente param de funcionar sem internet.',
      },
      {
        question: 'Quanto tempo leva para resolver uma câmera fora do ar?',
        answer: 'Depende da causa. Problemas de energia e conectividade simples podem ser resolvidos em 15 a 30 minutos. Questões de configuração de rede ou firmware levam de 1 a 2 horas. Falhas de hardware podem exigir substituição de peças.',
      },
      {
        question: 'Preciso trocar a câmera se ela ficar offline?',
        answer: 'Nem sempre. Na maioria dos casos, o problema está na fonte, no cabo, na configuração ou no firmware — e não na câmera em si. Só após descartar todas essas possibilidades a substituição se torna necessária.',
      },
    ],
    internalLink: {
      text: 'Precisa de manutenção ou diagnóstico técnico de câmeras de segurança?',
      url: '/servicos/cameras-de-seguranca/',
      linkText: 'Ver Câmeras de Segurança',
    },
    whatsappMessage: 'Vim do blog e minha câmera está fora do ar',
    ctaFinal: {
      title: 'Precisa de ajuda com sua câmera fora do ar em Curitiba e Região Metropolitana?',
      text: 'A Intelsecsul atende chamados de manutenção e diagnóstico de CFTV em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'contrato-manutencao-ou-chamar-quando-quebra',
    slug: 'contrato-manutencao-ou-chamar-quando-quebra',
    title: 'Contrato de Manutenção ou Chamar Quando Quebra?',
    metaTitle: 'Contrato de Manutenção ou Chamar Quando Quebra?',
    metaDescription: 'Contrato de manutenção ou chamado avulso? Compare custos, vantagens e riscos de cada modelo e veja qual é o mais indicado para o seu sistema de segurança.',
    h1: 'Vale mais ter contrato de manutenção ou chamar quando quebra?',
    category: 'Manutenção',
    readTime: '9 min de leitura',
    publishedDate: '2026-09-20',
    updatedDate: '2026-11-14',
    summary: 'Essa é uma das dúvidas mais comuns de quem já tem um sistema de segurança instalado. A resposta curta é: depende do seu perfil de uso, do tamanho do sistema e do nível de criticidade da sua operação. Mas, na grande maioria dos casos, o contrato de manutenção preventiva sai mais barato no longo prazo do que depender só de chamados corretivos emergenciais.',
    intro: 'Essa é uma das dúvidas mais comuns de quem já tem um sistema de segurança instalado — seja CFTV, alarme, cerca elétrica, controle de acesso ou portão eletrônico. A resposta curta é: depende do seu perfil de uso, do tamanho do sistema e do nível de criticidade da sua operação. Mas a resposta longa — e útil — é que, na grande maioria dos casos, o contrato de manutenção preventiva sai mais barato no longo prazo do que depender exclusivamente de chamados corretivos emergenciais. Isso porque a manutenção preventiva identifica e corrige falhas antes que elas se tornem problemas graves.',
    sections: [
      {
        h2: 'O que é um contrato de manutenção preventiva?',
        content: (
          <div className="space-y-4">
            <p>Um contrato de manutenção é um acordo formal entre você e a empresa de segurança eletrônica, prevendo visitas periódicas programadas (mensais, trimestrais ou semestrais) para inspecionar, limpar, ajustar, atualizar e testar todos os equipamentos do sistema — câmeras, DVR/NVR, centrais de alarme, sensores, cercas elétricas, controles de acesso, portões automáticos e fontes de alimentação.</p>
            <p>Manutenção preventiva não é apenas "limpar câmeras". É um conjunto de verificações técnicas: teste de gravação, checagem da saúde do HD, verificação de tensão em cercas elétricas, teste de baterias de alarme, atualização de firmware, inspeção de cabeamento e conectores, e ajuste de configurações.</p>
            <p>Além das visitas programadas, a maioria dos contratos inclui condições especiais para atendimentos emergenciais — como prioridade na fila de chamados, descontos em peças e mão de obra, ou até atendimento 24/7 em casos críticos.</p>
          </div>
        ),
      },
      {
        h2: 'O que é o modelo de chamado avulso (corretivo)?',
        content: (
          <div className="space-y-4">
            <p>No modelo avulso, você não tem compromisso fixo. O sistema funciona normalmente, e quando algo quebra, você chama um técnico para consertar. O pagamento é feito por serviço realizado, caso a caso.</p>
            <p>Esse modelo parece mais barato no início — afinal, você só paga quando precisa. O problema é que, na prática, o custo total tende a ser maior: chamados emergenciais cobram taxas de urgência, deslocamento fora de horário, e o preço da peça substituída sem planejamento. Além disso, você fica sem o sistema funcionando exatamente no momento em que mais precisaria dele.</p>
          </div>
        ),
      },
      {
        h2: 'Comparativo direto: contrato x chamado avulso',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Critério</th>
                  <th className="text-left p-3 text-white font-bold">Contrato de manutenção</th>
                  <th className="text-left p-3 text-white font-bold">Chamado avulso</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo mensal</td><td className="p-3">Fixo e previsível</td><td className="p-3">Zero até a primeira falha</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo total no longo prazo</td><td className="p-3">Menor (prevenção evita reparos caros)</td><td className="p-3">Maior (emergências custam mais)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tempo de resposta</td><td className="p-3">Prioritário / programado</td><td className="p-3">Sob demanda, sujeito à agenda</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Vida útil dos equipamentos</td><td className="p-3">Prolongada (ajustes e limpezas regulares)</td><td className="p-3">Reduzida (só recebe atenção quando quebra)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Risco de falha no momento crítico</td><td className="p-3">Reduzido (falhas detectadas antes)</td><td className="p-3">Alto (quebra acontece sem aviso)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Previsibilidade de orçamento</td><td className="p-3">Sim (valor mensal fixo)</td><td className="p-3">Não (cada falha é uma surpresa)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Registro técnico das revisões</td><td className="p-3">Sim (útil para condomínios e auditorias)</td><td className="p-3">Não</td></tr>
                <tr><td className="p-3 font-semibold text-white">Indicação para</td><td className="p-3">Sistemas críticos, condomínios, empresas</td><td className="p-3">Sistemas pequenos, uso residencial esporádico</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Quanto custa cada modelo?',
        content: (
          <div className="space-y-4">
            <p>Os valores variam conforme o tamanho do sistema, a quantidade de equipamentos e a frequência das visitas. Para dar uma referência realista:</p>
            <p><strong className="text-white">Contrato de manutenção preventiva (CFTV):</strong> em condomínios e empresas, a manutenção preventiva mensal costuma ficar na faixa de R$ 500 a R$ 1.950 para sistemas de pequeno a médio porte (até 16 canais). Para sistemas maiores (32 canais ou mais, múltiplos pontos), os valores podem chegar a R$ 3.900 ou mais por mês, dependendo do escopo. Esses valores são referências de mercado e variam conforme o projeto.</p>
            <p><strong className="text-white">Manutenção corretiva avulsa:</strong> uma única visita emergencial para troca de câmera, por exemplo, pode custar entre R$ 400 e R$ 1.560 — dependendo do modelo da câmera, da complexidade da instalação e do horário do chamado. Se o problema for mais grave (placa queimada, HD corrompido, cabeamento rompido), o custo sobe consideravelmente. Os valores variam conforme o projeto.</p>
            <p><strong className="text-white">A conta que importa:</strong> no aluguel de câmeras da Intelsecsul, que começa em R$ 249 por mês por ponto de câmera IP (o valor final depende do prazo do contrato), a manutenção preventiva e corretiva e a troca de HD já estão na mensalidade. Você não paga conserto avulso nem fica sem imagem esperando orçamento.</p>
          </div>
        ),
      },
      {
        h2: 'Vantagens do contrato de manutenção',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Custo previsível e orçamento controlado.</strong> Com um valor mensal fixo, você sabe exatamente quanto vai gastar com manutenção no ano — facilita o planejamento financeiro, especialmente para condomínios.</li>
            <li><strong className="text-white">Prevenção de falhas no momento crítico.</strong> Um sistema que funciona mal dá falsa sensação de proteção justamente enquanto falha. A manutenção preventiva identifica problemas antes de um evento real.</li>
            <li><strong className="text-white">Assistência prioritária e mais rápida.</strong> Clientes com contrato ativo geralmente têm prioridade na fila e condições especiais em emergências.</li>
            <li><strong className="text-white">Vida útil prolongada dos equipamentos.</strong> Limpezas, ajustes de foco e atualizações de firmware mantêm os equipamentos operando por mais tempo.</li>
            <li><strong className="text-white">Registro técnico das revisões.</strong> Útil para condomínios e empresas comprovarem que o sistema foi cuidado, em auditorias ou prestação de contas.</li>
            <li><strong className="text-white">Atualizações e conformidade.</strong> Contratos geralmente incluem atualização de firmware e verificação de conformidade com normas vigentes.</li>
          </ul>
        ),
      },
      {
        h2: 'Desvantagens do contrato de manutenção',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Custo fixo mesmo em meses sem uso.</strong> Em sistemas pequenos ou raramente usados, o valor mensal pode parecer um peso desnecessário.</li>
            <li><strong className="text-white">Necessidade de escolher bem a empresa.</strong> Um contrato com escopo vago pode gerar frustração — é essencial que detalhe visitas, equipamentos e peças cobertas.</li>
            <li><strong className="text-white">Prazos contratuais definidos.</strong> No aluguel de câmeras, a Intelsecsul trabalha com contratos de 6, 12, 24 ou 36 meses, conforme o projeto. Obras e canteiros costumam ficar entre 6 e 12 meses, e empresas entre 24 e 36 meses, sempre analisado caso a caso. Esse prazo permite oferecer o aluguel sem investimento inicial: o equipamento é instalado sem custo de entrada e a mensalidade cobre o investimento ao longo do contrato. Em caso de rescisão antecipada, é cobrada multa proporcional. Leia as condições antes de assinar.</li>
          </ul>
        ),
      },
      {
        h2: 'Vantagens do modelo avulso',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Nenhum custo fixo.</strong> Você só paga quando precisa — pode fazer sentido para uma ou duas câmeras de uso esporádico.</li>
            <li><strong className="text-white">Liberdade para escolher o técnico a cada chamado.</strong> Você não está preso a um fornecedor específico.</li>
          </ul>
        ),
      },
      {
        h2: 'Desvantagens do modelo avulso',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Custo total maior no longo prazo.</strong> Reparos emergenciais custam significativamente mais que ajustes preventivos.</li>
            <li><strong className="text-white">Falhas no momento errado.</strong> Sem manutenção preventiva, o sistema quebra quando menos se espera — geralmente durante um evento real.</li>
            <li><strong className="text-white">Tempo de resposta imprevisível.</strong> Você depende da agenda do técnico disponível no momento.</li>
            <li><strong className="text-white">Vida útil reduzida dos equipamentos.</strong> Poeira, infiltrações e desgaste se acumulam silenciosamente até o problema aparecer.</li>
          </ul>
        ),
      },
      {
        h2: 'Quando o contrato de manutenção vale mais a pena?',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Condomínios residenciais e comerciais</strong> — precisam de previsibilidade de custo e registro técnico para prestação de contas.</li>
            <li><strong className="text-white">Empresas com sistemas críticos</strong> — farmácias, clínicas, escolas, indústrias e comércios que dependem do sistema para proteger patrimônio e pessoas.</li>
            <li><strong className="text-white">Sistemas com múltiplos equipamentos</strong> — quanto maior o sistema, maior o risco de falhas encadeadas.</li>
            <li><strong className="text-white">Imóveis com histórico de problemas</strong> — o contrato resolve a causa raiz em vez de só tratar sintomas.</li>
            <li><strong className="text-white">Sistemas com mais de 3 anos de uso</strong> — equipamentos mais antigos se beneficiam mais da manutenção regular.</li>
          </ul>
        ),
      },
      {
        h2: 'Quando o modelo avulso pode fazer sentido?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Residências com sistemas mínimos</strong> — uma ou duas câmeras Wi-Fi, uso esporádico.</li>
              <li><strong className="text-white">Imóveis de uso intermitente</strong> — chácaras, casas de praia ou de temporada.</li>
              <li><strong className="text-white">Sistemas recém-instalados</strong> — nos primeiros meses o risco de falha é baixo.</li>
            </ul>
            <p>Ainda assim, mesmo nesses casos, uma visita preventiva anual — sem contrato mensal — já reduz significativamente o risco de falhas inesperadas.</p>
          </div>
        ),
      },
      {
        h2: 'E se eu já tiver um sistema instalado por outra empresa?',
        content: 'Muitas empresas de manutenção (incluindo a Intelsecsul) atendem sistemas instalados por terceiros. O contrato de manutenção pode ser firmado independentemente de quem fez a instalação original — útil quando você não tem mais contato com o instalador, ou quer migrar para um fornecedor com atendimento mais ágil.',
      },
      {
        h2: 'Conclusão',
        content: 'Para a maioria dos sistemas de segurança — especialmente condomínios, empresas e residências com múltiplos equipamentos —, o contrato preventivo é a escolha que faz mais sentido financeira e operacionalmente. Ele transforma um risco imprevisível em um custo fixo e planejado, mantendo o sistema no nível de desempenho para o qual foi projetado. O modelo avulso tem seu lugar em sistemas muito pequenos ou de uso esporádico, mas mesmo nesses casos, uma visita preventiva anual é um investimento que se paga.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Qual a diferença entre manutenção preventiva e corretiva?',
        answer: 'A preventiva segue um calendário programado de revisões para identificar desgaste antes que vire falha. A corretiva é acionada quando algo já parou de funcionar. Depender só da corretiva custa mais caro no longo prazo.',
      },
      {
        question: 'Quanto custa um contrato de manutenção de segurança eletrônica?',
        answer: 'Depende do tamanho do sistema e da frequência das visitas. Para sistemas de pequeno a médio porte (até 16 canais), a faixa típica é de R$ 500 a R$ 1.950 por mês. Sistemas maiores podem ultrapassar R$ 3.900 mensais. Os valores variam conforme o projeto.',
      },
      {
        question: 'Contrato de manutenção cobre a troca de peças?',
        answer: 'Depende do escopo contratado. Alguns contratos incluem peças de desgaste (fontes, conectores, baterias), outros cobram a peça à parte com desconto. É essencial ler o contrato antes de assinar.',
      },
      {
        question: 'Posso cancelar o contrato a qualquer momento?',
        answer: 'No aluguel de câmeras, a Intelsecsul trabalha com contratos de 6, 12, 24 ou 36 meses, conforme o projeto. Obras e canteiros costumam ficar entre 6 e 12 meses, e empresas entre 24 e 36 meses, sempre analisado caso a caso. Esse prazo permite oferecer o aluguel sem investimento inicial: o equipamento é instalado sem custo de entrada e a mensalidade cobre o investimento ao longo do contrato. Em caso de rescisão antecipada, é cobrada multa proporcional. Leia as condições antes de assinar.',
      },
      {
        question: 'Vale a pena contratar manutenção só para o alarme, sem incluir as câmeras?',
        answer: 'Sim. É possível contratar manutenção específica para um subsistema. O ideal é que o contrato cubra todos os sistemas integrados, mas nada impede um escopo mais restrito se o orçamento for limitado.',
      },
    ],
    internalLink: {
      text: 'Precisa de um contrato de manutenção para o seu sistema de segurança?',
      url: '/servicos/manutencao/',
      linkText: 'Ver Manutenção de Sistemas',
    },
    whatsappMessage: 'Vim do blog e quero saber sobre contrato de manutenção',
    ctaFinal: {
      title: 'Precisa avaliar seu sistema de segurança ou tirar dúvidas sobre manutenção?',
      text: 'A Intelsecsul faz essa avaliação em Curitiba e Região Metropolitana, identificando o estado dos equipamentos e recomendando o modelo mais adequado ao seu perfil.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'alarme-disparando-sozinho-causas-reduzir-falsos-alarmes',
    slug: 'alarme-disparando-sozinho-causas-reduzir-falsos-alarmes',
    title: 'Alarme Disparando Sozinho: Causas e Como Evitar',
    metaTitle: 'Alarme Disparando Sozinho: Causas e Como Evitar',
    metaDescription: 'Alarme disparando sozinho? Veja as causas (sensores mal calibrados, bateria fraca, interferência e erro de operação) e como reduzir os falsos alarmes.',
    h1: 'Alarme disparando sozinho: causas mais comuns e como reduzir falsos alarmes',
    category: 'Alarmes',
    readTime: '9 min de leitura',
    publishedDate: '2026-09-22',
    updatedDate: '2026-11-13',
    summary: 'Um alarme disparando sozinho acontece quando o sistema é acionado sem uma tentativa real de invasão. Na grande maioria dos casos, a causa é simples: sensores mal calibrados, baterias fracas, interferências eletromagnéticas ou erros de operação. Segundo a ABESE, cerca de 95% dos chamados de alarme são falsos.',
    intro: 'Um alarme disparando sozinho — ou falso alarme — acontece quando o sistema é acionado sem uma tentativa real de invasão ou emergência. Na grande maioria dos casos, o problema não é uma falha grave do equipamento, mas sim fatores simples: sensores mal calibrados ou posicionados de forma inadequada, baterias fracas, interferências eletromagnéticas, variações climáticas, sujeira acumulada nos sensores ou erros humanos na operação. Segundo a Associação Brasileira das Empresas de Sistemas Eletrônicos de Segurança (ABESE), cerca de 95% dos chamados de alarme em residências e empresas são falsos.',
    sections: [
      {
        h2: 'Causas relacionadas aos sensores',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Sensores mal calibrados ou posicionados</h3>
            <p>Sensores com sensibilidade excessiva ou instalados em locais inadequados reagem a movimentos irrelevantes — cortinas balançando, sombras, animais domésticos, correntes de ar ou até reflexos de luz. É a causa mais comum de falsos alarmes em sistemas residenciais.</p>
            <div>
              <p className="font-bold text-white mb-2">Sintomas típicos:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Disparos em horários específicos (madrugada, quando o vento aumenta; ou à tarde, quando o sol incide diretamente no sensor).</li>
                <li>Disparos que coincidem com a movimentação de animais de estimação.</li>
                <li>Sensores que disparam mesmo sem ninguém na área monitorada.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">Como diagnosticar e resolver:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong className="text-white">Verifique o posicionamento.</strong> Sensores PIR devem ser instalados a 2-2,5 metros de altura, longe de janelas com sol direto, cortinas, fontes de calor e objetos que balancem.</li>
                <li><strong className="text-white">Reduza a sensibilidade.</strong> Áreas de alta circulação podem precisar de ajuste mais baixo.</li>
                <li><strong className="text-white">Ative a função pet-immune (se aplicável).</strong> Ignora movimentos de animais até 20-40 kg.</li>
                <li><strong className="text-white">Limpe os sensores regularmente.</strong> Poeira e teias na lente prejudicam a leitura e causam disparos falsos.</li>
              </ul>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Sujeira, insetos ou teias nos sensores</h3>
            <p>Aranhas, formigas e outros insetos sobre a lente de um sensor PIR são uma causa clássica de falsos alarmes. Uma teia de aranha balançando com o vento também pode ser interpretada como movimento.</p>
            <p><strong className="text-white">Como resolver:</strong> limpeza periódica dos sensores e repelente de insetos ao redor da carcaça (sem tocar na lente). Em casos recorrentes, vede frestas na instalação.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Baterias fracas ou antigas</h3>
            <p>Sensores sem fio com bateria fraca enviam sinais instáveis à central, resultando em acionamentos indevidos.</p>
            <div>
              <p className="font-bold text-white mb-2">Sintomas típicos:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Disparos intermitentes, sem padrão claro.</li>
                <li>Avisos de "bateria fraca" no painel ou aplicativo.</li>
                <li>Sensores que param de funcionar logo após um disparo falso.</li>
              </ul>
            </div>
            <p><strong className="text-white">Como resolver:</strong> substitua as baterias de todos os sensores a cada 12-18 meses, mesmo que ainda pareçam funcionar.</p>
          </div>
        ),
      },
      {
        h2: 'Causas relacionadas à central e à infraestrutura',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">4. Interferências eletromagnéticas</h3>
            <p>Equipamentos eletrônicos próximos ao alarme — roteadores Wi-Fi, babás eletrônicas, micro-ondas, motores elétricos — podem interferir no sinal entre sensores e central.</p>
            <p><strong className="text-white">Como resolver:</strong> mantenha a central e os sensores afastados de fontes de interferência. Em sistemas com fio, a fiação deve ser adequadamente blindada.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">5. Falhas na fiação (sistemas com fio)</h3>
            <p>Conexões soltas, fios danificados ou umidade nos contatos podem gerar sinais irregulares e disparos inesperados, especialmente em imóveis mais antigos.</p>
            <p><strong className="text-white">Como resolver:</strong> uma inspeção profissional da fiação identifica emendas mal feitas, cabos rompidos ou conectores oxidados.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">6. Variações climáticas e correntes de ar</h3>
            <p>Mudanças bruscas de temperatura e ventos fortes afetam principalmente sensores em áreas externas ou semiabertas não adequados para esse ambiente.</p>
            <p><strong className="text-white">Como resolver:</strong> use sensores específicos para áreas externas e reposicione sensores internos próximos a janelas muito ventiladas.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">7. Defeito técnico na central ou nos sensores</h3>
            <p>Em equipamentos com muitos anos sem manutenção preventiva, o disparo constante pode indicar um defeito real.</p>
            <p><strong className="text-white">Como resolver:</strong> isole o sensor problemático (desabilite a zona no painel). Se os disparos cessarem, o sensor precisa ser trocado; se a central continuar disparando mesmo sem sensores ativos, o problema está nela.</p>
          </div>
        ),
      },
      {
        h2: 'Causas relacionadas ao uso e à operação',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">8. Erro humano na operação</h3>
            <p>Esta é a maior causa isolada de falsos alarmes. Esquecer de desativar o alarme, digitar o código errado, deixar uma janela entreaberta ou não treinar visitantes são erros comuns.</p>
            <div>
              <p className="font-bold text-white mb-2">Como reduzir:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Treine todos os usuários do sistema — familiares, funcionários, diaristas, visitantes frequentes.</li>
                <li>Aumente o tempo de atraso de entrada/saída para dar margem de desarmar sem pressa.</li>
                <li>Use o modo "Home" em vez de "Away" quando estiver em casa — desativa sensores internos, mantém os perimetrais.</li>
                <li>Mantenha portas e janelas bem fechadas antes de armar o sistema.</li>
              </ul>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">9. Animais de estimação e objetos em movimento</h3>
            <p>Pets circulando, cortinas balançando ou objetos pendurados próximos a sensores de movimento podem causar disparos.</p>
            <p><strong className="text-white">Como resolver:</strong> use sensores pet-immune, reposicione sensores mais altos, ou substitua por sensores de porta/janela nos ambientes onde os pets circulam.</p>
          </div>
        ),
      },
      {
        h2: 'Como reduzir falsos alarmes: passo a passo',
        content: (
          <ol className="space-y-2 list-decimal list-inside">
            <li>Ajuste a sensibilidade dos sensores conforme o ambiente de cada um.</li>
            <li>Substitua baterias preventivamente a cada 12-18 meses.</li>
            <li>Limpe os sensores periodicamente (a cada 3-6 meses).</li>
            <li>Treine todos os usuários do sistema.</li>
            <li>Aumente os tempos de atraso de entrada e saída.</li>
            <li>Verifique portas e janelas antes de armar o sistema.</li>
            <li>Contrate manutenção preventiva profissional — identifica problemas antes de virarem disparos recorrentes.</li>
          </ol>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Sensor específico disparando repetidamente após limpeza e ajuste.</li>
              <li>Central reiniciando ou disparando sozinha sem sensores ativos.</li>
              <li>Sistema com fio apresentando falhas intermitentes.</li>
              <li>Falsos alarmes recorrentes em condomínios.</li>
              <li>Sistema com mais de 3 anos sem manutenção preventiva.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de alarmes em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Alarme disparando sozinho é um problema incômodo, mas quase sempre tem solução simples. As causas mais comuns — sensores mal calibrados, baterias fracas, sujeira, interferências e erros de operação — podem ser diagnosticadas e corrigidas com verificações básicas.</p>
            <p>O que resolve o problema no longo prazo é a combinação de instalação profissional, manutenção preventiva regular e uso consciente do sistema. Um alarme que "chora lobo" demais acaba sendo ignorado quando um evento real acontece. Se você já resolveu os falsos alarmes e quer manter todo o sistema — câmeras, cercas, portões e alarme — sem surpresas, vale considerar um <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção preventiva</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Alarme disparando sozinho pode ser sinal de invasão?',
        answer: 'Não, na grande maioria dos casos é falso alarme — causado por sensores mal ajustados, baterias fracas, interferências ou erros de operação. Se vier acompanhado de outros sinais (janela arrombada, objetos fora de lugar), aí sim pode indicar invasão real — nesse caso, acione a polícia.',
      },
      {
        question: 'Quantos falsos alarmes por ano são considerados normais?',
        answer: 'O ideal é zero. Um sistema bem instalado, configurado e mantido não deve disparar sem motivo. Disparos recorrentes indicam um problema que precisa ser corrigido.',
      },
      {
        question: 'Como desligar o alarme quando ele dispara sozinho?',
        answer: 'Digite o código de desarme no teclado ou utilize o aplicativo de controle do alarme no celular para desativar a sirene. Em caso de serviço terceirizado de monitoramento, informe a empresa que se trata de falso alarme usando sua contra-senha. Nunca saia correndo para verificar a origem do barulho.',
      },
      {
        question: 'Alarme sem fio dispara mais do que alarme com fio?',
        answer: 'Não necessariamente. A diferença está na manutenção: sensores sem fio dependem de bateria, sensores com fio dependem da integridade da fiação. Ambos exigem manutenção preventiva.',
      },
      {
        question: 'Existe multa para quem tem muitos falsos alarmes?',
        answer: 'Em algumas cidades, sim — projetos de lei e regulamentos municipais preveem advertência e multa para proprietários com chamados falsos recorrentes.',
      },
    ],
    internalLink: {
      text: 'Seu sistema de alarme precisa de instalação ou revisão técnica?',
      url: '/servicos/instalacao-de-alarmes/',
      linkText: 'Ver Instalação de Alarmes',
    },
    whatsappMessage: 'Vim do blog e meu alarme está disparando sozinho',
    ctaFinal: {
      title: 'Seu alarme está disparando sozinho? Precisa de ajuda para identificar a causa?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de sistemas de alarme em Curitiba e Região Metropolitana, identificando as causas dos falsos alarmes e recomendando as correções necessárias.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'interfone-nao-toca-no-apartamento-causas-testes',
    slug: 'interfone-nao-toca-no-apartamento-causas-testes',
    title: 'Interfone Não Toca no Apartamento: Causas e Testes',
    metaTitle: 'Interfone Não Toca no Apartamento: Causas e Testes',
    metaDescription: 'Interfone não toca no apartamento? Veja as causas (aparelho, fonte, cabeamento ou central) e a sequência de testes para achar o problema.',
    h1: 'Interfone não toca no apartamento: causas e sequência de testes',
    category: 'Interfonia',
    readTime: '10 min de leitura',
    publishedDate: '2026-09-22',
    updatedDate: '2026-11-14',
    summary: 'Quando o interfone não toca no apartamento, o problema pode estar em quatro pontos: no aparelho interno, na fonte de alimentação da central, no cabeamento do ramal, ou na própria central do condomínio. A ordem de investigação pode ser padronizada — comece pelo mais simples e avance até a central.',
    intro: 'Quando o interfone não toca no apartamento, o problema pode estar em quatro pontos distintos do sistema: no aparelho interno (fone ou monitor), na fonte de alimentação da central, no cabeamento que liga a central ao seu ramal, ou na própria central de interfonia do condomínio. A boa notícia é que a ordem de investigação pode ser padronizada — e na maioria dos casos, o morador ou o síndico consegue identificar em qual desses quatro pontos está a falha antes mesmo de chamar um técnico. A lógica é simples: comece pelo mais fácil e mais próximo de você, e vá avançando em direção à central.',
    sections: [
      {
        h2: 'Triagem rápida: é só o seu apartamento ou o prédio todo?',
        content: (
          <div className="space-y-4">
            <p>Antes de qualquer teste no seu aparelho, a primeira verificação é coletiva. Converse com um vizinho, pergunte se o interfone dele está funcionando normalmente. Essa informação muda completamente o diagnóstico:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Se apenas o seu apartamento não toca:</strong> o problema está no seu aparelho interno, no seu ramal ou na fiação privativa do imóvel. A central do condomínio está funcionando — o problema é pontual no seu ponto.</li>
              <li><strong className="text-white">Se vários apartamentos (ou todos) não tocam:</strong> o problema está na central de interfonia ou na fonte de alimentação da central. Não faz sentido mexer no seu aparelho — a solução exige um técnico na casa de máquinas.</li>
            </ul>
            <p>Essa distinção evita que você desmonte o seu interfone à toa quando o defeito está na central — e evita que o síndico chame uma equipe para a central quando o problema é apenas um fone com defeito em um único apartamento.</p>
          </div>
        ),
      },
      {
        h2: 'Verificações no aparelho interno (o que o morador pode checar)',
        content: (
          <div className="space-y-4">
            <p>Se o problema é só no seu apartamento, comece pelo que está na sua mão. Estas verificações são simples, seguras e resolvem boa parte dos casos.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Volume de campainha no mínimo ou no mudo</h3>
            <p>A causa mais banal — e uma das mais comuns — é o volume do toque estar no mínimo ou no modo silencioso. Verifique se o volume está audível e se o aparelho não está em modo silencioso.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Fone fora do gancho ou gancho travado</h3>
            <p>Se o fone estiver mal encaixado, a linha do seu ramal fica "ocupada" e a portaria não consegue completar a chamada. Verifique se o fone está bem encaixado e se o gancho não está travado ou quebrado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Aparelho desligado ou sem energia</h3>
            <p>Vídeo-porteiros e alguns interfones têm fonte de alimentação própria. Se estiver desligada, queimada ou com mau contato, o aparelho não recebe a chamada. Verifique se o LED do aparelho está aceso e a fonte conectada corretamente.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Teste de compatibilidade (aparelho novo ou trocado)</h3>
            <p>Se você trocou o interfone recentemente, verifique se o modelo é compatível com a central e se a chave Tone/Pulse está na posição correta. Em centrais digitais (tone), um aparelho configurado para pulse não completa chamadas.</p>
          </div>
        ),
      },
      {
        h2: 'Testes no ramal e no cabeamento (morador ou técnico)',
        content: (
          <div className="space-y-4">
            <p>Se as verificações no aparelho não resolveram, o próximo suspeito é o ramal — o par de fios que liga a central ao seu apartamento. Problemas aqui são comuns, especialmente em prédios com mais de 10 anos de uso.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de problema no ramal ou na fiação</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O interfone não toca, mas quando você tira o fone do gancho, a portaria te ouve (ou você ouve a portaria) — a linha está viva, mas o sinal de ring não chega.</li>
              <li>O interfone funciona intermitentemente — às vezes toca, às vezes não.</li>
              <li>Você ouve chiado, zumbido ou voz baixa durante a conversa, mesmo com o volume no máximo.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que causa defeito no ramal</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Oxidação nos conectores</strong> — umidade que penetra nos bornes ao longo dos anos impede a passagem do sinal.</li>
              <li><strong className="text-white">Fio rompido ou emenda mal feita</strong> — na tubulação ou na caixa de distribuição do andar.</li>
              <li><strong className="text-white">Interferência de outros pares</strong> — em prédios antigos, pares de fios cruzados ou em curto podem afetar o sinal.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Teste que o morador pode fazer</h3>
            <p>Desconecte o fone do interfone da caixa de conexão e verifique visualmente se os fios estão bem presos e sem sinais de oxidação (cor esverdeada ou escura no cobre). Não mexa nos fios da tubulação — apenas nos bornes de conexão do seu aparelho. Se estiverem soltos ou oxidados, um técnico pode limpar e reconectar.</p>
          </div>
        ),
      },
      {
        h2: 'Testes na central e na fonte (síndico ou técnico)',
        content: (
          <div className="space-y-4">
            <p>Se vários apartamentos estão com o mesmo problema, a investigação se volta para a central de interfonia e para a fonte de alimentação. Estes testes exigem multímetro e conhecimento técnico, e são de responsabilidade do condomínio.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que verificar na fonte</h3>
            <p>A fonte de alimentação da central gera a tensão de ring (GTOQ) — o sinal elétrico que faz o telefone tocar. Na maioria das centrais Intelbras (linha CP), a tensão correta entre o conector GTOQ e o GND é de 100 a 110 VDC (alguns modelos aceitam até 120 VDC). Se a medição estiver muito abaixo disso (ou zerada), o problema está na fonte.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que verificar na central</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Fusíveis da central:</strong> um fusível queimado pode interromper o sinal de ring para todos os ramais.</li>
              <li><strong className="text-white">Placas de ramal:</strong> em centrais modulares, cada placa atende um grupo de ramais. Trocar a placa de posição com outra é um teste útil para isolar o defeito.</li>
              <li><strong className="text-white">Programação da central:</strong> verifique se não foi reprogramada acidentalmente — funções como "não perturbe" em um ramal podem impedir chamadas.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Teste com "Hot Portaria"</h3>
            <p>Algumas centrais Intelbras têm a função Hot Portaria, que permite que qualquer ramal, ao retirar o telefone do gancho, disque diretamente para a portaria. Se o ramal consegue chamar a portaria mas não toca quando a portaria chama, o problema é especificamente no circuito de ring — e não na fiação de voz.</p>
          </div>
        ),
      },
      {
        h2: 'Sequência de testes passo a passo',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Passo</th>
                  <th className="text-left p-3 text-white font-bold">O que testar</th>
                  <th className="text-left p-3 text-white font-bold">Quem pode fazer</th>
                  <th className="text-left p-3 text-white font-bold">Se o teste falhar</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">1</td><td className="p-3">Pergunte a um vizinho: o interfone dele toca?</td><td className="p-3">Morador</td><td className="p-3">Se não, o problema é coletivo (central/fonte)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">2</td><td className="p-3">Volume da campainha está audível? Aparelho está no mudo?</td><td className="p-3">Morador</td><td className="p-3">Ajuste o volume ou desative o mudo</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">3</td><td className="p-3">Fone está bem encaixado no gancho?</td><td className="p-3">Morador</td><td className="p-3">Reencaixe ou verifique o gancho</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">4</td><td className="p-3">A fonte do aparelho (se houver) está ligada?</td><td className="p-3">Morador</td><td className="p-3">Reconecte ou troque a fonte</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">5</td><td className="p-3">Fios no borne do aparelho estão soltos ou oxidados?</td><td className="p-3">Morador (com cuidado)</td><td className="p-3">Limpe os contatos ou chame técnico</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">6</td><td className="p-3">A tensão GTOQ na fonte da central está entre 100-110 VDC?</td><td className="p-3">Síndico / Técnico</td><td className="p-3">Troque a placa fonte</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">7</td><td className="p-3">Fusíveis da central estão íntegros?</td><td className="p-3">Síndico / Técnico</td><td className="p-3">Substitua os fusíveis</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">8</td><td className="p-3">Placas de ramal estão funcionando?</td><td className="p-3">Técnico</td><td className="p-3">Substitua a placa defeituosa</td></tr>
                <tr><td className="p-3 font-semibold text-white">9</td><td className="p-3">O ramal consegue chamar a portaria (Hot Portaria)?</td><td className="p-3">Técnico</td><td className="p-3">Se sim, o problema é só no ring; se não, é fiação</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Vários apartamentos sem toque — mexer na central ou fonte sem qualificação pode danificar o sistema inteiro.</li>
              <li>Suspeita de fio rompido na tubulação — exige ferramentas e acesso à infraestrutura do prédio.</li>
              <li>Central travada ou com programação alterada.</li>
              <li>Aparelho que não toca mas a portaria ouve você — indica problema no circuito de ring, precisa de teste com multímetro.</li>
              <li>Sistema com mais de 5 anos sem manutenção preventiva.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de interfonia em Curitiba e Região Metropolitana, tanto para moradores (ramal individual) quanto para síndicos (central e sistema coletivo).</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Interfone que não toca no apartamento tem, na grande maioria dos casos, uma causa identificável — e a triagem correta evita gastos desnecessários e chamados técnicos precipitados. A regra de ouro: primeiro descubra se o problema é só do seu apartamento ou do prédio todo.</p>
            <p>Para síndicos, uma sequência de testes na central e na fonte identifica com precisão onde está o defeito — e, para condomínios que já tiveram esse tipo de imprevisto, um <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção preventiva</Link> cobrindo interfonia evita que o sistema pare de vez sem aviso.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O interfone não toca, mas quando atendo a portaria me ouve. O que pode ser?',
        answer: 'Isso indica que a fiação de voz está funcionando, mas o sinal de ring não está chegando ao seu aparelho. As causas mais prováveis são: defeito no circuito de ring do aparelho, tensão GTOQ baixa na fonte da central (se afetar vários ramais) ou problema no par de fios do seu ramal.',
      },
      {
        question: 'O interfone não toca e nem a portaria me ouve. O que fazer?',
        answer: 'O problema é mais amplo: pode ser o fone com defeito, o ramal desconectado ou a central sem alimentação. Comece verificando se o fone está bem encaixado e se a fonte está ligada. Verifique com um vizinho se o interfone dele funciona para isolar se é só no seu apartamento ou no prédio todo.',
      },
      {
        question: 'Quanto custa consertar um interfone que não toca?',
        answer: 'Depende da causa. Um reparo simples no aparelho (limpeza de contatos, troca de fone) pode custar a partir de R$ 100. Já a substituição da placa fonte da central, quando o problema é coletivo, tem custo médio mais elevado — em condomínios, reparos na central costumam ficar na faixa de R$ 1.000, podendo chegar a R$ 5.850 em casos de substituição de equipamentos. Os valores variam conforme o projeto.',
      },
      {
        question: 'O interfone de um apartamento específico não toca. O condomínio é responsável pelo conserto?',
        answer: 'Em geral, a central e a fiação comum são de responsabilidade do condomínio. Já o aparelho interno costuma ser de responsabilidade do morador. A fiação privativa pode ser de um ou de outro, dependendo da convenção do condomínio — o ideal é consultar o síndico antes de decidir quem paga.',
      },
    ],
    internalLink: {
      text: 'Seu interfone não está tocando ou precisa de manutenção na central?',
      url: '/servicos/interfonia/',
      linkText: 'Ver Interfonia',
    },
    whatsappMessage: 'Vim do blog e meu interfone não está tocando',
    ctaFinal: {
      title: 'Seu interfone não está tocando? Precisa de ajuda para identificar o problema?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de interfonia em Curitiba e Região Metropolitana, para moradores, síndicos e administradoras de condomínio.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'sistema-de-seguranca-parou-o-que-fazer',
    slug: 'sistema-de-seguranca-parou-o-que-fazer',
    title: 'Sistema de Segurança Parou: O Que Fazer e O Que Evitar',
    metaTitle: 'Sistema de Segurança Parou: O Que Fazer e O Que Evitar',
    metaDescription: 'Câmeras, alarme, portão e interfone pararam juntos? Veja o que desligar com segurança, o que não mexer de jeito nenhum e quando chamar o técnico.',
    h1: 'Todo o sistema de segurança parou: o que desligar, o que não mexer e quando chamar técnico',
    category: 'Manutenção',
    readTime: '9 min de leitura',
    publishedDate: '2026-09-22',
    updatedDate: '2026-11-10',
    summary: 'Quando câmeras, alarme, portão e interfone param ao mesmo tempo, a causa quase nunca é um defeito isolado em cada equipamento — geralmente é um ponto único de falha: a mesma alimentação elétrica, a mesma rede ou a mesma central de integração.',
    intro: 'Quando câmeras, alarme, portão eletrônico, interfone e controle de acesso param de funcionar simultaneamente, a causa quase nunca é um defeito isolado em cada equipamento. O que acontece, na prática, é que esses sistemas compartilham pontos em comum: a mesma alimentação elétrica, a mesma rede ou a mesma central de integração. Isso significa que o problema provavelmente está em um ponto único de falha — e boa parte da triagem inicial pode ser feita com segurança por você, desde que respeitando limites claros do que não se deve fazer.',
    sections: [
      {
        h2: 'Primeiro: o que fazer antes de qualquer coisa',
        content: (
          <div className="space-y-4">
            <p>Antes de tocar em qualquer equipamento, siga esta ordem de verificações — do mais simples e seguro ao mais complexo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Verifique se o problema é geral ou setorial</h3>
            <p>Pergunte a vizinhos, funcionários ou moradores: o sistema de outros imóveis ou áreas também parou? Se sim, a causa provavelmente é externa — queda de energia no bairro, manutenção da internet, ou problema na rede elétrica do condomínio. Se não, o problema está dentro do seu imóvel.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Verifique o disjuntor do sistema de segurança</h3>
            <p>A maioria dos sistemas tem um disjuntor dedicado no quadro de distribuição. Se ele desarmou, todos os equipamentos ligados a ele param ao mesmo tempo.</p>
            <p><strong className="text-white">O que fazer:</strong> localize o disjuntor e verifique se está na posição "ON". Se estiver desarmado, rearme uma única vez. Se desarmar de novo, não insista — indica curto-circuito ou sobrecarga que exige um eletricista ou técnico especializado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Verifique a alimentação dos equipamentos principais</h3>
            <p>Para cada equipamento, verifique se o LED de power está aceso:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">DVR/NVR:</strong> se o LED frontal estiver apagado, verifique a fonte e o cabo de força. Se as gravações pararem de aparecer sem energia visível, vale conferir também as <Link to="/blog/camera-fora-do-ar-causas-solucoes" className="text-white underline hover:text-slate-300">causas mais comuns de câmera fora do ar</Link>.</li>
              <li><strong className="text-white">Central de alarme:</strong> se o teclado estiver apagado, a central perdeu alimentação principal — pode estar operando só na bateria de backup, sem sinal de sensores sem fio. Se o alarme por acaso continuar <Link to="/blog/alarme-disparando-sozinho-causas-reduzir-falsos-alarmes" className="text-white underline hover:text-slate-300">disparando sozinho</Link> depois de normalizado, vale investigar à parte.</li>
              <li><strong className="text-white">Portão eletrônico:</strong> se o motor não responde e não há LED na central, a alimentação foi interrompida.</li>
              <li><strong className="text-white">Interfone/portaria:</strong> se o monitor ou fone não acende, verifique a fonte do aparelho.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">4. Verifique se há sinal de queimado ou dano visível</h3>
            <p>Cheiro de queimado, marcas escuras em tomadas, fontes deformadas ou cabos com isolamento derretido são sinais de alerta grave. Nesses casos, não ligue nada de volta e chame um profissional imediatamente — danos elétricos podem causar incêndio.</p>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por que é importante)',
        content: (
          <div className="space-y-4">
            <p>Em situações de urgência, a tentação de "mexer para ver se resolve" é grande — mas algumas ações podem piorar o problema, danificar equipamentos ou comprometer evidências de um evento real.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não abra o DVR/NVR nem remova a tampa</h3>
            <p>Não há peças reparáveis pelo usuário dentro do gravador, e abrir o equipamento anula a garantia. O interior retém carga elétrica mesmo após o desligamento — o risco de choque é real.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não desconecte o HD do DVR para "testar"</h3>
            <p>O disco rígido contém as gravações — evidências em caso de furto, invasão ou acidente. Remover, formatar ou conectar a outro computador pode alterar metadados, quebrar a cadeia de custódia e tornar as imagens inutilizáveis em um processo judicial.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não formate o HD nem reinicie o sistema repetidamente</h3>
            <p>Formatar apaga todas as gravações. Não importa se o sistema está lento ou travando — nunca formate como tentativa de solução. Reinícios repetidos podem corromper o sistema de arquivos do gravador.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não mexa na fiação elétrica além do disjuntor</h3>
            <p>Se o disjuntor rearmou e desarmou de novo, não fique rearmando — indica defeito que precisa ser diagnosticado com multímetro por um profissional.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não desmonte sensores, câmeras ou centrais</h3>
            <p>Sensores fazem parte de um sistema de zonas — mexer sem entender a programação da central pode desconfigurar todo o sistema, além de danificar placas e anular garantias.</p>
          </div>
        ),
      },
      {
        h2: 'Preservação de evidências: por que isso importa',
        content: (
          <div className="space-y-4">
            <p>Se o sistema parou após um evento real — furto, tentativa de invasão, acidente —, as gravações do DVR/NVR podem ser a única prova disponível. Nesse cenário, preservar as evidências é tão importante quanto reparar o sistema.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que fazer para preservar as gravações</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Não desligue o DVR/NVR.</strong> Enquanto ligado, ele continua gravando.</li>
              <li><strong className="text-white">Anote a data e a hora do evento.</strong> Essencial para localizar as gravações no HD.</li>
              <li><strong className="text-white">Não exporte nem copie arquivos sem orientação.</strong> Sem os procedimentos adequados (hash, cadeia de custódia), o valor probatório pode ser comprometido.</li>
              <li><strong className="text-white">Documente o estado do sistema.</strong> Fotos do DVR/NVR, conexões, LEDs e mensagens de erro ajudam o técnico e, em caso de perícia, comprovam o estado do equipamento.</li>
              <li><strong className="text-white">Não formate, não apague, não sobrescreva.</strong> Se precisar preservar um período específico, a configuração do DVR deve ser feita por um técnico.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A triagem inicial (disjuntor, LEDs, alimentação) pode ser feita por você. Mas há cenários em que a intervenção profissional é obrigatória:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>🚨 O disjuntor rearmou e desarmou novamente — curto-circuito ou sobrecarga.</li>
              <li>🚨 Há cheiro de queimado ou dano visível em fontes, tomadas, cabos ou equipamentos.</li>
              <li>🚨 O DVR/NVR liga mas não dá imagem em nenhum monitor.</li>
              <li>🚨 O sistema parou após queda de energia ou descarga elétrica (raio).</li>
              <li>🚨 O sistema parou após um evento real — além do reparo, é preciso preservar evidências.</li>
              <li>🚨 Vários equipamentos de sistemas diferentes pararam juntos e o disjuntor não resolveu.</li>
              <li>🚨 Você não se sente seguro para fazer as verificações.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que o técnico vai verificar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Medição de tensão na fonte e nos pontos de alimentação.</li>
              <li>Teste de continuidade nos cabos de rede e alimentação.</li>
              <li>Verificação do HD do DVR/NVR (saúde do disco, setores defeituosos, espaço disponível).</li>
              <li>Teste de firmware e possibilidade de recuperação sem perda de dados.</li>
              <li>Inspeção da central de alarme — bateria de backup, fusíveis, zonas.</li>
              <li>Verificação da integração entre sistemas, se houver automação centralizada.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. Se o problema persistir mesmo após a triagem, um <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção preventiva</Link> reduz a chance desse tipo de parada acontecer de novo.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Quando todo o sistema de segurança para de funcionar ao mesmo tempo, a reação mais comum é o desespero — mas a abordagem correta é metódica. Verifique o disjuntor, confira os LEDs, identifique se o problema é geral ou setorial. O que não fazer é igualmente importante: não abra o DVR, não remova o HD, não formate nada, não fique rearmando disjuntor que desarma repetidamente. Se houve um evento real, preserve as evidências. Se a triagem inicial não resolveu, ou há sinal de dano elétrico, a intervenção de um técnico especializado é o caminho mais seguro.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Todo o sistema parou de uma vez. É sinal de sabotagem?',
        answer: 'Não necessariamente. Na grande maioria dos casos, a causa é elétrica (disjuntor, fonte, queda de energia) ou de rede (roteador, switch). Sabotagem é rara, mas se você suspeita — especialmente se o sistema parou logo após um evento ou tentativa de invasão —, preserve as evidências e chame a polícia antes de mexer em qualquer equipamento.',
      },
      {
        question: 'Posso simplesmente desligar tudo e ligar de novo?',
        answer: 'Não recomendamos. Um "reset geral" pode resolver travamentos simples, mas também pode interromper gravações não salvas, apagar configurações do DVR/NVR, reiniciar a central de alarme e perder a programação de zonas, ou piorar um problema de HD que já estava em falha. Verifique o disjuntor e os LEDs primeiro — o reset geral só deve ser feito com orientação de um técnico.',
      },
      {
        question: 'O DVR está ligado (LED aceso) mas não aparece imagem. O que pode ser?',
        answer: 'As causas mais comuns são: cabo de vídeo solto ou com defeito, monitor desligado ou na entrada errada, saída de vídeo configurada incorretamente, ou falha na placa de vídeo do gravador. Não abra o DVR para verificar — teste primeiro o cabo e o monitor.',
      },
      {
        question: 'O alarme parou de funcionar junto com as câmeras. Isso é normal?',
        answer: 'Sim, se os dois sistemas compartilham a mesma alimentação ou rede — é comum o DVR/NVR e a central de alarme serem alimentados pelo mesmo circuito ou conectados ao mesmo switch. Se o disjuntor desse circuito desarmar, ambos param juntos. A solução é verificar o disjuntor e, se persistir, avaliar a separação dos circuitos.',
      },
      {
        question: 'Quanto tempo o sistema pode ficar parado sem perder gravações?',
        answer: 'Depende da falha. Se o DVR/NVR está desligado, ele para de gravar e não há registro do período fora do ar. Se está ligado mas as câmeras estão offline, o DVR pode continuar gravando os canais que ainda funcionam. Em qualquer caso, o período sem gravação é uma lacuna que não pode ser recuperada depois.',
      },
    ],
    internalLink: {
      text: 'Seu sistema de segurança parou e você precisa de diagnóstico urgente?',
      url: '/servicos/manutencao/',
      linkText: 'Ver Manutenção de Sistemas',
    },
    whatsappMessage: 'Vim do blog e meu sistema de segurança parou',
    ctaFinal: {
      title: 'Todo o sistema de segurança parou? Precisa de diagnóstico técnico urgente?',
      text: 'A Intelsecsul atende chamados de diagnóstico e manutenção de sistemas de segurança em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'porta-automatica-nao-abre-causas-sensor-alimentacao-mecanismo',
    slug: 'porta-automatica-nao-abre-causas-sensor-alimentacao-mecanismo',
    title: 'Porta Automática Não Abre: Sensor, Energia ou Mecanismo?',
    metaTitle: 'Porta Automática Não Abre: Sensor, Energia ou Mecanismo?',
    metaDescription: 'Porta automática não abre? Veja as causas (sensor sujo ou desalinhado, falta de energia e mecanismo) e quando a manutenção é urgente por risco de esmagamento.',
    h1: 'Porta automática não abre: causas do sensor, alimentação e mecanismo',
    category: 'Portas Automáticas',
    readTime: '10 min de leitura',
    publishedDate: '2026-09-22',
    updatedDate: '2026-11-10',
    summary: 'Quando uma porta automática não abre, o problema está quase sempre em um de três sistemas: o sensor de ativação, a alimentação elétrica ou o mecanismo (trilhos, correia, rolamentos e motor). Parte da triagem pode ser feita com segurança, mas qualquer intervenção além da verificação visual exige um técnico, por risco real de esmagamento.',
    intro: 'Quando uma porta automática não abre, o problema está quase sempre em um de três sistemas: o sensor de ativação (que detecta a aproximação de pessoas), a alimentação elétrica (que fornece energia ao motor e à central) ou o mecanismo (trilhos, correia, rolamentos e motor). A boa notícia é que parte da triagem inicial pode ser feita com segurança por você, sem abrir o equipamento. A má notícia é que portas automáticas envolvem risco real de esmagamento — e qualquer intervenção que ultrapasse a verificação visual exige um técnico especializado, tanto por segurança quanto por conformidade com as normas vigentes.',
    sections: [
      {
        h2: 'Antes de tudo: triagem segura em 3 passos',
        content: (
          <div className="space-y-4">
            <p>Antes de investigar causas específicas, faça estas três verificações — todas seguras, sem abrir equipamentos.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Verifique o interruptor de programa (seletor de funções)</h3>
            <p>Muitas portas têm um seletor de programas com modos como Automático, Aberto, Fechado, Noturno e OFF. Se estiver em OFF ou Fechado, a porta não vai abrir por mais que o sensor detecte movimento — e isso não é um defeito.</p>
            <p><strong className="text-white">O que fazer:</strong> localize o seletor e confirme se está em Automático ou Aberto. Se não souber qual posição é a correta, não force a chave — chame um técnico.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Verifique se há obstáculo na área de detecção do sensor</h3>
            <p>O sensor pode estar interpretando um objeto fixo — vaso, display, placa, tapete — como obstáculo permanente, mantendo a porta fechada por segurança.</p>
            <p><strong className="text-white">O que fazer:</strong> remova temporariamente qualquer objeto na área de detecção (1 a 2 metros na frente da porta) e observe se ela volta a abrir. Se sim, reposicione o objeto para fora da zona.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Verifique se há energia no sistema</h3>
            <p>Se o display estiver apagado, o LED do sensor não acender e a porta não reagir a nenhum comando, verifique o disjuntor dedicado no quadro elétrico. Se estiver desarmado, rearme uma única vez. Se desarmar de novo, não insista — indica curto-circuito ou sobrecarga, e a intervenção de um eletricista é obrigatória.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Sensor de ativação com problema',
        content: (
          <div className="space-y-4">
            <p>O sensor de ativação é o componente que "vê" a aproximação de pessoas e envia o comando de abertura. Quando falha, a porta fica fechada mesmo com movimento na frente — ou abre e fecha de forma intermitente.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de problema no sensor</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>A porta não abre quando alguém se aproxima, mas abre pelo botão de emergência ou comando manual.</li>
              <li>A porta abre e fecha sozinha, sem ninguém na frente.</li>
              <li>O LED do sensor não acende quando alguém passa pela zona de detecção.</li>
              <li>A porta abre apenas uma fresta e para, mesmo com pessoas na frente.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Causas mais comuns no sensor</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Sensor sujo ou com gotas de água.</strong> Poeira e resíduos na lente impedem a detecção correta — comum em entradas comerciais e ambientes externos.</li>
              <li><strong className="text-white">Sensor desalinhado.</strong> Uma pancada, limpeza brusca ou desgaste do suporte pode desalinhar a zona de detecção.</li>
              <li><strong className="text-white">Reflexos e interferências.</strong> Pisos refletores, superfícies espelhadas e correntes de ar podem criar falsas detecções ou bloquear a real.</li>
              <li><strong className="text-white">Sensibilidade desregulada.</strong> Muito baixa não detecta pessoas; muito alta detecta movimento do lado de fora e abre sem necessidade.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer (e o que não pode)</h3>
            <p><strong className="text-white">Pode fazer:</strong> limpar a lente com pano seco e macio — nunca álcool, thinner ou produtos abrasivos. Verificar visualmente se o sensor está apontado para a área correta. Remover objetos da zona de detecção.</p>
            <p><strong className="text-white">Não pode fazer:</strong> abrir o sensor, alterar a sensibilidade, mudar o angle ou a profundidade da zona de detecção, ou mexer nos dip switches internos — esses ajustes podem comprometer a segurança anti-esmagamento se feitos incorretamente.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Falha na alimentação elétrica',
        content: (
          <div className="space-y-4">
            <p>A porta depende de energia para alimentar o motor, a central de controle e os sensores. Problemas de alimentação deixam a porta completamente inoperante.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de problema na alimentação</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Display do operador apagado e porta sem nenhuma reação.</li>
              <li>Porta funcionando com bateria de reserva — movimento mais lento, LED aceso só durante o ciclo.</li>
              <li>Fusível queimado na fonte ou no quadro de distribuição.</li>
              <li>Tomada sem energia ou disjuntor desarmado.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Causas mais comuns na alimentação</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Disjuntor desarmado ou fusível queimado.</strong> Se o disjuntor rearmar e desarmar de novo, há um defeito no circuito que exige diagnóstico profissional.</li>
              <li><strong className="text-white">Queda de energia.</strong> A porta pode manter-se fechada ou operar com bateria de reserva por tempo limitado; se a bateria estiver descarregada, pode não retomar o funcionamento normal.</li>
              <li><strong className="text-white">Fonte de alimentação com defeito.</strong> Pode queimar após surtos elétricos ou desgaste natural — quando queima, o sistema todo para, não só o motor.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer</h3>
            <p><strong className="text-white">Pode fazer:</strong> verificar se o disjuntor está em "ON" e rearmar uma única vez se estiver desarmado. Confirmar visualmente se a tomada do operador está energizada.</p>
            <p><strong className="text-white">Não pode fazer:</strong> abrir a fonte de alimentação, trocar fusíveis internos sem conhecer a especificação, ou insistir no rearme repetido do disjuntor — isso pode causar dano elétrico ou incêndio.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Problema no mecanismo',
        content: (
          <div className="space-y-4">
            <p>Se o sensor está funcionando e a alimentação está presente, mas a porta continua sem abrir, o problema pode estar no mecanismo: trilhos, correia, rolamentos, motor ou sistema de travamento.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de problema no mecanismo</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O motor faz ruído mas a porta não se move — a transmissão não está transferindo o movimento.</li>
              <li>A porta abre apenas parcialmente e trava no meio do curso.</li>
              <li>A porta está pesada e exige esforço manual para abrir.</li>
              <li>Ruído excessivo durante a operação (rangido, estalo, batida).</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Causas mais comuns no mecanismo</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Sujeira no trilho inferior.</strong> Poeira, areia e resíduos aumentam o atrito e podem travar a porta — recorrente em portas externas.</li>
              <li><strong className="text-white">Correia frouxa ou rompida.</strong> O motor "roda no vazio": você ouve o motor funcionando, mas a porta não se move.</li>
              <li><strong className="text-white">Rolamentos desgastados.</strong> Aumentam o atrito e fazem a porta travar ou se mover de forma irregular.</li>
              <li><strong className="text-white">Bloqueio mecânico ativado.</strong> Uma trava elétrica (magnética) ou mecânica (pino) pode estar acionada, impedindo a abertura.</li>
              <li><strong className="text-white">Objeto entalado sob a porta.</strong> Pedras ou detritos podem ficar presos entre a folha e o piso.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer</h3>
            <p><strong className="text-white">Pode fazer:</strong> remover sujeira visível do trilho inferior com escova macia ou aspirador. Verificar objetos entalados sob a folha. Observar se o motor faz ruído ao receber o comando.</p>
            <p><strong className="text-white">Não pode fazer:</strong> forçar a porta manualmente quando travada, abrir o operador, ajustar a correia ou lubrificar componentes internos — qualquer intervenção no mecanismo exige desligamento seguro e conhecimento técnico.</p>
          </div>
        ),
      },
      {
        h2: '⚠️ Quando parar imediatamente e chamar técnico',
        content: (
          <div className="space-y-4">
            <p>Portas automáticas envolvem risco de esmagamento, impacto e corte — especialmente em portas de correr motorizadas. A norma europeia EN 16005 exige dispositivos de proteção contra esmagamento, impacto e cisalhamento em portas automáticas de pedestres. No Brasil, a NBR 9050:2020 exige dispositivo de segurança que impeça o fechamento sobre pessoas.</p>
            <p className="font-bold text-white">Pare imediatamente e chame um técnico se:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>A porta fechou sobre uma pessoa, animal ou objeto — mesmo sem lesão, indica falha no sistema anti-esmagamento.</li>
              <li>O sensor de segurança (cortina infravermelha) não está funcionando.</li>
              <li>A porta abre e fecha repetidamente sem comando.</li>
              <li>Há ruído de peça solta ou batida metálica dentro do operador.</li>
              <li>A porta não reverte ao encontrar obstáculo — a reversão é obrigatória por norma.</li>
              <li>Há cheiro de queimado ou dano visível em componentes elétricos.</li>
              <li>O disjuntor rearmou e desarmou novamente.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de portas automáticas em Curitiba e Região Metropolitana, priorizando situações que envolvam falha de segurança. Esse tipo de risco vale ainda mais atenção se o seu sistema de segurança como um todo já apresentou <Link to="/blog/sistema-de-seguranca-parou-o-que-fazer" className="text-white underline hover:text-slate-300">outras paradas inesperadas</Link> — pode ser sinal de que uma revisão geral está atrasada.</p>
          </div>
        ),
      },
      {
        h2: 'Manutenção preventiva: a melhor forma de evitar a porta travada',
        content: (
          <div className="space-y-4">
            <p>A maioria dos problemas que levam uma porta a não abrir pode ser prevenida com manutenção preventiva regular. A recomendação técnica é realizar manutenção a cada 3 a 6 meses, dependendo do volume de uso — ambientes de grande fluxo (shoppings, hospitais, supermercados) exigem revisões mais frequentes.</p>
            <p className="font-bold text-white">A manutenção preventiva inclui:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Limpeza e ajuste dos sensores de ativação e de segurança.</li>
              <li>Limpeza e lubrificação do trilho superior e inferior.</li>
              <li>Verificação da tensão da correia e dos rolamentos.</li>
              <li>Teste do sistema anti-esmagamento e da função de reversão.</li>
              <li>Inspeção elétrica da fonte, cabeamento e fusíveis.</li>
              <li>Verificação da bateria de reserva (se aplicável).</li>
            </ul>
            <p>Portas automáticas instaladas em Curitiba e Região Metropolitana que operam sem manutenção preventiva têm risco significativamente maior de falhas inesperadas — e, mais grave, de falhas nos dispositivos de segurança.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Porta automática que não abre tem, na grande maioria dos casos, uma causa identificável em um dos três sistemas: sensor, alimentação ou mecanismo. A triagem segura — verificar o seletor de programa, remover obstáculos e checar a alimentação — resolve parte dos casos sem custo e sem risco. Mas portas automáticas não são portões residenciais: o risco de esmagamento é real, a legislação é específica, e qualquer intervenção além da limpeza externa exige um técnico qualificado. Se a triagem inicial não resolveu, a Intelsecsul realiza diagnóstico e manutenção de portas automáticas em Curitiba e Região Metropolitana, priorizando casos que envolvam falha de segurança.',
      },
    ],
    relatedQuestions: [
      {
        question: 'A porta automática não abre nem com o botão de emergência. O que pode ser?',
        answer: 'Se a porta não responde a nenhum comando, o problema provavelmente está na alimentação elétrica ou na central de controle. Verifique o disjuntor e o display do operador. Se o display estiver apagado, está sem energia; se estiver aceso mas a porta não reage, pode ser falha na placa ou no motor. Não abra o operador — chame um técnico.',
      },
      {
        question: 'Limpei o sensor e a porta continua não abrindo. O que mais pode ser?',
        answer: 'As causas mais prováveis são: sensor desalinhado, sensibilidade desregulada, interferência de reflexo (piso brilhante, superfície espelhada) ou falha no próprio sensor. Ajustes de ângulo e sensibilidade podem ser feitos pelo técnico na visita; substituição do sensor exige peça nova.',
      },
      {
        question: 'Porta automática abre sozinha, sem ninguém na frente. É perigoso?',
        answer: 'Sim, é um comportamento de risco. Pode indicar sensor com sensibilidade excessiva, interferência eletromagnética ou falha na central. Pode causar acidentes se abrir no momento em que alguém está passando. O ideal é um técnico reduzir a sensibilidade ou reposicionar a zona de detecção com segurança.',
      },
      {
        question: 'Quanto custa consertar uma porta automática que não abre?',
        answer: 'Depende da causa. Problemas simples (sensor sujo, trilho obstruído, seletor em OFF) podem ser resolvidos em uma visita de manutenção preventiva. Problemas de alimentação e de mecanismo variam conforme a peça — problemas na central ou no motor costumam ser os mais caros. O diagnóstico técnico no local evita trocas desnecessárias.',
      },
      {
        question: 'Porta automática funciona durante falta de energia?',
        answer: 'Depende do modelo. A maioria mantém a porta fechada e trancada durante a falta de energia, ou opera com bateria de reserva por tempo limitado. A NBR 9050 exige que portas de rota de saída com abertura automática tenham sistema antipânico para abertura manual em caso de falta de energia.',
      },
    ],
    internalLink: {
      text: 'Sua porta automática precisa de diagnóstico ou manutenção técnica?',
      url: '/servicos/portas-automaticas/',
      linkText: 'Ver Portas Automáticas',
    },
    whatsappMessage: 'Vim do blog e minha porta automática não está abrindo',
    ctaFinal: {
      title: 'Sua porta automática não está abrindo? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de portas automáticas em Curitiba e Região Metropolitana, com avaliação técnica no local, priorizando casos que envolvam falha de segurança.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'quantas-cameras-de-seguranca-preciso-para-minha-casa',
    slug: 'quantas-cameras-de-seguranca-preciso-para-minha-casa',
    title: 'Quantas Câmeras de Segurança Preciso para Minha Casa?',
    metaTitle: 'Quantas Câmeras de Segurança Preciso para Minha Casa?',
    metaDescription: 'Quantas câmeras de segurança sua casa precisa? Veja a regra prática por tipo de imóvel, os pontos de cobertura essenciais e como calcular sem gastar a mais.',
    h1: 'Quantas câmeras de segurança preciso para minha casa? Veja como calcular',
    category: 'Câmeras de Segurança',
    readTime: '10 min de leitura',
    publishedDate: '2026-09-28',
    updatedDate: '2026-11-14',
    summary: 'A resposta não está nos metros quadrados da casa, mas na contagem de pontos de acesso e ângulos cegos. Casas térreas simples ficam bem com 3 a 4 câmeras; sobrados, com 5 a 6; condomínios, com 8 a 16 ou mais.',
    intro: 'Quase todo mundo começa pelo caminho inverso: "minha casa tem 150 m², quantas câmeras preciso?". Mas câmera de segurança não cobre metros quadrados — ela cobre pontos de vulnerabilidade. A pergunta certa não é "quantas câmeras", e sim "onde preciso de visão". Cobrir bem com 4 câmeras certas vale mais do que 8 mal posicionadas apontando para o mesmo lugar.',
    sections: [
      {
        h2: 'Por que "quantas câmeras" é a pergunta errada?',
        content: (
          <div className="space-y-4">
            <p>Duas casas do mesmo tamanho podem precisar de números completamente diferentes, dependendo de quantos acessos e ângulos cegos cada uma tem.</p>
            <p>Pense como um instalador: o objetivo é não deixar nenhum acesso sem cobertura e nenhum canto cego onde alguém possa se aproximar sem aparecer. O número de câmeras é simplesmente a soma desses pontos, depois de eliminar sobreposições desnecessárias.</p>
            <p>Este guia ajuda você a calcular o número certo para o seu caso — seja para compra de um sistema CFTV ou para aluguel de câmeras — sem gastar demais nem ficar desprotegido. Se você mora em Curitiba ou Região Metropolitana, a Intelsecsul ajuda a definir essa quantidade a partir do diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
      {
        h2: 'Regra prática: quantas câmeras para cada tipo de casa',
        content: (
          <div className="space-y-4">
            <p>Antes de entrar no detalhamento, uma referência rápida baseada em projetos residenciais reais:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tipo de imóvel</th>
                    <th className="text-left p-3 text-white font-bold">Quantidade típica</th>
                    <th className="text-left p-3 text-white font-bold">Pontos cobertos</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Casa térrea simples (até 2 dormitórios)</td><td className="p-3">3 a 4 câmeras</td><td className="p-3">Portão, garagem, fundos, área de serviço</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Casa térrea média (3 dormitórios, lateral)</td><td className="p-3">4 a 6 câmeras</td><td className="p-3">Portão, garagem, laterais, fundos, área de serviço</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Sobrado (2 pavimentos)</td><td className="p-3">5 a 6 câmeras</td><td className="p-3">Entrada, garagem, laterais externas, fundos + 1 externa no pavimento superior</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Casa grande com muro extenso</td><td className="p-3">6 a 8 câmeras</td><td className="p-3">Perímetro completo, acessos secundários, corredor lateral</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Condomínio residencial (áreas comuns)</td><td className="p-3">8 a 16+ câmeras</td><td className="p-3">Portaria, garagens, áreas de lazer, circulação, perimetral</td></tr>
                </tbody>
              </table>
            </div>
            <p>Esses números são referências de partida, não regras fixas. A maioria das casas fica bem atendida com 3 a 6 câmeras. O que define o número exato é a contagem de pontos de acesso e ângulos cegos do seu imóvel.</p>
          </div>
        ),
      },
      {
        h2: 'O cálculo que realmente importa: conte os pontos, não os metros',
        content: (
          <div className="space-y-4">
            <p>Em vez de chutar um número, faça uma volta no imóvel e anote cada ponto por onde alguém poderia entrar ou se esconder. A lista abaixo está em ordem de prioridade.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Pontos prioritários (toda casa precisa cobrir)</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Portão e entrada principal.</strong> O ponto número um — por onde a maioria das abordagens acontece. Uma câmera aqui é indispensável.</li>
              <li><strong className="text-white">Garagem.</strong> Protege o carro e costuma ser um segundo acesso à casa.</li>
              <li><strong className="text-white">Quintal e laterais (ângulos cegos).</strong> Os cantos que não se veem da rua são os preferidos de quem tenta pular o muro.</li>
              <li><strong className="text-white">Área de serviço.</strong> Ponto clássico de invasão — isolada, pouco visível e com acesso fácil.</li>
              <li><strong className="text-white">Porta dos fundos.</strong> Segunda via de entrada que muita gente esquece de cobrir.</li>
            </ol>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Pontos complementares (para imóveis maiores ou orçamento mais alto)</h3>
            <ol className="space-y-2 list-decimal list-inside" start={6}>
              <li><strong className="text-white">Corredor lateral.</strong> Em casas maiores, o caminho estreito entre a casa e o muro merece uma câmera dedicada.</li>
              <li><strong className="text-white">Área social interna (opcional).</strong> Para acompanhar o interior, pets ou uma área de valor.</li>
              <li><strong className="text-white">Perímetro adicional.</strong> Em terrenos grandes ou esquinas, pode ser necessário mais de um ponto para cobrir todo o muro.</li>
            </ol>
          </div>
        ),
      },
      {
        h2: 'Exemplos práticos: casa térrea, sobrado e condomínio',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Casa térrea simples — 3 a 4 câmeras</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Câmera 1: portão de entrada</li>
              <li>Câmera 2: garagem</li>
              <li>Câmera 3: área de serviço / porta dos fundos</li>
              <li>Câmera 4 (opcional): quintal ou lateral, se houver ângulo cego</li>
            </ul>
            <p><strong className="text-white">Por que funciona:</strong> cobre os quatro acessos principais de uma casa térrea. Se não há corredor lateral nem quintal amplo, 3 câmeras podem ser suficientes.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Sobrado — 5 a 6 câmeras</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Câmera 1: portão de entrada (térreo)</li>
              <li>Câmera 2: garagem (térreo)</li>
              <li>Câmera 3: lateral externa</li>
              <li>Câmera 4: fundos / área de serviço</li>
              <li>Câmera 5: externa no pavimento superior</li>
              <li>Câmera 6 (opcional): escada interna ou hall de entrada</li>
            </ul>
            <p><strong className="text-white">Por que funciona:</strong> o perímetro externo é maior e a visão do térreo não cobre ângulos superiores. Uma câmera no pavimento superior amplia a cobertura sem precisar de muitas no térreo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Condomínio residencial — 8 a 16+ câmeras</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Portaria e guarita (2 a 3 câmeras)</li>
              <li>Garagens e acesso de veículos (2 a 4 câmeras)</li>
              <li>Áreas de lazer — piscina, salão, playground (2 a 3 câmeras)</li>
              <li>Circulação de pedestres e corredores (1 a 2 câmeras)</li>
              <li>Perimetral e muros externos (2 a 4 câmeras)</li>
            </ul>
            <p><strong className="text-white">Por que funciona:</strong> condomínios têm múltiplas áreas comuns que precisam de cobertura. O número final depende do tamanho, do número de blocos e da extensão do perímetro — pode facilmente passar de 16 câmeras.</p>
          </div>
        ),
      },
      {
        h2: 'Compra ou aluguel: como o cálculo muda',
        content: (
          <div className="space-y-4">
            <p>O número de câmeras necessárias é o mesmo, independentemente de você comprar ou alugar o sistema. O que muda é o modelo de investimento:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Aspecto</th>
                    <th className="text-left p-3 text-white font-bold">Compra (CFTV próprio)</th>
                    <th className="text-left p-3 text-white font-bold">Aluguel de câmeras</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Investimento inicial</td><td className="p-3">Alto (equipamentos + instalação)</td><td className="p-3">Baixo ou zero (mensalidade)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo mensal</td><td className="p-3">Manutenção (se contratada)</td><td className="p-3">Fixo, incluso equipamento e manutenção</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Ideal para</td><td className="p-3">Quem quer patrimônio e não se importa com custo inicial</td><td className="p-3">Quem quer previsibilidade e não quer imobilizar capital</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Responsabilidade do proprietário</td><td className="p-3">Inclusa no contrato de aluguel</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Upgrade futuro</td><td className="p-3">Custo adicional para trocar equipamentos</td><td className="p-3">Possível trocar conforme necessidade</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em Curitiba, a instalação de câmeras CFTV varia entre R$ 180 e R$ 585 por ponto (mão de obra), e kits residenciais com 4 câmeras e DVR ficam entre R$ 1.200 e R$ 3.250. Esses valores são referências e variam conforme o projeto. Já o <Link to="/servicos/aluguel-de-cameras-de-seguranca" className="text-white underline hover:text-slate-300">aluguel</Link> começa em R$ 249 por mês por ponto de câmera IP, com instalação e manutenção preventiva e corretiva incluídas, sem desembolso inicial. O valor final depende do prazo do contrato.</p>
            <p>A Intelsecsul trabalha com <Link to="/servicos/cameras-de-seguranca" className="text-white underline hover:text-slate-300">venda</Link> e aluguel de câmeras de segurança. Na visita técnica, avaliamos o seu imóvel, calculamos a quantidade ideal de pontos e apresentamos as duas opções para você decidir qual faz mais sentido para o seu perfil.</p>
          </div>
        ),
      },
      {
        h2: 'Erros comuns ao calcular a quantidade de câmeras',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Comprar pelo preço do kit, não pela necessidade</h3>
            <p>Kits prontos de 4 câmeras são atraentes pelo preço, mas podem deixar ângulos cegos críticos sem cobertura. O kit certo é o que atende ao seu imóvel — não o que está em promoção.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Espalhar câmeras sem critério</h3>
            <p>Mais câmeras não significa mais segurança. Câmeras mal posicionadas, apontando para o mesmo lugar ou cobrindo áreas irrelevantes, geram mais imagens para revisar e menos resultado prático.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Esquecer a altura e o ângulo de instalação</h3>
            <p>A altura ideal é entre 2,5 m e 3 m do chão, com a câmera angulada para baixo. Acima disso, a imagem captura apenas o topo da cabeça — péssimo para reconhecimento facial.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Ignorar a LGPD e a privacidade do vizinho</h3>
            <p>No Brasil, gravar imagens de vias públicas é permitido, mas filmar quintal ou janelas de vizinhos pode gerar problemas legais. Configure máscaras de privacidade no DVR e evite apontar câmeras para dentro de propriedades alheias.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um profissional para o projeto',
        content: (
          <div className="space-y-4">
            <p>Embora a contagem de pontos possa ser feita por você, o projeto CFTV envolve decisões técnicas que impactam diretamente a qualidade final:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Passagem de cabeamento</strong> — em casas prontas, o caminho do cabo define onde as câmeras podem ser instaladas.</li>
              <li><strong className="text-white">Posicionamento e ângulo</strong> — uma câmera 30 cm mais alta ou mais baixa pode mudar completamente a qualidade da imagem.</li>
              <li><strong className="text-white">Configuração do DVR/NVR</strong> — resolução, taxa de quadros, detecção de movimento e máscaras de privacidade.</li>
              <li><strong className="text-white">Acesso remoto seguro</strong> — senha forte e rede segura para evitar invasões ao sistema.</li>
              <li><strong className="text-white">Integração com outros sistemas</strong> — alarme, portão eletrônico, controle de acesso.</li>
            </ul>
            <p>A Intelsecsul realiza projetos de CFTV residencial em Curitiba e Região Metropolitana, começando pelo diagnóstico gratuito pelo WhatsApp. Se depois de instalado o sistema apresentar problemas, vale conferir também as <Link to="/blog/camera-fora-do-ar-causas-solucoes" className="text-white underline hover:text-slate-300">causas mais comuns de câmera fora do ar</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Quantas câmeras de segurança você precisa? A resposta não está nos metros quadrados da casa, mas na contagem de pontos de acesso e ângulos cegos. Portão, garagem, laterais, área de serviço e fundos são os pontos prioritários. Casas térreas simples ficam bem com 3 a 4 câmeras; sobrados, com 5 a 6; condomínios, com 8 a 16 ou mais. O cálculo certo evita os dois extremos: comprar menos do que o necessário e ficar com pontos cegos críticos, ou comprar mais do que o necessário e gastar à toa. E tanto para compra quanto para aluguel, o número de câmeras é o mesmo — o que muda é o modelo de investimento.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Quantas câmeras preciso para uma casa de 3 dormitórios?',
        answer: 'Para uma casa térrea de 3 dormitórios, a faixa típica é de 4 a 6 câmeras, cobrindo portão, garagem, laterais, fundos e área de serviço. Se a casa tiver corredor lateral e quintal amplo, 6 câmeras garantem cobertura completa. Se for um sobrado, considere uma câmera adicional no pavimento superior.',
      },
      {
        question: 'Posso começar com 2 câmeras e ampliar depois?',
        answer: 'Sim, desde que o DVR/NVR escolhido tenha canais livres para expansão. Um gravador de 8 canais permite começar com 2 ou 3 câmeras e adicionar mais conforme necessidade. No aluguel, a expansão também é possível, geralmente com ajuste no valor mensal.',
      },
      {
        question: 'Quantas câmeras preciso para cobrir o perímetro da casa?',
        answer: 'O cálculo é: 1 câmera a cada 8 a 12 metros de muro, dependendo da largura da lente e dos obstáculos visuais. Em terrenos com esquina ou muro muito extenso, podem ser necessárias 2 câmeras apenas para a frente.',
      },
      {
        question: 'Câmera Wi-Fi ou com fio: qual escolher para a quantidade que preciso?',
        answer: 'Para 1 a 3 pontos, câmeras Wi-Fi resolvem — especialmente em imóveis alugados onde não se pode fazer obra. Para 4 ou mais câmeras, o sistema com fio é mais estável e mais barato por câmera. Veja mais detalhes no nosso comparativo de câmera com fio ou Wi-Fi.',
      },
      {
        question: 'Vale a pena contratar um projeto de CFTV ou comprar um kit pronto?',
        answer: 'Se o seu imóvel tem particularidades (esquina, muro alto, múltiplos acessos, garagem para dois carros), um projeto personalizado evita comprar câmeras em excesso ou deixar pontos cegos. Se o imóvel é simples e bem padronizado, um kit pode atender — desde que você faça a contagem de pontos antes de comprar.',
      },
    ],
    internalLink: {
      text: 'Quer saber exatamente quantas câmeras sua casa precisa?',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver Aluguel de Câmeras',
    },
    whatsappMessage: 'Vim do blog e quero saber quantas câmeras preciso',
    ctaFinal: {
      title: 'Quer saber exatamente quantas câmeras sua casa precisa?',
      text: 'Comece pelo diagnóstico gratuito pelo WhatsApp. Mapeamos os pontos de vulnerabilidade, definimos a quantidade ideal de câmeras e apresentamos as opções de compra e aluguel para o seu caso.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'portao-eletronico-faz-barulho-ajuste-ou-defeito',
    slug: 'portao-eletronico-faz-barulho-ajuste-ou-defeito',
    title: 'Portão Eletrônico Fazendo Barulho: Ajuste ou Defeito?',
    metaTitle: 'Portão Eletrônico Fazendo Barulho: Ajuste ou Defeito?',
    metaDescription: 'Portão eletrônico fazendo barulho? Veja como separar ruído normal de defeito, achar a origem (trilho, rolamento, esforço do motor) e quando chamar o técnico.',
    h1: 'Portão eletrônico faz barulho: quando é ajuste e quando é defeito',
    category: 'Portão Eletrônico',
    readTime: '10 min de leitura',
    publishedDate: '2026-09-28',
    updatedDate: '2026-11-14',
    summary: 'Ruído normal é constante e moderado. Quando o som muda, aumenta ou aparece um ruído novo, o portão está comunicando algo. Rangido geralmente é falta de lubrificação; estalo seco é peça desgastada; ronco forte é esforço excessivo; zumbido agudo é problema interno no motor.',
    intro: 'Todo portão eletrônico (ou portão automático) faz algum ruído ao operar — o som do motor, o deslizamento da cremalheira, o encaixe do fim de curso. Ruído normal é constante, moderado e sem variações bruscas. Quando o som muda, aumenta de intensidade ou aparece um ruído novo, o portão está comunicando alguma coisa. Na maioria dos casos, um barulho anormal tem origem em um desajuste mecânico ou de infraestrutura — não em um defeito no motor. O trilho desnivelado, por exemplo, é apontado por instaladores com mais de 20 anos de experiência como a principal causa de sobrecarga e queima de motores: segundo um serralheiro entrevistado pelo Olhar Digital, 7 em cada 10 motores queimam pelo mesmo erro de nivelamento do trilho.',
    sections: [
      {
        h2: 'Antes de tudo: como é o som normal do seu portão?',
        content: (
          <div className="space-y-4">
            <p>O ruído saudável de um portão eletrônico é baixo, contínuo e previsível. Em modelos deslizantes, é o som do motor mais o deslizar suave das roldanas no trilho. Em basculantes, é o motor e a corrente ou correia trabalhando sem estalos. Em dias frios, é normal o motor operar um pouco mais "áspero" no primeiro ciclo — isso não é defeito.</p>
            <div>
              <p className="font-bold text-white mb-2">Ruído normal:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Constante durante todo o percurso de abertura e fechamento.</li>
                <li>Sem variações bruscas de intensidade ou tom.</li>
                <li>Sem estalos, raspagens ou rangidos metálicos.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">Ruído crítico:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Aparece ou aumenta progressivamente.</li>
                <li>Varia de tom ou intensidade durante o percurso.</li>
                <li>Acompanha trancos, lentidão ou paradas no meio do caminho.</li>
                <li>Vem acompanhado de cheiro de queimado, vibração excessiva ou superaquecimento do motor.</li>
              </ul>
            </div>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico: que tipo de barulho seu portão está fazendo?',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Tipo de ruído</th>
                  <th className="text-left p-3 text-white font-bold">Causa mais provável</th>
                  <th className="text-left p-3 text-white font-bold">Onde está o problema</th>
                  <th className="text-left p-3 text-white font-bold">Nível de urgência</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Rangido metálico contínuo</td><td className="p-3">Falta de lubrificação no trilho, cremalheira ou roldanas</td><td className="p-3">Trilho / roldanas</td><td className="p-3">Ajuste — manutenção preventiva</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Raspagem de ferro</td><td className="p-3">Roldanas ou rolamentos desgastados, trilho sujo</td><td className="p-3">Trilho / roldanas</td><td className="p-3">Ajuste/peça — avaliação técnica</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Estalo seco (Tec-Tec)</td><td className="p-3">Roldanas quadradas (desgaste), cabo de aço desfiando</td><td className="p-3">Trilho / cabo</td><td className="p-3">Defeito — requer substituição</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Ronco forte no motor</td><td className="p-3">Esforço excessivo, portão desbalanceado ou trilho desnivelado</td><td className="p-3">Motor / infraestrutura</td><td className="p-3">Defeito — risco de queima do motor</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Zumbido agudo ou vibração persistente</td><td className="p-3">Rolamentos internos do motor com desgaste</td><td className="p-3">Motor (caixa de engrenagens)</td><td className="p-3">Defeito — requer técnico</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Golpes secos (batida metálica)</td><td className="p-3">Folgas em parafusos, corrente frouxa, componentes soltos</td><td className="p-3">Fixação / corrente</td><td className="p-3">Ajuste — manutenção preventiva</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Chiado que aumenta com a abertura</td><td className="p-3">Atrito interno, engrenagens gastas ou falta de lubrificação na rosca do motor</td><td className="p-3">Motor / engrenagens</td><td className="p-3">Defeito se persistir após lubrificação</td></tr>
                <tr><td className="p-3 font-semibold text-white">Ruído de arrasto + portão lento</td><td className="p-3">Trilho desnivelado, portão desbalanceado ou obstrução</td><td className="p-3">Infraestrutura / contrapeso</td><td className="p-3">Ajuste/defeito — avaliação urgente</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Ruído 1: Rangido ou chiado metálico — o mais comum e o mais fácil de resolver',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">O que você está ouvindo</h3>
            <p>Um som contínuo de metal raspando ou rangendo, que aparece principalmente no início do movimento e diminui (mas não desaparece) depois que o portão entra em velocidade.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que está acontecendo</h3>
            <p>O rangido metálico é o som clássico de falta de lubrificação. O trilho, a cremalheira ou as roldanas estão trabalhando a seco, e o atrito do metal contra metal gera esse ruído. Com o tempo, a falta de lubrificação acelera o desgaste — roldanas que deveriam durar anos se desgastam em meses.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">É ajuste ou defeito?</h3>
            <p><strong className="text-white">Ajuste.</strong> Na grande maioria dos casos, uma lubrificação adequada resolve o problema imediatamente. É a manutenção preventiva mais simples e mais eficaz para portões eletrônicos.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Limpe o trilho com uma escova macia ou aspirador para remover poeira, areia e detritos.</li>
              <li>Aplique graxa branca de boa qualidade na rosca do motor e nos pontos de contato do trilho — não atrai poeira como os óleos comuns.</li>
              <li>Frequência: a lubrificação preventiva deve ser feita a cada três ou quatro meses.</li>
              <li>Não use óleo comum, WD-40 ou derivados de petróleo — atraem poeira e pioram o problema a médio prazo.</li>
            </ul>
            <p>Se o rangido persistir após a lubrificação, o desgaste das peças pode já ter passado do ponto de ajuste — nesse caso, a avaliação de um técnico é necessária.</p>
          </div>
        ),
      },
      {
        h2: 'Ruído 2: Estalo seco (Tec-Tec) — sinal de desgaste de peça',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">O que você está ouvindo</h3>
            <p>Um som de "tec-tec" ritmado, que acompanha o movimento do portão. Parece uma batida metálica seca, repetida.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que está acontecendo</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Roldanas "quadradas"</strong> — roldanas que deveriam ser redondas se desgastaram e agora têm facetas. A cada volta, batem no trilho, gerando o estalo.</li>
              <li><strong className="text-white">Cabo de aço desfiando</strong> — em portões basculantes com cabo de aço, fios rompidos dentro do cabo batem contra a estrutura.</li>
              <li><strong className="text-white">Engrenagens com dentes quebrados ou gastos</strong> — o contato irregular entre os dentes gera estalos a cada rotação.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">É ajuste ou defeito?</h3>
            <p><strong className="text-white">Defeito — requer substituição de peça.</strong> Lubrificação não resolve estalo seco causado por desgaste. A peça precisa ser trocada.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Não lubrifique esperando que o estalo passe — a causa é estrutural, não de atrito.</li>
              <li>Identifique de onde vem o som (trilho, motor ou cabo) e informe ao técnico.</li>
              <li>Interrompa o uso se o estalo for acompanhado de trancos — a peça pode se romper completamente e travar o portão.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Ruído 3: Ronco forte ou zumbido — esforço excessivo do motor',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">O que você está ouvindo</h3>
            <p>Um som grave, contínuo, que parece o motor "sofrendo" para movimentar o portão. Pode ser acompanhado de lentidão, trancos ou aquecimento excessivo do motor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que está acontecendo</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Trilho desnivelado ou desalinhado</strong> — o motor precisa compensar o desvio a cada abertura e fechamento, forçando engrenagens, corrente e sistema elétrico.</li>
              <li><strong className="text-white">Portão desbalanceado</strong> — o peso está sendo sustentado pelo motor em vez dos contrapesos ou roldanas. O motor pode precisar de até 3x mais força do que o normal.</li>
              <li><strong className="text-white">Obstrução no trilho</strong> — pedras, areia ou detritos aumentam o atrito e forçam o motor.</li>
              <li><strong className="text-white">Corrente ou correia frouxa</strong> — perde eficiência na transmissão, exigindo mais esforço do motor.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">É ajuste ou defeito?</h3>
            <p><strong className="text-white">Ajuste urgente — com risco de defeito grave se ignorado.</strong> O ronco forte não é um defeito em si, mas é o principal sinal de alerta de que o motor está sendo sobrecarregado. Ignorar esse ruído é o caminho mais rápido para a queima do motor. Se o problema persistir mesmo com o trilho verificado, os sintomas se aproximam do que já cobrimos em <Link to="/blog/portao-eletronico-nao-abre-ou-nao-fecha" className="text-white underline hover:text-slate-300">portão eletrônico que não abre ou não fecha</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer</h3>
            <p className="font-bold text-white">Teste do desbalanceamento:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Feche o portão totalmente.</li>
              <li>Coloque o motor no modo manual (destrave a chave).</li>
              <li>Levante o portão com a mão até a metade do caminho e solte.</li>
              <li>O portão deve ficar parado onde você soltou. Se ele cair com tudo ou subir sozinho disparado, está desbalanceado.</li>
            </ol>
            <p className="font-bold text-white pt-2">Teste do nível do trilho:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Desligue a alimentação do automatizador.</li>
              <li>Destrave o portão para movimentação manual.</li>
              <li>Apoie um nível de bolha sobre o trilho em diferentes pontos do percurso.</li>
              <li>Se a bolha não ficar centralizada, o trilho está desnivelado.</li>
            </ol>
            <p>Se qualquer um dos testes indicar problema, não tente ajustar sozinho — trilho desnivelado e portão desbalanceado exigem ajuste técnico, e insistir no uso agrava o desgaste.</p>
          </div>
        ),
      },
      {
        h2: 'Ruído 4: Zumbido agudo ou vibração persistente — problema interno no motor',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">O que você está ouvindo</h3>
            <p>Um zumbido fino, agudo, que não vem do trilho nem das roldanas, mas de dentro do motor. Pode ser acompanhado de vibração que se sente na carcaça.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que está acontecendo</h3>
            <p>Esse ruído indica desgaste nos rolamentos internos do motor ou na caixa de engrenagens. Quando os rolamentos perdem eficiência, o motor vibra de forma anormal e emite um zumbido agudo. Se o som parece vir "de dentro" da carcaça, o problema é interno.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">É ajuste ou defeito?</h3>
            <p><strong className="text-white">Defeito — requer técnico especializado.</strong> Rolamentos internos do motor não são peças de manutenção do usuário. A substituição exige desmontagem do motor e ferramentas específicas.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que você pode fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Não tente abrir o motor — além do risco elétrico, a desmontagem incorreta pode danificar componentes internos.</li>
              <li>Anote quando o ruído acontece (só na partida, durante todo o percurso, só no fechamento) — ajuda o técnico a isolar o problema.</li>
              <li>Se o motor estiver esquentando além do normal, interrompa o uso. Motor quente + zumbido agudo é sinal de risco de queima.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'O que você pode ajustar sozinho (e o que não deve)',
        content: (
          <div className="space-y-4">
            <div>
              <p className="font-bold text-white mb-2">✅ Seguro para fazer:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Lubrificação preventiva do trilho, cremalheira e rosca do motor com graxa branca.</li>
                <li>Limpeza do trilho com escova macia ou aspirador.</li>
                <li>Remoção de obstáculos visíveis (pedras, folhas, detritos) do caminho do portão.</li>
                <li>Teste de desbalanceamento (manual, com o motor destravado).</li>
                <li>Teste do nível de bolha no trilho.</li>
                <li>Observação e registro do tipo de ruído, quando acontece e como evolui.</li>
              </ul>
            </div>
            <div>
              <p className="font-bold text-white mb-2">❌ Não faça de jeito nenhum:</p>
              <ul className="space-y-2 list-disc list-inside">
                <li>Não abra o motor nem remova a tampa da caixa de engrenagens.</li>
                <li>Não desmonte roldanas ou rolamentos para "verificar" — a remontagem incorreta pode travar o portão.</li>
                <li>Não force o portão manualmente quando ele estiver travado ou com resistência anormal.</li>
                <li>Não use óleo comum ou WD-40 como lubrificante.</li>
                <li>Não ajuste a força do motor na central sem saber o que está fazendo — pode causar acidentes ou queima do motor.</li>
              </ul>
            </div>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Ronco forte persistente após verificação do trilho.</li>
              <li>Estalo seco (Tec-Tec) — peça desgastada que precisa ser substituída.</li>
              <li>Zumbido agudo vindo de dentro do motor.</li>
              <li>Portão desbalanceado (teste manual confirmou).</li>
              <li>Trilho desnivelado.</li>
              <li>Cheiro de queimado.</li>
              <li>Portão que trava, para no meio do percurso ou anda mais devagar que o normal.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de portões eletrônicos em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. O diagnóstico identifica se o problema é ajuste ou defeito — e o orçamento é apresentado com clareza antes de qualquer intervenção.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Portão eletrônico fazendo barulho é um aviso — e a maioria dos ruídos tem solução simples se identificada cedo. Rangido metálico geralmente é falta de lubrificação; estalo seco é peça desgastada; ronco forte é esforço excessivo; zumbido agudo é problema interno no motor.</p>
            <p>O que não se deve fazer é ignorar o ruído esperando que ele passe. Um rangido não tratado evolui para desgaste de roldanas, depois para esforço excessivo do motor, e por fim para a queima do equipamento — cada etapa mais cara que a anterior. Um <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção preventiva</Link> é o que quebra esse ciclo antes que ele comece.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/portao-automatico/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de portão automático</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Portão eletrônico fazendo barulho alto é sempre defeito?',
        answer: 'Não. Barulho alto pode ser apenas falta de lubrificação — a causa mais comum e a mais fácil de resolver. O que diferencia "ajuste" de "defeito" é o tipo de som: rangido metálico geralmente é lubrificação; estalo seco é peça desgastada; ronco forte é esforço excessivo; zumbido agudo é problema interno no motor.',
      },
      {
        question: 'Posso lubrificar o portão eletrônico sozinho?',
        answer: 'Sim, a lubrificação preventiva do trilho, cremalheira e rosca do motor é uma tarefa que o usuário pode fazer. Use graxa branca de boa qualidade e aplique a cada 3-4 meses. Não use óleo comum, WD-40 ou derivados de petróleo.',
      },
      {
        question: 'Quanto custa consertar um portão eletrônico que está fazendo barulho?',
        answer: 'Depende da causa. Uma visita de lubrificação e ajuste preventivo em Curitiba começa a partir de R$ 150,00 para serviços simples. Se envolver substituição de roldanas, engrenagens ou rolamentos, o custo varia conforme a peça. Se o motor já estiver comprometido, o reparo é mais caro. Os valores variam conforme o projeto.',
      },
      {
        question: 'O barulho pode ser sinal de que o motor vai queimar?',
        answer: 'Sim, especialmente se o ruído for um ronco forte ou zumbido agudo persistente. O ronco forte indica esforço excessivo, principal causa de superaquecimento e queima do motor. Se o portão está roncando e demorando mais para abrir ou fechar, pare de usá-lo e chame um técnico.',
      },
      {
        question: 'Trilho desnivelado é a causa mais comum de barulho?',
        answer: 'Segundo instaladores com décadas de experiência, sim — o nivelamento do trilho é a principal causa de sobrecarga no motor e, consequentemente, de ruídos e queima prematura. O teste do nível de bolha é uma forma simples de verificar.',
      },
    ],
    internalLink: {
      text: 'Seu portão eletrônico está fazendo barulho? Precisa de diagnóstico técnico?',
      url: '/servicos/portao-automatico/',
      linkText: 'Ver Portão Automático',
    },
    whatsappMessage: 'Vim do blog e meu portão está fazendo barulho',
    ctaFinal: {
      title: 'Seu portão eletrônico está fazendo barulho? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de portões eletrônicos em Curitiba e Região Metropolitana. A visita técnica identifica a causa do ruído — ajuste ou defeito — e apresenta o orçamento antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher',
    slug: 'biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher',
    title: 'Biometria, RFID ou Reconhecimento Facial: Qual Escolher?',
    metaTitle: 'Biometria, RFID ou Reconhecimento Facial: Qual Escolher?',
    metaDescription: 'Biometria, cartão RFID ou reconhecimento facial? Compare fluxo, higiene, privacidade, custo, visitantes e auditoria e escolha para sua empresa ou condomínio.',
    h1: 'Biometria, cartão RFID ou reconhecimento facial: qual controle de acesso escolher?',
    category: 'Controle de Acesso',
    readTime: '12 min de leitura',
    publishedDate: '2026-09-30',
    updatedDate: '2026-11-14',
    summary: 'A escolha do controle de acesso não é sobre eleger uma tecnologia superior — é sobre entender qual credencial faz sentido para o seu contexto, considerando fluxo de pessoas, nível de segurança, orçamento e obrigações de privacidade.',
    intro: 'A pergunta "qual é melhor, biometria ou cartão RFID?" é, quase sempre, a pergunta errada. A escolha do controle de acesso não é sobre eleger uma tecnologia superior — é sobre entender qual credencial faz sentido para o seu contexto, considerando o fluxo de pessoas, o nível de segurança exigido, as condições do ambiente, o orçamento disponível e as obrigações legais de privacidade. Biometria digital autentica pela impressão digital — a credencial é o próprio corpo. Cartão RFID autentica por proximidade — é a tecnologia mais difundida em prédios comerciais. Reconhecimento facial autentica pelo mapeamento do rosto, sem contato — a experiência mais fluida, mas que exige cuidados maiores com privacidade.',
    sections: [
      {
        h2: '1. Fluxo e velocidade de passagem',
        content: (
          <div className="space-y-4">
            <p>Cartão RFID leva a dianteira em vazão. A leitura é praticamente instantânea — o usuário aproxima o cartão e a porta libera em menos de um segundo. Em horários de pico, é a tecnologia que menos forma fila.</p>
            <p>Reconhecimento facial com leitor 3D moderno opera em menos de um segundo, com a vantagem de ser totalmente sem contato. O usuário simplesmente caminha e a porta abre.</p>
            <p>Biometria digital é rápida quando funciona de primeira, mas cai bastante quando o dedo está sujo, molhado, machucado ou mal posicionado. Em ambientes industriais, cozinhas ou hospitais, a taxa de falha de leitura aumenta e a fila anda mais devagar.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[520px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tecnologia</th>
                    <th className="text-left p-3 text-white font-bold">Velocidade típica</th>
                    <th className="text-left p-3 text-white font-bold">Comportamento em pico</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">RFID</td><td className="p-3">&lt; 1 segundo</td><td className="p-3">Excelente — fluxo contínuo</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Reconhecimento facial</td><td className="p-3">&lt; 1 segundo</td><td className="p-3">Muito bom — sem contato</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Biometria digital</td><td className="p-3">1-3 segundos</td><td className="p-3">Variável — depende da qualidade da leitura</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: '2. Higiene e contato físico',
        content: (
          <div className="space-y-4">
            <p>A biometria digital exige contato físico com o leitor. Em ambientes onde a higiene é prioridade — hospitais, clínicas, cozinhas industriais, laboratórios — isso é uma desvantagem concreta. Leitores de impressão digital são superfícies compartilhadas, e a preocupação com contaminação é legítima.</p>
            <p>RFID é sem contato no sentido de que o cartão apenas se aproxima do leitor, mas ainda exige que o usuário manuseie o cartão — o que pode ser um incômodo quando as mãos estão ocupadas.</p>
            <p>Reconhecimento facial é totalmente touchless — o usuário não toca em nada. É a tecnologia mais adequada para ambientes onde a higiene é prioridade: hospitais, clínicas, indústrias alimentícias e qualquer local que exija operação com as mãos livres.</p>
          </div>
        ),
      },
      {
        h2: '3. Privacidade e LGPD',
        content: (
          <div className="space-y-4">
            <p>Este é o critério que mais tem mudado nos últimos anos — e o que exige mais atenção das empresas. Dados biométricos são classificados como dados pessoais sensíveis pela LGPD (Art. 5º, II). Isso significa que o tratamento desses dados exige consentimento explícito e destacado do titular, com finalidades específicas, além de garantias de transparência e segurança em todo o processo.</p>
            <p>Reconhecimento facial é o mais sensível das três tecnologias sob a ótica da LGPD. Estudos apontam riscos de "racismo algorítmico" — taxas de erro maiores para determinados grupos raciais quando os dados de treinamento não são diversos. O TJSP já reconheceu a possibilidade de biometria facial em condomínios, desde que observados os limites da LGPD — princípios de finalidade, necessidade e proporcionalidade.</p>
            <p>Biometria digital também é dado sensível, mas tem um histórico de uso mais consolidado. RFID é a tecnologia com menor exposição de privacidade — o cartão não contém dados biométricos, apenas um identificador.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tecnologia</th>
                    <th className="text-left p-3 text-white font-bold">Classificação LGPD</th>
                    <th className="text-left p-3 text-white font-bold">Exigência de consentimento</th>
                    <th className="text-left p-3 text-white font-bold">Risco de privacidade</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">RFID</td><td className="p-3">Dado comum</td><td className="p-3">Não (para uso interno)</td><td className="p-3">Baixo</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Biometria digital</td><td className="p-3">Dado sensível</td><td className="p-3">Sim, explícito e destacado</td><td className="p-3">Médio</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Reconhecimento facial</td><td className="p-3">Dado sensível</td><td className="p-3">Sim, explícito e destacado</td><td className="p-3">Alto</td></tr>
                </tbody>
              </table>
            </div>
            <p>A penalidade por não cumprimento da LGPD pode chegar a 2% do faturamento da empresa, limitada a R$ 50 milhões por infração, além de sanções como suspensão ou proibição do tratamento de dados. Para empresas que ainda não têm um programa de conformidade, o RFID é o caminho de menor risco regulatório.</p>
          </div>
        ),
      },
      {
        h2: '4. Custo de implantação e operação',
        content: (
          <div className="space-y-4">
            <p>O RFID é o mais barato das três tecnologias. Cartões avulsos custam entre US$ 2 e US$ 6,50 cada (aproximadamente R$ 10 a R$ 32), e os leitores são maduros, amplamente disponíveis e de baixo custo.</p>
            <p>Biometria digital tem custo inicial intermediário. Leitores biométricos de entrada no mercado brasileiro começam em torno de R$ 379 a R$ 922 (modelos de mesa ou embutidos), enquanto leitores de maior capacidade podem chegar a R$ 1.664 ou mais.</p>
            <p>Reconhecimento facial tem o maior custo inicial — espera-se US$ 200 a US$ 650 por dispositivo (aproximadamente R$ 1.000 a R$ 3.250) em modelos empresariais, mais a infraestrutura de rede e o backend de armazenamento de templates faciais.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tecnologia</th>
                    <th className="text-left p-3 text-white font-bold">Custo inicial (leitor)</th>
                    <th className="text-left p-3 text-white font-bold">Custo por credencial</th>
                    <th className="text-left p-3 text-white font-bold">Custo operacional</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">RFID</td><td className="p-3">Baixo (R$ 100-650)</td><td className="p-3">R$ 10-32 por cartão</td><td className="p-3">Reposição de cartões perdidos</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Biometria digital</td><td className="p-3">Médio (R$ 380-1.690)</td><td className="p-3">Zero (credencial = pessoa)</td><td className="p-3">Cadastro inicial, manutenção</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Reconhecimento facial</td><td className="p-3">Alto (R$ 1.000-3.250+)</td><td className="p-3">Zero (credencial = rosto)</td><td className="p-3">Infraestrutura, conformidade</td></tr>
                </tbody>
              </table>
            </div>
            <p>Os valores são referências de mercado e variam conforme o projeto, o fornecedor e a infraestrutura necessária.</p>
          </div>
        ),
      },
      {
        h2: '5. Gestão de visitantes e credenciais temporárias',
        content: (
          <div className="space-y-4">
            <p>RFID é a tecnologia mais prática para visitantes e prestadores de serviço. Credenciais temporárias podem ser emitidas e revogadas em segundos, sem necessidade de cadastro biométrico. Para prédios comerciais multi-inquilino, o RFID é a escolha natural.</p>
            <p>Biometria digital exige cadastro biométrico do visitante — impraticável para visitas rápidas (um entregador, um técnico, um cliente). Em condomínios, o visitante precisa ser cadastrado na portaria, o que adiciona tempo e burocracia.</p>
            <p>Reconhecimento facial para visitantes é ainda mais complexo do ponto de vista regulatório: coletar dados biométricos de visitantes casuais exige consentimento explícito e finalidade específica, muitas vezes inviável em fluxos de curta duração.</p>
            <p>A solução mais comum em recepções empresariais modernas é um kiosk de autoatendimento que combina leitura de documento com verificação facial para confirmar identidade — aumentando a auditabilidade sem exigir cadastro biométrico prévio do visitante.</p>
          </div>
        ),
      },
      {
        h2: '6. Auditoria, rastreabilidade e integração com ponto eletrônico',
        content: (
          <div className="space-y-4">
            <p>Biometria digital é a tecnologia com a melhor rastreabilidade individual. Como a credencial é intransferível, o registro de acesso comprova que foi exatamente aquela pessoa que passou pela porta — eliminando o "buddy punching" (um funcionário bater o ponto pelo outro).</p>
            <p>RFID gera logs de acesso, mas com uma ressalva: o cartão pode ser compartilhado. Em áreas restritas (sala de servidores, financeiro, P&D), a transferência de credencial compromete a auditoria.</p>
            <p>Reconhecimento facial oferece rastreabilidade individual sem contato — e, integrado a sistemas de CFTV, permite correlação entre eventos de acesso e imagens gravadas.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério</th>
                    <th className="text-left p-3 text-white font-bold">Biometria digital</th>
                    <th className="text-left p-3 text-white font-bold">RFID</th>
                    <th className="text-left p-3 text-white font-bold">Reconhecimento facial</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Rastreabilidade individual</td><td className="p-3">Excelente</td><td className="p-3">Limitada (compartilhável)</td><td className="p-3">Excelente</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Integração com ponto eletrônico</td><td className="p-3">Nativa</td><td className="p-3">Requer software adicional</td><td className="p-3">Nativa</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Integração com CFTV</td><td className="p-3">Limitada</td><td className="p-3">Limitada</td><td className="p-3">Excelente</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Auditabilidade para conformidade</td><td className="p-3">Alta</td><td className="p-3">Média</td><td className="p-3">Alta</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: 'Tabela comparativa resumida',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Critério</th>
                  <th className="text-left p-3 text-white font-bold">Biometria digital</th>
                  <th className="text-left p-3 text-white font-bold">Cartão RFID</th>
                  <th className="text-left p-3 text-white font-bold">Reconhecimento facial</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Velocidade em pico</td><td className="p-3">Variável</td><td className="p-3">Excelente</td><td className="p-3">Muito boa</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Higiene / contato</td><td className="p-3">Contato obrigatório</td><td className="p-3">Contato leve</td><td className="p-3">Totalmente sem contato</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Privacidade / LGPD</td><td className="p-3">Dado sensível — consentimento</td><td className="p-3">Dado comum — menor risco</td><td className="p-3">Dado sensível — maior risco</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo inicial</td><td className="p-3">Médio</td><td className="p-3">Baixo</td><td className="p-3">Alto</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo operacional</td><td className="p-3">Cadastro inicial</td><td className="p-3">Reposição de cartões</td><td className="p-3">Infraestrutura + conformidade</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Visitantes</td><td className="p-3">Difícil</td><td className="p-3">Fácil</td><td className="p-3">Complexo (regulatório)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Auditoria / ponto</td><td className="p-3">Excelente</td><td className="p-3">Média</td><td className="p-3">Excelente</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Integração CFTV</td><td className="p-3">Limitada</td><td className="p-3">Limitada</td><td className="p-3">Excelente</td></tr>
                <tr><td className="p-3 font-semibold text-white">Melhor para</td><td className="p-3">Áreas restritas, ponto eletrônico</td><td className="p-3">Escritórios, alto fluxo, visitantes</td><td className="p-3">Ambientes sem contato, campi, saúde</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Qual escolher para cada cenário?',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Escolha RFID se…</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O fluxo de pessoas é alto e a velocidade de entrada é prioridade.</li>
              <li>O orçamento é limitado e você precisa de escala sem custo elevado.</li>
              <li>Você precisa gerenciar visitantes e prestadores de serviço com facilidade.</li>
              <li>O nível de risco é moderado e a área não é altamente restrita.</li>
              <li>Você quer menor exposição regulatória em relação à LGPD.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Escolha biometria digital se…</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você precisa de verificação de identidade forte e não pode tolerar compartilhamento de credencial.</li>
              <li>Há integração com ponto eletrônico e eliminação de fraudes de frequência.</li>
              <li>Você tem áreas restritas (sala de servidores, financeiro, P&D) que exigem auditoria rigorosa.</li>
              <li>O ambiente tem mãos frequentemente ocupadas ou sujas e você precisa de credencial que não se perde.</li>
              <li>Você está disposto a investir em conformidade com a LGPD para dados biométricos.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Escolha reconhecimento facial se…</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você quer experiência touchless — higiene é prioridade (saúde, alimentação, laboratórios).</li>
              <li>Você busca experiência premium de smart building.</li>
              <li>Há integração com CFTV e workflows de análise de segurança.</li>
              <li>O ambiente tem alto fluxo onde leitores de digital formariam fila.</li>
              <li>Você tem infraestrutura de rede e backend preparada para armazenar templates faciais com segurança.</li>
              <li>Você está preparado para conformidade rigorosa com a LGPD.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'A resposta mais comum: combinação',
        content: (
          <div className="space-y-4">
            <p>Na prática, a maioria das empresas não escolhe uma tecnologia — combina duas ou três. O padrão mais comum é:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">RFID</strong> para acesso geral (portas de escritório, áreas comuns, catracas de entrada).</li>
              <li><strong className="text-white">Biometria</strong> para áreas restritas (sala de servidores, financeiro, almoxarifado) e ponto eletrônico.</li>
              <li><strong className="text-white">Reconhecimento facial</strong> para entradas premium, áreas de saúde ou ambientes que exigem touchless.</li>
            </ul>
            <p>Essa arquitetura híbrida entrega conveniência em escala sem abrir mão de verificação forte onde ela realmente importa.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Biometria, cartão RFID ou reconhecimento facial? A resposta não está em qual tecnologia é "mais avançada", mas em qual resolve o seu problema com o menor custo total e o menor risco regulatório. O RFID é imbatível em velocidade, custo e praticidade para visitantes. A biometria digital é insuperável em rastreabilidade individual e integração com ponto eletrônico. O reconhecimento facial é a melhor escolha quando higiene, experiência touchless e integração com CFTV são prioridades. Na maioria dos casos, a resposta certa é combinar tecnologias: RFID onde a conveniência importa, biometria onde a segurança é crítica, e reconhecimento facial onde o contato precisa ser zero.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Biometria digital funciona com dedo sujo ou molhado?',
        answer: 'Não de forma confiável. Leitores de impressão digital têm dificuldade com dedos sujos, molhados, machucados ou desgastados. Em ambientes industriais, cozinhas e hospitais, a taxa de falha de leitura aumenta significativamente. Nesses casos, RFID ou reconhecimento facial são mais adequados.',
      },
      {
        question: 'Cartão RFID pode ser clonado?',
        answer: 'Depende do tipo de cartão. Cartões de proximidade legados (125 kHz, como EM4100 e HID Prox) transmitem um número fixo sem criptografia e são facilmente copiáveis. Cartões Mifare Classic também têm criptografia quebrada desde 2008. Já cartões criptografados de fato (DESFire EV2/EV3, Seos, iCLASS SE) usam AES-128 com autenticação mútua — comprometer um cartão não compromete o sistema.',
      },
      {
        question: 'Reconhecimento facial funciona com máscara ou óculos?',
        answer: 'Leitores faciais modernos com detecção de vivacidade (liveness detection) funcionam com óculos e, em muitos casos, com máscaras — embora a precisão possa variar. Modelos 3D com infravermelho são mais robustos que modelos 2D baseados em câmera RGB.',
      },
      {
        question: 'Preciso de consentimento para usar biometria no controle de acesso?',
        answer: 'Sim. Dados biométricos são classificados como dados pessoais sensíveis pela LGPD (Art. 5º, II), e o tratamento exige consentimento explícito e destacado do titular. Para reconhecimento facial, a exigência é ainda mais rigorosa. O descumprimento pode gerar multas de até 2% do faturamento, limitadas a R$ 50 milhões.',
      },
      {
        question: 'Qual tecnologia é melhor para condomínio?',
        answer: 'Depende do perfil do condomínio. RFID é prático para portarias com muitos visitantes e prestadores de serviço. Biometria digital é adequada para áreas restritas (academia, salão de festas, garagem). Reconhecimento facial é cada vez mais comum em condomínios de alto padrão, mas exige conformidade rigorosa com a LGPD. Em muitos casos, a melhor solução é combinar RFID para moradores e visitantes com biometria para áreas comuns.',
      },
    ],
    internalLink: {
      text: 'Precisa escolher o controle de acesso ideal para sua empresa ou condomínio?',
      url: '/servicos/controle-de-acesso/',
      linkText: 'Ver Controle de Acesso',
    },
    whatsappMessage: 'Vim do blog e quero avaliar o controle de acesso',
    ctaFinal: {
      title: 'Precisa escolher o controle de acesso ideal para sua empresa ou condomínio?',
      text: 'A Intelsecsul realiza projetos de controle de acesso em Curitiba e Região Metropolitana, com avaliação técnica no local para definir a arquitetura mais adequada ao seu fluxo, ao seu orçamento e às suas obrigações de conformidade.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'comprar-ou-alugar-cameras-de-seguranca-comparacao-completa',
    slug: 'comprar-ou-alugar-cameras-de-seguranca-comparacao-completa',
    title: 'Comprar ou Alugar Câmeras de Segurança? Comparação Completa',
    metaTitle: 'Comprar ou Alugar Câmeras de Segurança? Comparação Completa',
    metaDescription: 'Comprar ou alugar câmeras de segurança? Compare investimento inicial, manutenção, prazos contratuais e previsibilidade — e veja qual modelo atende seu projeto.',
    h1: 'Comprar ou alugar câmeras e equipamentos de segurança? Comparação completa',
    category: 'Locação',
    readTime: '11 min de leitura',
    publishedDate: '2026-09-26',
    updatedDate: '2026-11-14',
    summary: 'A decisão entre comprar e alugar câmeras de segurança depende do tempo de uso, do capital disponível e da gestão da manutenção. Compare custos, prazos de contrato e veja qual opção faz mais sentido para o seu projeto.',
    intro: 'A decisão entre comprar e alugar um sistema de câmeras de segurança depende principalmente do tempo de uso pretendido, da disponibilidade de capital e de quem vai cuidar da manutenção. Enquanto a compra exige investimento inicial para aquisição dos aparelhos e deixa a manutenção sob responsabilidade do proprietário, o aluguel de câmeras IP começa a partir de R$ 249 por mês por ponto, sem investimento inicial, com instalação, manutenção preventiva, corretiva e troca de HD incluídas na mensalidade. A escolha ideal varia conforme as necessidades de cada imóvel ou empresa.',
    sections: [
      {
        h2: 'Investimento inicial: o critério que mais pesa na decisão',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Compra</h3>
            <p>A compra exige desembolso imediato de todo o valor do sistema. Para uma residência com 4 câmeras, um kit CFTV completo (DVR + câmeras + HD + cabos + fonte) custa entre R$ 1.200 e R$ 3.250. A isso soma-se a mão de obra de instalação, que em Curitiba varia entre R$ 180 e R$ 585 por ponto — ou seja, mais R$ 720 a R$ 2.340 para 4 câmeras. Os valores são referências e variam conforme o projeto.</p>
            <p>O investimento total para um sistema residencial de 4 câmeras fica, portanto, entre R$ 1.920 e R$ 5.590. Para sistemas comerciais maiores (8 a 16 câmeras), o valor pode ultrapassar R$ 13.000 antes da primeira imagem gravada. Se você ainda não sabe quantas câmeras precisa, vale conferir nosso <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa" className="text-white underline hover:text-slate-300">guia de cálculo de câmeras por imóvel</Link> antes de fechar qualquer orçamento. Os valores são referências e variam conforme o projeto.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Aluguel</h3>
            <p>O aluguel elimina o investimento inicial (CAPEX). Na Intelsecsul, a mensalidade para câmeras de segurança IP começa em R$ 249 por mês por ponto de câmera IP, sem taxa de instalação. O valor final depende do prazo do contrato (6, 12, 24 ou 36 meses) e da infraestrutura necessária para o imóvel. O valor exato é definido após o diagnóstico gratuito pelo WhatsApp e a solicitação de orçamento.</p>
            <p>Essa mensalidade inclui todos os equipamentos do sistema (câmeras, NVR, HD e switch PoE), instalação profissional, manutenção preventiva, manutenção corretiva, troca de HD e acesso pelo celular e pelo computador.</p>
            <p><strong className="text-white">Vantagem no aluguel:</strong> zero investimento inicial. O sistema entra em funcionamento sem descapitalizar o seu caixa, com mensalidade previsível.</p>
          </div>
        ),
      },
      {
        h2: 'Custo total ao longo do tempo: a conta que realmente importa',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Compra</h3>
            <p>Além do investimento inicial, a compra carrega custos operacionais que aparecem ao longo dos anos:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Manutenção corretiva:</strong> cada chamado técnico é pago à parte. Uma troca de câmera avulsa pode custar entre R$ 400 e R$ 1.560.</li>
              <li><strong className="text-white">Substituição de HD:</strong> o disco rígido de gravação tem vida útil limitada e costuma necessitar de troca ao longo dos anos.</li>
              <li><strong className="text-white">Peças de desgaste:</strong> fontes, conectores e cabeamento exigem substituições pontuais com custo de mão de obra e peças.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Aluguel</h3>
            <p>No aluguel, a manutenção preventiva, a manutenção corretiva e a troca de HD já estão inclusas na mensalidade. Não há cobrança surpresa por queima de câmera ou defeito em disco rígido. Se houver necessidade de atendimento emergencial, ele é realizado mediante disponibilidade da equipe e cobrança de taxa.</p>
            <p><strong className="text-white">Vantagem no aluguel:</strong> previsibilidade orçamentária contínua, sem orçamentos imprevistos para conserto ou substituição de HD.</p>
          </div>
        ),
      },
      {
        h2: 'Manutenção: quem cuida do sistema?',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Compra</h3>
            <p>Na compra, a manutenção é responsabilidade do proprietário. Sem um contrato específico, o sistema só recebe reparo após a falha, gerando períodos sem gravação e custos variáveis de chamados avulsos. Veja também nosso comparativo de <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção x chamado avulso</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Aluguel</h3>
            <p>No aluguel, a manutenção preventiva e corretiva e a troca de HD estão incluídas no contrato. A equipe técnica própria da Intelsecsul realiza o acompanhamento e os reparos necessários para manter o sistema operando continuamente.</p>
            <p><strong className="text-white">Vantagem no aluguel:</strong> manutenção preventiva, corretiva e troca de HD inclusas sem custo adicional de mão de obra.</p>
          </div>
        ),
      },
      {
        h2: 'Prazos de contrato e condições contratuais',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Compra</h3>
            <p>A compra não tem vínculo contratual de longo prazo. O cliente adquire os equipamentos, que passam a integrar seu patrimônio, sem mensalidade obrigatória.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Aluguel</h3>
            <p>No aluguel de câmeras de segurança IP, a Intelsecsul trabalha com contratos de 6, 12, 24 ou 36 meses, conforme o tipo de cliente e o projeto. Obras e canteiros costumam contratar entre 6 e 12 meses; empresas costumam contratar entre 24 e 36 meses. Cada caso é analisado individualmente na visita técnica. Em caso de rescisão antecipada, é cobrada multa proporcional. Ao final do contrato, o equipamento é retirado sem taxa.</p>
            <p><strong className="text-white">Vantagem na compra:</strong> posse definitiva do equipamento sem mensalidade. <strong className="text-white">Vantagem no aluguel:</strong> prazo ajustado ao tempo do seu projeto, com início em até 5 dias após a assinatura.</p>
          </div>
        ),
      },
      {
        h2: 'Previsibilidade: o valor de saber quanto vai gastar',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Compra</h3>
            <p>O custo da compra pode ser imprevisível no longo prazo se ocorrerem falhas fora da garantia, exigindo compras avulsas de peças e chamados técnicos de emergência.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Aluguel</h3>
            <p>O aluguel entrega previsibilidade. A mensalidade cobre todos os equipamentos do sistema (câmeras, NVR, HD e switch PoE), instalação inicial, suporte técnico, manutenção preventiva, manutenção corretiva e troca de HD.</p>
            <p><strong className="text-white">Vantagem no aluguel:</strong> orçamento controlado. Você sabe exatamente quanto o sistema custa por mês, sem custos surpresa de conserto.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela comparativa resumida',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Critério</th>
                  <th className="text-left p-3 text-white font-bold">Compra</th>
                  <th className="text-left p-3 text-white font-bold">Aluguel</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Investimento inicial</td><td className="p-3">Alto (equipamento + instalação)</td><td className="p-3">Zero (sem taxa de instalação)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo mensal</td><td className="p-3">Nenhum (exceto manutenção contratada)</td><td className="p-3">Fixo, a partir de R$ 249 por mês por ponto de câmera IP; valor final depende do prazo do contrato</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Responsabilidade do proprietário</td><td className="p-3">Inclusa no contrato (preventiva e corretiva)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Substituição de equipamentos</td><td className="p-3">Custo do proprietário</td><td className="p-3">Inclusa na manutenção corretiva; emergencial sujeita a disponibilidade e taxa</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD</td><td className="p-3">Custo do proprietário</td><td className="p-3">Inclusa na mensalidade</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Fidelidade</td><td className="p-3">Nenhuma</td><td className="p-3">Contrato de 6, 12, 24 ou 36 meses conforme o projeto; rescisão antecipada mediante multa proporcional</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Propriedade do equipamento</td><td className="p-3">Sim (patrimônio)</td><td className="p-3">Não (comodato), retirado sem taxa no fim do contrato</td></tr>
                <tr><td className="p-3 font-semibold text-white">Melhor para</td><td className="p-3">Quem vai ficar muitos anos no mesmo imóvel e tem capital disponível</td><td className="p-3">Obras (6 a 12 meses), empresas (24 a 36 meses) ou quem busca previsibilidade sem desembolso inicial</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Quando alugar faz mais sentido?',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Obras e canteiros de construção (6 a 12 meses).</strong> Para projetos com prazo delimitado, o aluguel oferece a flexibilidade de contratos mais curtos com retirada do equipamento sem taxa ao final.</li>
            <li><strong className="text-white">Empresas que querem previsibilidade orçamentária (24 a 36 meses).</strong> Facilita a gestão contábil com classificação em despesa operacional (OPEX) e suporte contínuo.</li>
            <li><strong className="text-white">Quem não quer desembolso inicial.</strong> Permite iniciar o monitoramento de imediato sem imobilizar capital de giro.</li>
            <li><strong className="text-white">Quem quer troca de HD e manutenção incluídas.</strong> Toda a rotina técnica de revisão preventiva, conserto corretivo e troca de HD fica por conta da Intelsecsul.</li>
          </ul>
        ),
      },
      {
        h2: 'Quando comprar faz mais sentido?',
        content: (
          <ul className="space-y-2 list-disc list-inside">
            <li><strong className="text-white">Quem pretende ficar no imóvel por muitos anos.</strong> Para residências definitivas e sedes próprias com longo tempo de uso planejado.</li>
            <li><strong className="text-white">Quem tem capital disponível para desembolso inicial.</strong> Se há recursos para compra e instalação à vista, elimina-se a obrigação de mensalidade contínua.</li>
            <li><strong className="text-white">Quem quer o equipamento como patrimônio.</strong> Os aparelhos passam a pertencer ao cliente desde a entrega.</li>
          </ul>
        ),
      },
      {
        h2: 'Como a Intelsecsul pode ajudar',
        content: (
          <div className="space-y-4">
            <p>A Intelsecsul trabalha com venda e aluguel de câmeras de segurança em Curitiba e Região Metropolitana. O aluguel começa em R$ 249 por mês por ponto de câmera IP, com instalação e manutenção incluídas, e o valor final depende do prazo do contrato (6, 12, 24 ou 36 meses). A partir do diagnóstico gratuito pelo WhatsApp, avaliamos sua necessidade, calculamos a quantidade ideal de câmeras e apresentamos as duas opções com simulação de custo total para o seu cenário.</p>
            <p>Se você está avaliando compra ou aluguel, nossa equipe explica as condições comerciais de forma transparente, prazos de contrato e o que está coberto na mensalidade. Sem letras miúdas.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Comprar ou alugar câmeras de segurança? A resposta depende do tempo de permanência no imóvel, do capital disponível e da preferência em relação à manutenção. O aluguel começa a partir de R$ 249 por mês por ponto de câmera IP, elimina o investimento inicial e inclui todos os equipamentos do sistema (câmeras, NVR, HD e switch PoE), manutenção preventiva, corretiva e troca de HD, em contratos de 6, 12, 24 ou 36 meses. A compra faz sentido para quem planeja utilizar o sistema por muitos anos no mesmo imóvel e quer o equipamento como patrimônio. No diagnóstico gratuito pelo WhatsApp, a Intelsecsul simula ambos os modelos para o seu caso específico.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Qual é o prazo do contrato de aluguel de câmeras?',
        answer: 'A Intelsecsul trabalha com contratos de 6, 12, 24 ou 36 meses, conforme o projeto. Obras e canteiros costumam contratar entre 6 e 12 meses, e empresas entre 24 e 36 meses, sempre analisado caso a caso. Em caso de rescisão antecipada, é cobrada multa proporcional.',
      },
      {
        question: 'O que acontece com os equipamentos ao final do contrato de aluguel?',
        answer: 'Em modelos de comodato, os equipamentos pertencem à Intelsecsul e, ao final do contrato, são retirados sem cobrança de taxa.',
      },
      {
        question: 'O aluguel inclui manutenção e troca de peças?',
        answer: 'Sim. A mensalidade inclui todos os equipamentos do sistema (câmeras, NVR, HD e switch PoE), instalação, manutenção preventiva, manutenção corretiva e troca de HD. Manutenções emergenciais são atendidas mediante disponibilidade da equipe e cobrança de taxa.',
      },
      {
        question: 'Alugar câmeras é mais vantajoso que comprar?',
        answer: 'A escolha entre comprar e alugar depende do tempo de uso, do capital disponível e do custo com manutenção. O aluguel não exige investimento inicial e inclui manutenção e troca de HD na mensalidade; a compra requer desembolso inicial e gera patrimônio. A Intelsecsul faz a simulação completa para o seu imóvel a partir do diagnóstico gratuito pelo WhatsApp.',
      },
      {
        question: 'Quanto custa o aluguel de câmeras de segurança na Intelsecsul?',
        answer: 'O aluguel começa a partir de R$ 249 por mês por ponto de câmera IP. O valor final depende do prazo do contrato e da infraestrutura necessária, definido após o diagnóstico gratuito pelo WhatsApp e a solicitação de orçamento.',
      },
    ],
    internalLink: {
      text: 'Quer comparar compra e aluguel para o seu imóvel?',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver Aluguel de Câmeras',
    },
    whatsappMessage: 'Vim do blog e quero comparar compra e aluguel de câmeras',
    ctaFinal: {
      title: 'Quer comparar compra e aluguel para o seu imóvel?',
      text: 'A Intelsecsul faz essa comparação a partir do diagnóstico gratuito pelo WhatsApp, com simulação de custo total para o seu cenário em Curitiba e Região Metropolitana.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'porta-automatica-de-correr-ou-giratoria-qual-escolher',
    slug: 'porta-automatica-de-correr-ou-giratoria-qual-escolher',
    title: 'Porta Automática de Correr ou Giratória: Qual Escolher?',
    metaTitle: 'Porta Automática de Correr ou Giratória: Qual Escolher?',
    metaDescription: 'Porta automática de correr ou giratória? Compare espaço, fluxo, acessibilidade (NBR 9050), manutenção e tipo de entrada para comércio ou clínica.',
    h1: 'Porta automática de correr ou giratória: qual a diferença?',
    category: 'Portas Automáticas',
    readTime: '12 min de leitura',
    publishedDate: '2026-10-01',
    updatedDate: '2026-11-14',
    summary: 'A escolha entre porta de correr e porta giratória envolve acessibilidade, fluxo, segurança e conformidade com a NBR 9050. A porta de correr é mais versátil e acessível; a giratória oferece isolamento superior, mas nunca pode ser a entrada única de um estabelecimento acessível.',
    intro: 'A escolha entre uma porta automática de correr e uma porta giratória não é uma questão de preferência estética — é uma decisão técnica que envolve acessibilidade, fluxo de pessoas, segurança e conformidade com a NBR 9050. A NBR 9050:2020 é clara: em portas giratórias, é obrigatória a existência de uma entrada alternativa acessível para cadeirantes, pessoas com mobilidade reduzida e usuários de dispositivos de rodas. Em portas de correr, o vão livre de 0,80 m deve ser garantido quando a porta está aberta. Isso significa que a porta giratória nunca pode ser a única entrada de um estabelecimento que precisa ser acessível — para muitos comércios e clínicas, essa exigência já elimina a giratória como opção viável.',
    sections: [
      {
        h2: '1. Espaço necessário',
        content: (
          <div className="space-y-4">
            <p>Porta de correr exige espaço lateral para as folhas deslizarem. Em locais com espaço lateral limitado, a versão telescópica permite ampliar o passo aproveitando melhor o vão, com as folhas deslizando sobrepostas. Não exige espaço de giro na frente ou atrás, o que a torna ideal para fachadas de vidro e corredores estreitos.</p>
            <p>Porta giratória exige espaço circular para o tambor girar — diâmetro mínimo de 1,50 m (alguns modelos chegam a 2,40 m), com área ao redor livre de obstáculos. Em compensação, não precisa de espaço lateral para folhas abrirem.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério de espaço</th>
                    <th className="text-left p-3 text-white font-bold">Porta de correr</th>
                    <th className="text-left p-3 text-white font-bold">Porta giratória</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Espaço lateral</td><td className="p-3">Necessário (exceto telescópica)</td><td className="p-3">Não necessário</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Espaço de giro</td><td className="p-3">Não necessário</td><td className="p-3">Necessário (diâmetro mínimo 1,50 m)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Espaço no piso</td><td className="p-3">Trilho superior (recomendado)</td><td className="p-3">Base circular no piso</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Ideal para</td><td className="p-3">Fachadas de vidro, corredores estreitos</td><td className="p-3">Fachadas amplas, halls espaçosos</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: '2. Fluxo e volume de pessoas',
        content: (
          <div className="space-y-4">
            <p>Porta de correr é a tecnologia de maior vazão. A abertura horizontal permite passagem contínua, sem interrupção, e o fluxo bidirecional é natural. Sistemas de alto desempenho abrem e fecham cerca de 4.000 vezes por dia.</p>
            <p>Porta giratória impõe um fluxo sequencial: cada pessoa ocupa um compartimento do tambor, e a rotação precisa ser completada antes do próximo usuário entrar. Em horários de pico, isso cria filas — é mais indicada para fluxo moderado e controlado, como entradas corporativas e bancos.</p>
            <p>Em clínicas e consultórios, a porta de correr é quase sempre a escolha mais adequada: o fluxo de pacientes, acompanhantes e profissionais é contínuo, e a acessibilidade é prioridade absoluta.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Fluxo</th>
                    <th className="text-left p-3 text-white font-bold">Porta de correr</th>
                    <th className="text-left p-3 text-white font-bold">Porta giratória</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Vazão</td><td className="p-3">Alta (passagem contínua)</td><td className="p-3">Moderada (fluxo sequencial)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Bidirecional</td><td className="p-3">Sim, natural</td><td className="p-3">Limitado (compartimentos)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Ideal para</td><td className="p-3">Comércio, clínicas, shoppings</td><td className="p-3">Bancos, corporativo, edifícios premium</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Risco de fila</td><td className="p-3">Baixo</td><td className="p-3">Moderado a alto em pico</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: '3. Acessibilidade e NBR 9050',
        content: (
          <div className="space-y-4">
            <p>Este é o critério mais crítico da comparação. Porta de correr, quando aberta, deve ter vão livre maior ou igual a 0,80 m de largura e 2,10 m de altura. Os trilhos devem ficar na parte superior, e as frestas dos trilhos inferiores devem ser inferiores a 1,5 cm para não obstruir cadeiras de rodas. Sensores devem ser ajustados para detectar pessoas de baixa estatura, crianças e usuários de cadeiras de rodas.</p>
            <p>Porta giratória: a NBR 9050 é explícita — locais com portas giratórias devem fornecer entrada alternativa acessível e sinalizada. A giratória não é acessível por si só — é uma barreira física para cadeirantes, carrinhos de bebê, idosos com mobilidade reduzida e usuários de muletas.</p>
            <p><strong className="text-white">Implicação prática:</strong> em uma clínica, a porta de correr é a escolha natural. Em um comércio que opte pela giratória como entrada principal, será necessário instalar uma segunda porta acessível ao lado — o que aumenta custo e espaço.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Acessibilidade</th>
                    <th className="text-left p-3 text-white font-bold">Porta de correr</th>
                    <th className="text-left p-3 text-white font-bold">Porta giratória</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acessível sozinha</td><td className="p-3">Sim (vão livre ≥ 0,80 m)</td><td className="p-3">Não (exige entrada alternativa)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cadeirante</td><td className="p-3">Acesso direto</td><td className="p-3">Acesso apenas pela porta alternativa</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Carrinho de bebê</td><td className="p-3">Acesso direto</td><td className="p-3">Difícil ou impossível</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Conformidade NBR 9050</td><td className="p-3">Atende como entrada única</td><td className="p-3">Exige entrada alternativa sinalizada</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: '4. Segurança e risco de esmagamento',
        content: (
          <div className="space-y-4">
            <p>Porta de correr oferece risco de esmagamento menor e mais controlável — movimento horizontal, forças de impacto limitadas, e dispositivos de segurança (fotocélulas, cortinas infravermelhas) mais simples de implementar e testar.</p>
            <p>Porta giratória apresenta riscos mais complexos: entalamento, pinçamento e cisalhamento entre bordas móveis e fixas do tambor. A EN 16005 aborda explicitamente riscos de esmagamento, impacto, cisalhamento, arrasto e movimentos incontrolados em portas giratórias. Em um estudo conduzido na Alemanha, 12 de 14 tipos de portas giratórias foram recomendados para desligamento imediato por não atenderem aos requisitos de segurança.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Segurança</th>
                    <th className="text-left p-3 text-white font-bold">Porta de correr</th>
                    <th className="text-left p-3 text-white font-bold">Porta giratória</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Risco de esmagamento</td><td className="p-3">Menor (movimento horizontal)</td><td className="p-3">Maior (pontos de pinçamento e cisalhamento)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dispositivos de segurança</td><td className="p-3">Fotocélulas e cortinas</td><td className="p-3">Sensores de borda + sistemas complexos</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Complexidade de conformidade</td><td className="p-3">Moderada</td><td className="p-3">Alta (EN 16005, calibração rigorosa)</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Risco para crianças/idosos</td><td className="p-3">Baixo</td><td className="p-3">Moderado a alto</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: '5. Manutenção e custo',
        content: (
          <div className="space-y-4">
            <p>Porta de correr: manutenção relativamente simples — limpeza do trilho, verificação da correia ou corrente, lubrificação de roletes e rolamentos, teste dos sensores. A cada 3-6 meses mantém o sistema confiável. Se o seu sistema já apresenta sintomas de falha, vale conferir nosso guia de <Link to="/blog/porta-automatica-nao-abre-causas-sensor-alimentacao-mecanismo" className="text-white underline hover:text-slate-300">causas de porta automática que não abre</Link>.</p>
            <p>Porta giratória: manutenção mais complexa e cara — verificação de sensores EN 16005, calibração de velocidade, afinação de bordas de segurança, controle de sistemas de bloqueio eletromagnético, avaliação do motor. Intervalo mínimo recomendado: uma vez ao ano, mais em alto fluxo.</p>
            <p><strong className="text-white">Custo:</strong> uma porta de correr automática de vidro (deslizante simples, 3 m, 2 folhas, com instalação) parte de R$ 7.600. Uma porta giratória automática de aço inoxidável e vidro, com 2,40 m de altura, tem custo direto estimado em R$ 72.112,98, com custo de manutenção decenal de R$ 19.550,98 nos primeiros 10 anos — a giratória pode custar até 10 vezes mais que uma porta de correr equivalente. Os valores são referências de mercado e variam conforme o projeto.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Manutenção e custo</th>
                    <th className="text-left p-3 text-white font-bold">Porta de correr</th>
                    <th className="text-left p-3 text-white font-bold">Porta giratória</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Complexidade de manutenção</td><td className="p-3">Moderada</td><td className="p-3">Alta</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Frequência recomendada</td><td className="p-3">A cada 3-6 meses</td><td className="p-3">Pelo menos 1x/ano (mais em alto fluxo)</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo inicial (referência)</td><td className="p-3">A partir de R$ 7.600</td><td className="p-3">R$ 70.000+</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo de manutenção decenal</td><td className="p-3">Moderado</td><td className="p-3">R$ 19.550+ (referência)</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Pontos críticos</td><td className="p-3">Trilho, correia, sensores</td><td className="p-3">Sensores EN 16005, bordas, motor</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: '6. Tipo de entrada e adequação por segmento',
        content: (
          <div className="space-y-4">
            <p><strong className="text-white">Comércio (lojas, farmácias, supermercados):</strong> porta de correr é a escolha padrão. O fluxo é alto, os clientes entram e saem com carrinhos, sacolas e crianças — a porta de correr oferece passagem contínua, sem barreiras, com acessibilidade garantida.</p>
            <p><strong className="text-white">Clínica e consultório:</strong> porta de correr é praticamente obrigatória. A acessibilidade é um requisito legal e ético, e a maioria dos pacientes tem alguma limitação de mobilidade. Permite também integração com controle de acesso e versão hermética para centros cirúrgicos e laboratórios.</p>
            <p><strong className="text-white">Edifícios corporativos e bancos:</strong> a porta giratória é mais comum — por isolamento térmico e acústico, controle de fluxo e estética premium, geralmente com uma porta de correr acessível ao lado.</p>
            <p><strong className="text-white">Hospital e laboratório:</strong> porta de correr hermética é a escolha para áreas que exigem controle de contaminação.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela comparativa resumida',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Critério</th>
                  <th className="text-left p-3 text-white font-bold">Porta de correr</th>
                  <th className="text-left p-3 text-white font-bold">Porta giratória</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Espaço lateral</td><td className="p-3">Necessário (telescópica resolve)</td><td className="p-3">Não necessário</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Espaço de giro</td><td className="p-3">Não necessário</td><td className="p-3">Necessário (diâmetro ≥ 1,50 m)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Fluxo</td><td className="p-3">Alto, contínuo, bidirecional</td><td className="p-3">Moderado, sequencial</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acessibilidade NBR 9050</td><td className="p-3">Atende como entrada única</td><td className="p-3">Exige entrada alternativa acessível</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Risco de esmagamento</td><td className="p-3">Menor</td><td className="p-3">Maior (pontos de pinçamento)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Moderada, simples</td><td className="p-3">Alta, complexa</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo inicial</td><td className="p-3">A partir de R$ 7.600</td><td className="p-3">R$ 70.000+</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Isolamento térmico/acústico</td><td className="p-3">Bom (versão hermética)</td><td className="p-3">Excelente</td></tr>
                <tr><td className="p-3 font-semibold text-white">Ideal para</td><td className="p-3">Comércio, clínicas, hospitais, shoppings</td><td className="p-3">Bancos, corporativo, edifícios premium</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Quando escolher cada uma?',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Escolha porta de correr se…</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você tem comércio ou clínica e precisa de acessibilidade garantida sem entrada alternativa.</li>
              <li>O fluxo de pessoas é alto e você precisa de passagem contínua e bidirecional.</li>
              <li>Você quer custo de instalação e manutenção mais acessível.</li>
              <li>O espaço lateral é limitado — a versão telescópica resolve.</li>
              <li>Você precisa de integração com controle de acesso e possibilidade de versão hermética.</li>
              <li>Você quer conformidade simples com a NBR 9050 sem precisar de uma segunda porta acessível.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Escolha porta giratória se…</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você tem edifício corporativo, banco ou entrada premium e quer isolamento térmico e acústico superior.</li>
              <li>O fluxo é moderado e você não tem pico de circulação intenso.</li>
              <li>Você tem espaço lateral limitado e espaço interno amplo para o tambor.</li>
              <li>Você está disposto a instalar uma segunda porta acessível ao lado para conformidade com a NBR 9050.</li>
              <li>Você valoriza a estética arquitetônica e o aspecto premium da entrada.</li>
              <li>Você tem orçamento para manutenção rigorosa e equipamentos de segurança de alta qualidade.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Porta automática de correr ou giratória? Para comércio e clínica, a porta de correr é a escolha mais segura, acessível e econômica na grande maioria dos casos. Ela atende à NBR 9050 como entrada única, oferece fluxo contínuo e tem custo inicial e de manutenção menores. A porta giratória tem seu lugar em edifícios corporativos, bancos e entradas premium — mas sempre acompanhada de uma entrada alternativa acessível. Para clínicas, a giratória simplesmente não é uma opção viável como entrada única.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Porta giratória é permitida pela NBR 9050?',
        answer: 'Sim, mas com uma condição obrigatória: locais com portas giratórias devem fornecer entrada alternativa acessível e sinalizada. A giratória em si é uma barreira para cadeirantes, carrinhos de bebê e pessoas com mobilidade reduzida — se ela for a entrada principal, é obrigatório ter uma porta acessível ao lado.',
      },
      {
        question: 'Porta automática de correr é acessível para cadeirantes?',
        answer: 'Sim. Quando aberta, deve ter vão livre de no mínimo 0,80 m de largura e 2,10 m de altura. Os trilhos inferiores devem ter frestas inferiores a 1,5 cm, e os sensores devem detectar pessoas de baixa estatura e usuários de cadeiras de rodas.',
      },
      {
        question: 'Porta giratória é mais segura contra furtos?',
        answer: 'Não necessariamente. A giratória oferece controle de fluxo, mas não é um dispositivo de segurança contra furto. O controle de acesso real é feito por catracas, leitores biométricos ou sistemas de alarme — a giratória não substitui essas soluções.',
      },
      {
        question: 'Quanto custa uma porta automática de correr para comércio?',
        answer: 'Uma porta de correr automática de vidro (deslizante simples, 3 m, 2 folhas, com instalação) parte de R$ 7.600, conforme referência de mercado. Modelos telescópicos, herméticos ou com controle de acesso integrado têm custo superior. O prazo médio de instalação é de 15 dias úteis. Os valores variam conforme o projeto.',
      },
      {
        question: 'Porta giratória precisa de manutenção com que frequência?',
        answer: 'O intervalo mínimo recomendado é de pelo menos uma vez por ano, incluindo verificação de sensores EN 16005, calibração de velocidade, afinação de bordas de segurança e avaliação do desgaste do motor. Em ambientes de alto fluxo, a frequência deve ser maior.',
      },
      {
        question: 'Qual é melhor para clínica: correr ou giratória?',
        answer: 'Porta de correr, sem dúvida. Clínicas precisam de acessibilidade garantida — a giratória exigiria uma segunda entrada acessível. Além disso, a porta de correr permite versão hermética para áreas que exigem controle de contaminação e integração com controle de acesso.',
      },
    ],
    internalLink: {
      text: 'Precisa escolher a porta automática ideal para seu comércio ou clínica?',
      url: '/servicos/portas-automaticas/',
      linkText: 'Ver Portas Automáticas',
    },
    whatsappMessage: 'Vim do blog e quero avaliar a porta automática ideal',
    ctaFinal: {
      title: 'Precisa escolher a porta automática ideal para seu comércio ou clínica?',
      text: 'A Intelsecsul realiza projetos de portas automáticas em Curitiba e Região Metropolitana, com avaliação técnica no local para definir a solução mais adequada ao seu tipo de estabelecimento, ao fluxo de pessoas e às exigências de acessibilidade.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'cancela-automatica-condominio-empresa-como-dimensionar-fluxo',
    slug: 'cancela-automatica-condominio-empresa-como-dimensionar-fluxo',
    title: 'Cancela Automática para Condomínio: Como Dimensionar',
    metaTitle: 'Cancela Automática para Condomínio: Como Dimensionar',
    metaDescription: 'Cancela automática para condomínio ou empresa? Veja como dimensionar o fluxo de veículos por volume, horários de pico, identificação e contingência.',
    h1: 'Cancela automática para condomínio ou empresa: como dimensionar o fluxo de veículos',
    category: 'Cancelas e Catracas',
    readTime: '11 min de leitura',
    publishedDate: '2026-10-01',
    updatedDate: '2026-11-14',
    summary: 'Fila na portaria não é falta de sorte — é projeto mal dimensionado. O dimensionamento correto parte de três variáveis: volume de veículos no pico, tempo de ciclo de identificação e capacidade de ciclos por hora da cancela.',
    intro: 'Fila na portaria não é falta de sorte — é projeto mal dimensionado. Quando a cancela automática é escolhida pelo preço ou pelo modelo mais vendido, sem considerar o volume real de veículos, os horários de pico, a tecnologia de identificação e o layout da pista, o resultado aparece rapidamente: congestionamento na entrada, atrasos na saída, moradores irritados e sensação de insegurança. O dimensionamento correto parte de uma pergunta simples: quantos veículos precisam passar por aquela pista no horário mais crítico? A partir daí, calcula-se o tempo de ciclo e verifica-se se uma pista é suficiente ou se o projeto precisa de duas ou mais cancelas por sentido.',
    sections: [
      {
        h2: 'O que é dimensionar o fluxo de veículos de uma cancela?',
        content: (
          <div className="space-y-4">
            <p>Dimensionar o fluxo significa garantir que a pista de acesso consiga absorver o volume de veículos no horário de pico sem formar fila. Para isso, três variáveis precisam ser conhecidas:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Volume de veículos por hora (no pico).</strong> Em condomínios residenciais, o pico costuma ser entre 7h e 9h (saída) e entre 18h e 20h (entrada). Em empresas, o pico é na entrada (8h) e na saída (18h).</li>
              <li><strong className="text-white">Tempo de ciclo de cada veículo.</strong> É a soma do tempo de identificação (tag RFID, leitura de placa, cartão, QR Code, interfone), mais abertura, passagem e fechamento. Cada tecnologia tem tempos diferentes.</li>
              <li><strong className="text-white">Capacidade de ciclos por hora da cancela.</strong> Modelos de alto fluxo chegam a 500 a 600 ciclos/hora; modelos de médio fluxo operam entre 200 e 400 ciclos/hora.</li>
            </ul>
            <p>A regra de ouro é: a demanda no horário de pico deve ser menor que a capacidade da pista. Se a demanda se aproxima ou ultrapassa a capacidade, o projeto precisa de duas pistas (ou mais) por sentido.</p>
          </div>
        ),
      },
      {
        h2: 'Fatores que determinam o dimensionamento',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Volume de veículos e horários de pico</h3>
            <p>O primeiro passo é medir ou estimar o volume real. Em condomínios residenciais, a regra prática é:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Condomínio pequeno</strong> (até 50 unidades): pico de 30 a 60 veículos/hora.</li>
              <li><strong className="text-white">Condomínio médio</strong> (50 a 150 unidades): pico de 60 a 150 veículos/hora.</li>
              <li><strong className="text-white">Condomínio grande</strong> (150 a 500 unidades): pico de 150 a 400 veículos/hora.</li>
              <li><strong className="text-white">Condomínio empresarial ou centro logístico:</strong> pico pode ultrapassar 900 veículos/hora.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Tecnologia de identificação: o fator que mais impacta o tempo de ciclo</h3>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tecnologia</th>
                    <th className="text-left p-3 text-white font-bold">Tempo de identificação</th>
                    <th className="text-left p-3 text-white font-bold">Observações</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tag RFID UHF</td><td className="p-3">0,3 a 1 segundo</td><td className="p-3">Abertura automática com aproximação de até 6 metros, sem parar</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Leitura de placas (LPR)</td><td className="p-3">1 a 2 segundos</td><td className="p-3">Câmera lê a placa e libera automaticamente, sem parada total</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cartão RFID / proximidade</td><td className="p-3">1 segundo</td><td className="p-3">Exige que o motorista pare, abaixe o vidro e aproxime o cartão</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">QR Code</td><td className="p-3">2 a 4 segundos</td><td className="p-3">Exige abrir o app, encontrar o código e apontar para o leitor</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Interfone / porteiro</td><td className="p-3">5 a 15 segundos</td><td className="p-3">Depende da resposta do morador ou operador — o método mais lento</td></tr>
                </tbody>
              </table>
            </div>
            <p>Tag RFID UHF e LPR são as tecnologias que mais reduzem o tempo de ciclo — e, portanto, as que mais aumentam a capacidade de uma pista. Em projetos de alto fluxo, a combinação de tag RFID para moradores e LPR para visitantes é o padrão mais adotado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Tipos de veículos</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Motocicletas:</strong> passagem rápida, em média 2 segundos após a abertura.</li>
              <li><strong className="text-white">Carros:</strong> passagem em 3 a 4 segundos, dependendo da largura da pista.</li>
              <li><strong className="text-white">Caminhões e veículos grandes:</strong> passagem em 5 a 8 segundos, podendo exigir pista mais larga e raio de giro maior.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Layout da pista e posicionamento da cancela</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Recuo da cancela:</strong> deve ficar no mínimo 5 metros da divisa do imóvel em relação à via pública, para o veículo não parar na calçada aguardando a abertura.</li>
              <li><strong className="text-white">Largura da pista:</strong> no mínimo 7 metros para circulação de veículos e calçadas de 2 metros de cada lado. Em estacionamentos, a largura típica é de 2,5 a 3,5 metros por cancela.</li>
              <li><strong className="text-white">Posição do laço indutivo:</strong> deve ficar antes da cancela, para detectar o veículo a tempo. Se estiver muito próximo, o veículo pode ser detectado já em cima da cancela, causando travamento.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Cálculo prático: quantos veículos uma cancela atende por hora?',
        content: (
          <div className="space-y-4">
            <p className="font-bold text-white">A fórmula básica é: Capacidade por hora = 3.600 ÷ tempo de ciclo (em segundos)</p>
            <p>Exemplo com tag RFID UHF e tempo de ciclo de 5 segundos (1 s identificação + 1,5 s abertura + 2 s passagem + 0,5 s fechamento): 3.600 ÷ 5 = 720 veículos/hora — mas esse número é teórico. Na prática, a capacidade real é menor por causa de variações de motorista, falhas de leitura e tempos de reação. Projetos reais usam fatores de segurança de 0,6 a 0,7, o que resulta em 430 a 500 veículos/hora por pista.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tecnologia</th>
                    <th className="text-left p-3 text-white font-bold">Tempo de ciclo</th>
                    <th className="text-left p-3 text-white font-bold">Capacidade teórica/hora</th>
                    <th className="text-left p-3 text-white font-bold">Capacidade real estimada/hora</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tag RFID UHF</td><td className="p-3">4 a 6 s</td><td className="p-3">600 a 900</td><td className="p-3">400 a 600</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Leitura de placas (LPR)</td><td className="p-3">5 a 7 s</td><td className="p-3">510 a 720</td><td className="p-3">350 a 500</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cartão RFID</td><td className="p-3">6 a 8 s</td><td className="p-3">450 a 600</td><td className="p-3">300 a 420</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">QR Code</td><td className="p-3">8 a 12 s</td><td className="p-3">300 a 450</td><td className="p-3">200 a 300</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Interfone / porteiro</td><td className="p-3">15 a 25 s</td><td className="p-3">144 a 240</td><td className="p-3">100 a 170</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong className="text-white">Interpretação prática:</strong> uma pista com tag RFID UHF atende bem até 400 veículos/hora com conforto. Se o pico do seu condomínio é de 500 veículos/hora, uma pista única vai formar fila — o projeto precisa de duas pistas ou de uma pista com LPR + tag para aumentar a capacidade.</p>
          </div>
        ),
      },
      {
        h2: 'Cenários práticos de dimensionamento',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Condomínio residencial médio (100 unidades)</h3>
            <p><strong className="text-white">Volume no pico:</strong> 80 veículos/hora (saída entre 7h e 9h). <strong className="text-white">Tecnologia:</strong> tag RFID UHF para moradores + interfone para visitantes. <strong className="text-white">Cálculo:</strong> 80 ÷ 400 (capacidade real por pista) = 0,2 pista.</p>
            <p><strong className="text-white">Conclusão:</strong> uma pista de entrada e uma de saída são suficientes. O gargalo não é a capacidade da cancela, mas o tempo de resposta do interfone para visitantes — a solução é priorizar moradores com tag e ter portaria remota para agilizar visitantes.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Condomínio empresarial (500 colaboradores)</h3>
            <p><strong className="text-white">Volume no pico:</strong> 250 veículos/hora (entrada entre 7h30 e 8h30). <strong className="text-white">Tecnologia:</strong> tag RFID UHF para colaboradores + LPR para visitantes. <strong className="text-white">Cálculo:</strong> 250 ÷ 500 (capacidade real com LPR + tag) = 0,5 pista.</p>
            <p><strong className="text-white">Conclusão:</strong> uma pista de entrada atende, mas com fila moderada. Para conforto total, o projeto deve prever duas pistas de entrada — uma exclusiva para tag e outra para visitantes/LPR.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Centro logístico (900 veículos/hora)</h3>
            <p><strong className="text-white">Volume no pico:</strong> 900 veículos/hora. <strong className="text-white">Tecnologia:</strong> tag RFID UHF para frota + LPR para visitantes + pistas separadas por tipo de veículo. <strong className="text-white">Cálculo:</strong> 900 ÷ 500 = 1,8 pista.</p>
            <p><strong className="text-white">Conclusão:</strong> o projeto precisa de pelo menos duas pistas de entrada e duas de saída, com separação por tipo de veículo. Pistas exclusivas para caminhões exigem cancela com braço mais longo e motor mais potente.</p>
          </div>
        ),
      },
      {
        h2: 'Contingência: o que acontece na falta de energia?',
        content: (
          <div className="space-y-4">
            <p>Uma cancela automática bem projetada precisa funcionar mesmo quando a energia acaba. A maioria dos modelos profissionais inclui bateria de reserva que garante operação por pelo menos 1 hora em caso de queda de energia. Outros recursos importantes:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Sistema de escamoteamento da barreira:</strong> a haste pode ser levantada manualmente ou liberada automaticamente para permitir a passagem.</li>
              <li><strong className="text-white">Abertura de emergência:</strong> em situações críticas (incêndio, evacuação), a cancela deve permitir abertura imediata sem depender de energia.</li>
              <li><strong className="text-white">Sinalização luminosa:</strong> LEDs indicam o estado da cancela e alertam em caso de falha.</li>
            </ul>
            <p>Na especificação da cancela, verifique se o modelo inclui bateria de reserva, abertura manual de emergência e sinalização luminosa. Esses recursos não são opcionais em condomínios e empresas — são requisitos de segurança e continuidade operacional.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico para o projeto',
        content: (
          <div className="space-y-4">
            <p>O dimensionamento pode ser feito com dados de fluxo e uma planilha simples, mas o projeto completo envolve decisões técnicas que impactam diretamente o resultado:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Escolha do modelo de cancela</strong> — tempo de abertura, ciclos por hora, comprimento do braço, tipo de motor.</li>
              <li><strong className="text-white">Tecnologia de identificação</strong> — tag RFID UHF, LPR, cartão, QR Code, interfone.</li>
              <li><strong className="text-white">Integração com CFTV</strong> — câmeras de leitura de placas, gravação de eventos, auditoria de acesso.</li>
              <li><strong className="text-white">Layout da pista</strong> — recuo, largura, laço indutivo, sinalização.</li>
              <li><strong className="text-white">Contingência</strong> — bateria, abertura de emergência, operação manual.</li>
              <li><strong className="text-white">Software de gestão</strong> — cadastro de veículos, relatórios de acesso, integração com portaria remota.</li>
            </ul>
            <p>A Intelsecsul realiza projetos de cancelas e catracas em Curitiba e Região Metropolitana, com avaliação técnica no local para medir o fluxo real, definir a tecnologia mais adequada e dimensionar o número de pistas necessário.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: 'Dimensionar o fluxo de veículos de uma cancela automática é mais do que escolher um modelo — é garantir que a pista absorva o volume no horário de pico sem fila. O cálculo parte de três variáveis: volume de veículos por hora, tempo de ciclo por tecnologia de identificação e capacidade de ciclos da cancela. Tag RFID UHF e leitura de placas (LPR) são as tecnologias que mais aumentam a capacidade de uma pista. Para condomínios residenciais, uma pista de entrada e uma de saída costumam ser suficientes; para empresas e centros logísticos com picos acima de 400 veículos/hora, o projeto precisa de duas ou mais pistas — e de contingência para falta de energia. E assim como o fluxo de veículos exige dimensionamento, o sistema que sustenta isso no dia a dia também precisa de manutenção: vale sempre revisar se compensa um contrato de manutenção preventiva em vez de depender só de chamados corretivos.',
      },
    ],
    relatedQuestions: [
      {
        question: 'Quantas cancelas preciso para meu condomínio?',
        answer: 'Depende do volume no horário de pico. A regra prática é: uma pista de entrada e uma de saída para condomínios com até 150 unidades. Se o pico ultrapassar 400 veículos/hora, ou se o tempo de resposta do interfone para visitantes for alto, o projeto deve prever duas pistas de entrada.',
      },
      {
        question: 'Qual a cancela mais rápida para alto fluxo?',
        answer: 'Cancelas com motor 24 VDC com encoder e tempo de abertura de 0,9 a 2 segundos são as mais rápidas do mercado, chegando a 500-600 ciclos/hora. Para alto fluxo, a combinação ideal é cancela rápida + tag RFID UHF ou LPR.',
      },
      {
        question: 'Tag RFID ou leitura de placas: qual é melhor para condomínio?',
        answer: 'As duas tecnologias podem ser combinadas. A tag RFID UHF é mais rápida e confiável para moradores. A leitura de placas (LPR) é melhor para visitantes e prestadores de serviço, que não têm tag. O projeto ideal usa tag para moradores e LPR para visitantes.',
      },
      {
        question: 'Cancela automática funciona sem energia?',
        answer: 'Sim, se o modelo incluir bateria de reserva — a maioria das cancelas profissionais garante pelo menos 1 hora de operação. Modelos com sistema de escamoteamento também permitem que a haste seja levantada manualmente em caso de queda de energia.',
      },
      {
        question: 'Quanto custa instalar uma cancela automática em Curitiba?',
        answer: 'Varia conforme o modelo, a tecnologia de identificação e a infraestrutura necessária. Uma cancela de alto fluxo com bateria e sinalização pode custar a partir de R$ 5.980 (equipamento), com instalação à parte. Projetos completos (cancela + tag + LPR + software) têm custo maior. Os valores variam conforme o projeto.',
      },
    ],
    internalLink: {
      text: 'Sua portaria está com fila? Precisa dimensionar a cancela para o fluxo real?',
      url: '/servicos/cancelas-e-catracas/',
      linkText: 'Ver Cancelas e Catracas',
    },
    whatsappMessage: 'Vim do blog e quero dimensionar a cancela para o fluxo real',
    ctaFinal: {
      title: 'Sua portaria está com fila? Precisa dimensionar a cancela para o fluxo real?',
      text: 'A Intelsecsul realiza projetos de cancelas e catracas em Curitiba e Região Metropolitana. A visita técnica mede o fluxo real, define a tecnologia ideal e dimensiona o número de pistas necessário.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'dvr-mostra-imagem-ao-vivo-mas-nao-grava',
    slug: 'dvr-mostra-imagem-ao-vivo-mas-nao-grava',
    title: 'DVR Não Está Gravando? Como Saber e O Que Verificar',
    metaTitle: 'DVR Não Está Gravando? Como Saber e O Que Verificar',
    metaDescription: 'Como saber se o DVR está gravando? Veja como testar o playback, o que checar antes de formatar o HD e quando pedir diagnóstico de CFTV em Curitiba.',
    h1: 'DVR mostra imagem ao vivo, mas não grava: o que verificar antes de perder provas',
    category: 'Câmeras de Segurança',
    readTime: '9 min de leitura',
    publishedDate: '2026-10-05',
    updatedDate: '2026-11-10',
    summary: 'Imagem ao vivo e gravação são funções separadas dentro do DVR: a primeira depende do processador de vídeo, a segunda depende do HD e da fonte de alimentação. Veja as causas mais comuns e como verificar.',
    keywords: [
      'dvr mostra imagem mas nao grava',
      'dvr nao grava imagem ao vivo',
      'dvr nao reconhece hd',
      'cftv nao esta gravando',
      'cameras funcionam mas dvr nao grava',
      'como saber se o dvr esta gravando',
      'hd do dvr parou de gravar',
    ],
    intro: (
      <div className="space-y-4">
        <p>
          Este é um dos cenários mais comuns e perigosos em sistemas de CFTV: todas as câmeras aparecem na tela, o monitor mostra o que está acontecendo em tempo real, mas quando alguém precisa resgatar uma gravação de ontem ou da semana passada, descobre que <strong>o sistema não grava nada há dias ou semanas</strong>.
        </p>
        <p>
          Isso acontece porque a exibição de imagem ao vivo e a gravação em disco são <strong>processos completamente independentes</strong> dentro do DVR. O fato de haver imagem no monitor significa apenas que o sinal de vídeo está chegando e sendo processado pelo chip gráfico — não garante que o disco rígido esteja gravando um único segundo sequer.
        </p>
        <p>
          Neste guia, você vai entender por que isso acontece, quais são as causas mais comuns, como verificar o status real de gravação em menos de cinco minutos e o que fazer antes que uma ocorrência aconteça e você perceba tarde demais que não tem imagens salvas.
        </p>
      </div>
    ),
    sections: [
      {
        h2: 'Por que isso acontece: imagem ao vivo e gravação são processos separados',
        content: (
          <div className="space-y-4">
            <p>
              Para entender o problema, vale saber como o DVR lida com os sinais que recebe. Ele executa dois fluxos de trabalho paralelos:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Fluxo de exibição ao vivo (Display):</strong> O cabo coaxial ou de rede traz o sinal da câmera, o processador decodifica o vídeo e o envia diretamente para a saída HDMI ou VGA. O HD não participa dessa etapa.
              </li>
              <li>
                <strong>Fluxo de gravação (Storage):</strong> O vídeo comprimido (H.264, H.265) é enfileirado na memória RAM do DVR e gravado continuamente ou por eventos no disco rígido conectado à interface SATA. Esse processo exige comunicação estável com o HD, alimentação elétrica suficiente e permissão de escrita do sistema de arquivos.
              </li>
            </ul>
            <p>
              Se o HD falhar, o cabo de dados desconectar, a fonte perder potência ou a agenda de gravação for desconfigurada, o fluxo de exibição continuará funcionando normalmente enquanto o fluxo de armazenamento para por completo — criando uma <strong>falsa sensação de segurança</strong> para quem apenas olha o monitor de tempos em tempos.
            </p>
          </div>
        ),
      },
      {
        h2: 'As causas mais comuns para o DVR não gravar',
        content: (
          <div className="space-y-4">
            <p>
              Na rotina de campo, a Intelsecsul costuma identificar seis causas principais quando um DVR reproduz imagem ao vivo mas não grava:
            </p>

            <h3 className="text-xl font-semibold text-white mt-4">1. HD não reconhecido ou desconectado</h3>
            <p>
              O disco rígido pode ter sido desconectado fisicamente por vibração contínua, mau contato no cabo SATA de dados ou queima da controladora do próprio HD. O DVR inicia sem acusar erro visual evidente no mosaico de câmeras, mas na tela de gerenciamento de disco o status aparece como <em>"Nenhum disco encontrado"</em> ou <em>"Sem HD"</em>.
            </p>

            <h3 className="text-xl font-semibold text-white mt-4">2. HD corrompido, com setores defeituosos (bad blocks) ou travado</h3>
            <p>
              Discos rígidos comuns de desktop (linha comum de computador) usados em DVRs sofrem desgaste acelerado porque trabalham 24 horas por dia gravando sem parar. Quando surgem setores defeituosos na área onde o sistema operacional do DVR grava os índices de vídeo, o processo de escrita trava e o DVR suspende a gravação para proteger o restante dos dados.
            </p>

            <h3 className="text-xl font-semibold text-white mt-4">3. Fonte de alimentação do DVR desgastada ou de amperagem insuficiente</h3>
            <p>
              Esta é uma das causas mais subestimadas. O DVR precisa de energia tanto para sua placa-mãe quanto para girar o motor do HD mecânico (3.5 polegadas consome pico de corrente ao ligar e manter rotação). Fontes chaveadas genéricas perdem capacidade com o tempo. A fonte de 12V 2A ou 3A enfraquecida consegue manter a placa do DVR e a tela vivas, mas não fornece corrente suficiente para manter os pratos do HD girando com estabilidade. O HD simplesmente desliga ou reinicia sozinho.
            </p>

            <h3 className="text-xl font-semibold text-white mt-4">4. Gravação por detecção de movimento mal configurada</h3>
            <p>
              Se o DVR estiver configurado para gravar <em>somente por movimento</em> (em vez de gravação contínua), e a área de detecção não foi desenhada na tela ou a sensibilidade ficou muito baixa, o sistema não dispara o gatilho de gravação. O resultado é que a imagem ao vivo existe, mas nenhuma gravação é registrada porque o DVR "acredita" que nada aconteceu na cena.
            </p>

            <h3 className="text-xl font-semibold text-white mt-4">5. Sobrescrita de disco (overwrite) desativada</h3>
            <p>
              Por padrão, DVRs funcionam no modo sobrescrita contínua: quando o disco atinge 100% de capacidade, os vídeos mais antigos são apagados para dar espaço aos novos. Se essa opção for desmarcada por engano ou se a política de retenção for alterada, assim que o HD enche, o DVR para completamente de gravar e aguarda intervenção manual.
            </p>

            <h3 className="text-xl font-semibold text-white mt-4">6. Agenda de gravação vazia ou desmarcada</h3>
            <p>
              Na tela de agendamento (Schedule), cada dia da semana e cada faixa de horário precisa estar pintada na cor correspondente (geralmente verde para gravação contínua ou amarela para movimento). Uma reinicialização com perda de configurações ou um perfil incorreto pode deixar a grade horária em branco para um ou todos os canais.
            </p>
          </div>
        ),
      },
      {
        h2: 'Tabela: Diagnóstico rápido do problema',
        content: (
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300 border border-slate-700">
                <thead className="bg-slate-800 text-white font-semibold">
                  <tr>
                    <th className="p-3 border-b border-slate-700">Sintoma Observado</th>
                    <th className="p-3 border-b border-slate-700">Causa Mais Provável</th>
                    <th className="p-3 border-b border-slate-700">O Que Checar Primeiro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr>
                    <td className="p-3 font-medium text-white">Menu diz "Sem HD" ou capacidade zerada</td>
                    <td className="p-3">Cabo SATA solto, alimentação SATA rompida ou HD queimado</td>
                    <td className="p-3">Conexões internas do cabo SATA e escutar se o HD vibra/gira</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">HD aparece como "Não Formatado" ou "Erro"</td>
                    <td className="p-3">Partição corrompida por queda de energia ou setores ruins</td>
                    <td className="p-3">Tentar formatar pelo DVR; se falhar, substituir por HD CFTV</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">HD some depois de alguns minutos ligado</td>
                    <td className="p-3">Fonte de alimentação do DVR fraca / perdendo tensão</td>
                    <td className="p-3">Trocar fonte de alimentação do DVR por modelo original ou de maior amperagem</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">HD está 100% cheio e sem gravação recente</td>
                    <td className="p-3">Opção de sobrescrita (overwrite) desligada</td>
                    <td className="p-3">Menu Armazenamento &gt; Avançado &gt; marcar "Sobrescrever: Sim"</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Ícone de gravação ausente nas telas das câmeras</td>
                    <td className="p-3">Agenda desmarcada ou canal configurado apenas para evento sem gatilho</td>
                    <td className="p-3">Menu Gravação &gt; Agenda: conferir se todas as horas estão marcadas</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium text-white">Data e hora do DVR estão em 2000 ou 1970</td>
                    <td className="p-3">Bateria interna CR2032 esgotada + queda de energia</td>
                    <td className="p-3">Ajustar horário e trocar bateria tipo moeda da placa-mãe</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: 'Passo a passo: o que verificar antes de chamar um técnico',
        content: (
          <div className="space-y-4">
            <p>
              Você pode fazer uma triagem em poucos minutos usando apenas o mouse conectado ao DVR ou o aplicativo no celular:
            </p>
            <ol className="list-decimal pl-6 space-y-3">
              <li>
                <strong>Verifique os ícones nos cantos das telas:</strong> A maioria dos DVRs (Intelbras, Hikvision, Tecvoz, Giga) exibe um pequeno ícone de claquete, fita cassete ou círculo vermelho/verde quando o canal está efetivamente gravando. Se a imagem está ao vivo e esse ícone não aparece, aquele canal não está gravando naquele instante.
              </li>
              <li>
                <strong>Tente fazer uma busca de reprodução (Playback):</strong> Entre no menu de busca, selecione a data de hoje e clique na barra de tempo. Se a linha do tempo estiver cinza (vazia) ou acusar "Nenhum arquivo encontrado", o DVR não gravou nada nesse período.
              </li>
              <li>
                <strong>Acesse o menu Gerenciamento de HD / Armazenamento:</strong>
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>O status deve estar como <em>Normal</em> ou <em>Leitura/Escrita</em>.</li>
                  <li>Se estiver como <em>Não inicializado</em>, <em>Anormal</em> ou <em>Erro</em>, o disco está com falha lógica ou física.</li>
                </ul>
              </li>
              <li>
                <strong>Escute o aparelho de perto:</strong> Aproxime o ouvido do DVR. Um HD mecânico em funcionamento emite uma leve vibração e um suave zumbido de rotação. Se o DVR estiver totalmente silencioso por dentro (exceto cooler, se houver), o HD não está girando por falta de energia ou queima do motor.
              </li>
              <li>
                <strong>Atenção à data e hora do sistema:</strong> Se o DVR resetou a data para o ano de fabricação (como 2000 ou 2015), as gravações novas podem estar sendo salvas nessa data antiga. Ao buscar por 2026, você não encontrará nada porque o sistema gravou no passado virtual do aparelho.
              </li>
            </ol>
            <p>
              Se você está em dúvida sobre o dimensionamento do seu sistema como um todo, vale a pena ver também nosso guia sobre <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa" className="text-white underline hover:text-slate-300">quantas câmeras de segurança sua casa realmente precisa</Link>.
            </p>
          </div>
        ),
      },
      {
        h2: 'Cuidado: o perigo de formatar o HD às cegas',
        content: (
          <div className="space-y-4">
            <p>
              Muitos usuários e até técnicos inexperientes correm para clicar no botão <strong>"Formatar HD"</strong> assim que encontram um erro de gravação. Essa atitude tem dois riscos graves:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Destruição de provas:</strong> Se houve um incidente recente (um furto, uma batida no portão, uma invasão) que pode ter sido gravado dias atrás antes do travamento, a formatação apagará irrevogavelmente os arquivos de vídeo remanescentes.
              </li>
              <li>
                <strong>Ilusão temporária de solução:</strong> Se o disco tem setores defeituosos ou se a fonte de alimentação está fraca, a formatação até pode ser concluída com sucesso aparente, mas o DVR voltará a parar de gravar em menos de 48 ou 72 horas — deixando o local desprotegido novamente.
              </li>
            </ul>
            <p>
              Se você suspeita de falha no disco mas precisa recuperar imagens passadas, não tente formatar. Desligue o DVR da tomada para evitar que novas escritas sobrescrevam setores e solicite a extração pericial ou diagnóstico técnico especializado.
            </p>
          </div>
        ),
      },
      {
        h2: 'HD para PC vs. HD Purple/SkyHawk: por que o disco comum falha no DVR',
        content: (
          <div className="space-y-4">
            <p>
              Um dos erros mais recorrentes encontrados em manutenções preventivas é o uso de <strong>HDs comuns de computador (desktop)</strong> dentro de gravadores de CFTV. Embora o conector SATA seja idêntico, a arquitetura interna é completamente diferente:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>HD Comum de Desktop (Desktop Drive):</strong> Projetado para funcionar cerca de 8 horas por dia, 5 dias por semana, com carga de 80% de leitura e 20% de escrita. Não tolera vibração contínua e possui firmware voltado para recuperação de erros de sistema operacional (se um setor falhar, ele para tudo e tenta ler novamente, o que faz o fluxo de vídeo engasgar).
              </li>
              <li>
                <strong>HD Próprio para CFTV (WD Purple, Seagate SkyHawk):</strong> Projetado para operação ininterrupta <strong>24 horas por dia, 7 dias por semana (24x7)</strong>, com ciclo de 90% a 95% de escrita contínua. Conta com firmware inteligente (como o AllFrame da WD) que prioriza a gravação ininterrupta de múltiplos fluxos de câmera sem travar, além de suportar temperaturas mais altas e vibração mecânica dentro do chassi do DVR.
              </li>
            </ul>
            <p>
              Substituir um HD danificado por outro HD de desktop comum é garantia de ter a mesma dor de cabeça daqui a 6 ou 12 meses. Para CFTV, utilize sempre discos certificados para segurança eletrônica. Se você prefere não se preocupar com reposição de peças e queimas de disco, confira as vantagens em nosso comparativo sobre <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras e equipamentos de segurança</Link>.
            </p>
            <p>
              Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.
            </p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Como saber se o DVR está realmente gravando sem abrir o menu?',
        answer: 'Observe as telas das câmeras no monitor: a grande maioria dos aparelhos exibe um pequeno ícone de gravação (uma fita, claquete ou bolinha vermelha/verde) no canto de cada imagem quando a gravação está ativa. No painel frontal de alguns DVRs também há um LED indicador chamado "REC" ou "HDD" que pisca durante a gravação.',
      },
      {
        question: 'Por que o DVR grava apenas alguns segundos e para?',
        answer: 'Geralmente ocorre por gravação configurada para detecção de movimento com pós-gravação muito curta, por setores defeituosos no HD que travam a escrita em blocos específicos, ou por fonte de alimentação enfraquecida que reinicia o HD assim que a corrente de pico é exigida.',
      },
      {
        question: 'Posso usar pen drive ou HD externo USB para gravar no DVR?',
        answer: 'Não para gravação contínua. A porta USB do DVR serve exclusivamente para backup pontual de trechos de vídeo já gravados ou para conexão do mouse. Para gravar as câmeras continuamente, o DVR exige um HD interno conectado diretamente à porta SATA.',
      },
      {
        question: 'O DVR apaga sozinho as gravações velhas?',
        answer: 'Sim, desde que a função de sobrescrita (overwrite) esteja ativada nas configurações de armazenamento. Quando o HD atinge 100% de ocupação, o sistema apaga automaticamente as horas mais antigas para abrir espaço para os novos vídeos.',
      },
      {
        question: 'Quanto tempo dura um HD próprio para CFTV?',
        answer: 'Discos dedicados a vigilância como WD Purple ou Seagate SkyHawk costumam operar de 3 a 5 anos continuamente em condições adequadas de temperatura e alimentação estável com nobreak. Discos de desktop comuns costumam falhar entre 6 e 18 meses de uso contínuo em DVRs.',
      },
    ],
    internalLink: {
      text: 'Seu DVR parou de gravar ou não reconhece o HD? Precisa de diagnóstico e suporte técnico?',
      url: '/servicos/cameras-de-seguranca/',
      linkText: 'Ver Câmeras de Segurança',
    },
    whatsappMessage: 'Vim do blog e meu DVR mostra imagem mas não grava, preciso de manutenção',
    ctaFinal: {
      title: 'Seu sistema de CFTV parou de gravar e você não pode arriscar ficar sem provas?',
      text: 'A Intelsecsul realiza diagnóstico técnico, substituição de HD para vigilância 24x7, troca de fontes e manutenção preventiva de CFTV em Curitiba e Região Metropolitana. Não espere um incidente acontecer para descobrir que o sistema estava sem gravar.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'hd-do-dvr-nao-e-reconhecido-defeito-disco-cabo-ou-gravador',
    slug: 'hd-do-dvr-nao-e-reconhecido-defeito-disco-cabo-ou-gravador',
    title: 'DVR Não Reconhece o HD: Disco, Cabo ou Gravador?',
    metaTitle: 'DVR Não Reconhece o HD: Disco, Cabo ou Gravador?',
    metaDescription: 'DVR não reconhece o HD? Veja como separar defeito no disco, no cabo SATA ou no gravador, medir 5V e 12V e checar a compatibilidade antes de formatar.',
    h1: 'HD do DVR não é reconhecido: é defeito no disco, cabo ou gravador?',
    category: 'Câmeras de Segurança',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-05',
    updatedDate: '2026-11-10',
    summary: 'Quando o DVR deixa de reconhecer o HD, o problema pode estar em quatro pontos: o próprio disco, o cabo SATA, a alimentação que o DVR fornece ao HD, ou a placa do gravador. A ordem de verificação faz toda a diferença.',
    intro: 'Quando o DVR deixa de reconhecer o HD — exibindo "Sem HD", "HDD não encontrado" ou simplesmente não listando o disco no menu de armazenamento —, o problema pode estar em quatro pontos distintos: o próprio disco rígido (setores defeituosos, desgaste ou falha física), o cabo SATA (conexão solta, oxidação ou rompimento), a alimentação que o DVR fornece ao HD (tensão fora do padrão), ou a placa do gravador (porta SATA queimada ou falha no circuito de alimentação). A Intelbras, em seu manual oficial, orienta que, em primeiro lugar, deve-se verificar se o HD está danificado e, em seguida, a conexão do cabo SATA e o cabo de força. Antes de qualquer coisa, uma regra absoluta: se há qualquer chance de existirem gravações importantes no disco, não formate, não inicialize e não substitua o HD sem antes esgotar as verificações abaixo.',
    sections: [
      {
        h2: 'Primeiro: confirme se o problema é o HD ou o DVR',
        content: (
          <div className="space-y-4">
            <p>O teste mais rápido para saber se o problema está no disco ou no gravador é testar o HD em outro equipamento — ou testar outro HD no mesmo DVR.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Se você tem outro DVR ou um computador disponível</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Desligue o DVR e remova o HD com cuidado.</li>
              <li>Conecte o HD a outro DVR (de preferência, compatível) ou a um computador, usando um adaptador SATA-USB.</li>
              <li>Se o HD for reconhecido e funcionar normalmente em outro equipamento, o problema está no DVR (porta SATA, alimentação ou placa).</li>
              <li>Se o HD não for reconhecido em nenhum equipamento, o problema está no próprio disco.</li>
            </ol>
            <p>Atenção: se o HD contiver gravações importantes, não o formate em nenhum momento durante esse teste. Apenas verifique se ele é reconhecido.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Se você tem outro HD para testar no DVR</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Desligue o DVR, remova o HD original e conecte o HD de teste.</li>
              <li>Ligue o DVR e verifique no menu de armazenamento se o novo HD é reconhecido.</li>
              <li>Se o novo HD for reconhecido, o problema é o HD original.</li>
              <li>Se o novo HD também não for reconhecido, o problema está no DVR (cabo, alimentação ou porta SATA).</li>
            </ol>
            <p>Esse teste cruzado é a forma mais confiável de isolar se o defeito está no disco ou no gravador — e evita que você troque um HD que ainda funciona ou descarte um DVR que só precisa de um cabo novo.</p>
          </div>
        ),
      },
      {
        h2: 'Verificações na ordem certa (sem formatar o disco)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">1. O HD aparece no menu de armazenamento?</h3>
            <p>Acesse o menu de Armazenamento / Disco / HDD do DVR e verifique: o HD é listado pelo sistema? O status está como Normal ou Read/Write? A capacidade está correta? Há algum alerta ou erro na tela? Se o HD não aparece na lista, o DVR não tem onde gravar — mesmo que a imagem ao vivo continue funcionando normalmente, igual vimos no caso de <Link to="/blog/dvr-mostra-imagem-ao-vivo-mas-nao-grava" className="text-white underline hover:text-slate-300">DVR que mostra imagem mas não grava</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Verifique a alimentação que o DVR fornece ao HD</h3>
            <p>Este é um dos pontos mais críticos e menos conhecidos. O DVR fornece energia ao HD através de um cabo de alimentação que fica ao lado do cabo SATA. A Intelbras orienta que essa alimentação seja verificada com um multímetro:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Entre o fio preto e o amarelo: a tensão deve ser de 12 V (podendo variar até 10%).</li>
              <li>Entre o fio preto e o vermelho: a tensão deve ser de 5 V (podendo variar até 10%).</li>
            </ul>
            <p>Se as tensões estiverem fora desses valores, o problema pode estar na fonte do DVR — e não no HD. A medição deve ser feita com o DVR ligado e o HD conectado, para que a tensão seja medida sob carga. Se você não tem multímetro ou não se sente seguro para fazer a medição, não abra o equipamento — encaminhe para um técnico.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Verifique o cabo SATA e a conexão física</h3>
            <p>Problemas comuns incluem conector solto, oxidação nos contatos (especialmente em ambientes úmidos), cabo rompido ou com mau contato interno, ou porta SATA danificada na placa do DVR.</p>
            <p className="font-bold text-white">O que fazer:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Desligue o DVR da tomada.</li>
              <li>Reconecte o cabo SATA firmemente nas duas pontas (no HD e na placa do DVR).</li>
              <li>Reconecte o cabo de alimentação do HD.</li>
              <li>Ligue o DVR e verifique novamente o menu de armazenamento.</li>
            </ol>
            <p>Se o HD voltar a ser reconhecido, o problema era mau contato. Se continuar sem reconhecer, substitua o cabo SATA por um novo e teste novamente — é barato e elimina uma variável importante do diagnóstico.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">4. O HD é compatível com o DVR?</h3>
            <p>A Intelbras garante o funcionamento correto do DVR apenas com HDs compatíveis e disponibiliza uma lista de HDs homologados em seu site. O modelo do seu HD está na lista? É específico para vigilância (como WD Purple, Seagate SkyHawk), ou é um HD comum de computador?</p>
            <p>HDs de computador comum não são projetados para operação 24/7 e podem apresentar falhas de reconhecimento, superaquecimento e desgaste prematuro em sistemas de CFTV.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">5. Atualize o firmware do DVR (se aplicável)</h3>
            <p>Em alguns casos, um HD novo — mesmo homologado — pode não ser reconhecido porque o firmware do DVR está desatualizado. Verifique a versão atual no menu de informações, compare com a mais recente no site da Intelbras e, se houver atualização, siga as instruções oficiais — use apenas arquivos do fabricante e não interrompa a atualização.</p>
            <p>Cuidado: a atualização de firmware pode corromper o sistema se interrompida ou feita com o arquivo errado. Se você não se sente seguro, encaminhe o DVR para um técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">"Sem HD" no DVR</td><td className="p-3">HD reconhecido em outro equipamento?</td><td className="p-3">HD com falha física</td><td className="p-3">Testar HD em outro DVR/PC; não formatar</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">HD não aparece no menu</td><td className="p-3">Tensão de 12V e 5V no cabo de alimentação</td><td className="p-3">Fonte do DVR com defeito</td><td className="p-3">Medir tensões; se fora do padrão, encaminhar</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">HD reconhecido intermitentemente</td><td className="p-3">Cabo SATA bem conectado? Oxidação?</td><td className="p-3">Mau contato no cabo SATA</td><td className="p-3">Reconectar; substituir cabo SATA</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">HD novo não é reconhecido</td><td className="p-3">Modelo está na lista de compatibilidade?</td><td className="p-3">HD não homologado</td><td className="p-3">Consultar lista; substituir por modelo compatível</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">HD homologado não é reconhecido</td><td className="p-3">Versão do firmware do DVR</td><td className="p-3">Firmware desatualizado</td><td className="p-3">Atualizar firmware conforme orientação oficial</td></tr>
                <tr><td className="p-3 font-semibold text-white">Após queda de energia, HD sumiu</td><td className="p-3">Porta SATA, alimentação, placa</td><td className="p-3">Falha na placa do DVR ou fonte</td><td className="p-3">Não insistir; encaminhar para diagnóstico técnico</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não formate o HD antes de preservar as gravações</h3>
            <p>Formatar o HD apaga todas as gravações. Se houver qualquer chance de existirem imagens importantes, a formatação deve ser a última opção. Mesmo que o HD pareça "vazio" ou "não reconhecido", os dados podem estar recuperáveis. A Intelbras recomenda formatar apenas HDs novos, antes do primeiro uso — não discos com gravações que você precisa manter.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não inicialize o disco</h3>
            <p>A inicialização (initialize) apaga e recria a estrutura de arquivos do HD. O resultado é o mesmo da formatação: perda de dados. Não confunda "inicializar" com "reconhecer" — inicializar não resolve problemas de conexão, alimentação ou compatibilidade.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não troque o HD sem antes testar alimentação e cabo</h3>
            <p>Muitos HDs são substituídos desnecessariamente porque o problema era alimentação insuficiente ou cabo SATA com mau contato. Antes de comprar um HD novo, meça as tensões (12V e 5V), substitua o cabo SATA e teste o HD em outro equipamento.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não abra o DVR se não tiver experiência</h3>
            <p>Abrir o DVR para mexer no HD, nos cabos ou na placa expõe você a risco de choque elétrico e pode danificar componentes sensíveis. Se você não tem multímetro ou não se sente seguro, encaminhe para um técnico especializado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore o histórico do equipamento</h3>
            <p>Se o DVR já apresentou outros problemas (reinícios, travamentos, superaquecimento, perda de configuração), o HD não reconhecido pode ser sintoma de um problema maior — como fonte instável ou placa com defeito.</p>
          </div>
        ),
      },
      {
        h2: 'Quando encaminhar o gravador para assistência técnica',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>As tensões de alimentação do HD estão fora do padrão (12V e 5V com variação superior a 10%).</li>
              <li>O HD funciona em outro equipamento, mas não é reconhecido no DVR.</li>
              <li>O HD é homologado, as conexões estão corretas, a alimentação está no padrão e o firmware está atualizado — mas o DVR continua sem reconhecer o disco.</li>
              <li>O DVR reinicia, trava ou apresenta outros sintomas além do HD não reconhecido.</li>
              <li>Você precisa preservar gravações importantes.</li>
              <li>O equipamento está na garantia — abrir o DVR sem autorização pode anulá-la.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de CFTV em Curitiba e Região Metropolitana. O atendimento prioriza a preservação das gravações existentes antes de qualquer intervenção. Se o problema não for isolado ao HD — por exemplo, se outros equipamentos pararam junto — vale conferir nosso guia de <Link to="/blog/sistema-de-seguranca-parou-o-que-fazer" className="text-white underline hover:text-slate-300">quando todo o sistema de segurança para ao mesmo tempo</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>
              HD do DVR não reconhecido pode ser defeito no disco, no cabo SATA, na alimentação ou no gravador — e a ordem de verificação faz toda a diferença. Comece pelo teste cruzado, depois verifique alimentação (12V e 5V), conexão do cabo SATA, compatibilidade do modelo e, por fim, firmware do DVR. A regra mais importante vale para todos os cenários: não formate, não inicialize e não substitua o HD antes de esgotar as verificações e confirmar que não há gravações a preservar. Esse tipo de triagem — junto com a de câmeras que ficam fora do ar — é o que evita trocas de equipamento desnecessárias e perda de gravações importantes.
            </p>
            <p>
              Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.
            </p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O HD funciona no computador, mas não é reconhecido no DVR. O que pode ser?',
        answer: 'As causas mais prováveis são: alimentação insuficiente (o DVR pode não estar fornecendo 12V e 5V corretos), porta SATA danificada na placa do DVR, cabo SATA com problema ou incompatibilidade (HD não homologado). Meça as tensões, substitua o cabo SATA e verifique se o modelo está na lista de compatibilidade da Intelbras.',
      },
      {
        question: 'Posso formatar o HD para o DVR reconhecer?',
        answer: 'Formatar apaga todas as gravações. Se o HD tiver imagens que você precisa manter, não formate — além disso, formatar não resolve problemas de conexão, alimentação ou compatibilidade. A formatação só é recomendada para HDs novos, antes do primeiro uso.',
      },
      {
        question: 'Qual a tensão correta de alimentação do HD no DVR?',
        answer: 'Entre o fio preto e o amarelo, a tensão deve ser de 12V, e entre o fio preto e o vermelho, de 5V — podendo variar até 10% para mais ou para menos. Se as tensões estiverem fora desse intervalo, o problema pode estar na fonte do DVR, e não no HD.',
      },
      {
        question: 'Preciso comprar um HD específico para DVR?',
        answer: 'Sim, é altamente recomendável. HDs de vigilância (como WD Purple e Seagate SkyHawk) são projetados para operação 24/7 e têm maior durabilidade em sistemas de CFTV. HDs de computador comum podem funcionar temporariamente, mas não têm garantia de reconhecimento estável nem de durabilidade.',
      },
      {
        question: 'O HD não é reconhecido após queda de energia. O que fazer?',
        answer: 'Quedas de energia podem danificar o sistema de arquivos do HD, a fonte do DVR ou a placa do gravador. Verifique primeiro as tensões de alimentação, reconecte o cabo SATA e teste o HD em outro equipamento. Se funcionar em outro lugar mas não no DVR, o problema é no gravador. Não formate o HD se houver gravações importantes.',
      },
    ],
    internalLink: {
      text: 'Seu DVR não está reconhecendo o HD? Precisa de diagnóstico sem perder as gravações?',
      url: '/servicos/manutencao/',
      linkText: 'Ver Manutenção de Sistemas',
    },
    whatsappMessage: 'Vim do blog e meu DVR não reconhece o HD',
    ctaFinal: {
      title: 'Seu DVR não está reconhecendo o HD? Precisa de diagnóstico sem perder as gravações?',
      text: 'A Intelsecsul realiza diagnóstico de CFTV em Curitiba e Região Metropolitana, com prioridade para a preservação das gravações existentes antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'dvr-apitando-sem-parar-o-que-significa',
    slug: 'dvr-apitando-sem-parar-o-que-significa',
    title: 'DVR Intelbras Apitando: O Que Pode Ser e Como Resolver',
    metaTitle: 'DVR Intelbras Apitando: O Que Pode Ser e Como Resolver',
    metaDescription: 'DVR apitando direto? Veja o que significam 1, 3 e 4 bipes (HD, rede, sem espaço), como achar a causa pelo menu e como desligar o bip do DVR Intelbras.',
    h1: 'DVR apitando sem parar: o que significa e quando chamar assistência',
    category: 'Câmeras de Segurança',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-09',
    updatedDate: '2026-11-10',
    summary: 'O apito do DVR é um alarme de anormalidade (buzzer). Nos gravadores Intelbras da linha MHDX, cinco eventos o acionam — sem HD, erro no HD, HD sem espaço, rede ausente e conflito de IP — e três deles são problemas de HD. Desligar o buzzer sem investigar mantém o problema.',
    intro: 'O DVR não apita por acaso. O som é um alarme de anormalidade (buzzer) que o próprio gravador dispara quando identifica um evento que compromete o funcionamento do sistema. Nos gravadores Intelbras da linha MHDX, são cinco os eventos que acionam o buzzer: sem HD, erro no HD, HD sem espaço, rede ausente e conflito de IP — e três dos cinco são problemas de HD, por isso o disco é o primeiro lugar onde se deve olhar. O apito é um aviso de que o sistema pode estar sem gravar: desligar o buzzer sem investigar resolve o barulho e mantém o problema, e você só vai descobrir quando precisar da gravação e ela não existir. Antes de qualquer ação, uma regra vale para todos os cenários: não formate o HD, não inicialize o disco e não restaure o DVR para configurações de fábrica enquanto houver qualquer chance de existirem gravações importantes.',
    sections: [
      {
        h2: 'O que é o buzzer e o que ele monitora',
        content: (
          <div className="space-y-4">
            <p>O buzzer é o alarme sonoro interno do DVR. Ele não é transmitido pelo HDMI para a TV — o som é emitido apenas pelo próprio gravador. Isso significa que, mesmo com o monitor ligado, o apito vem diretamente do equipamento.</p>
            <p>O DVR monitora continuamente quatro categorias de eventos que podem acionar o buzzer:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Armazenamento (HD):</strong> disco ausente, disco com erro, disco cheio sem sobrescrita.</li>
              <li><strong className="text-white">Vídeo:</strong> perda de sinal de uma ou mais câmeras.</li>
              <li><strong className="text-white">Rede:</strong> ausência de conexão de rede ou conflito de endereço IP.</li>
              <li><strong className="text-white">Sistema:</strong> temperatura elevada, falha de inicialização ou travamento.</li>
            </ul>
            <p>Cada um desses eventos pode ser configurado para acionar ou não o buzzer de forma independente. Quando o DVR apita, ele está reagindo a um desses eventos — e o log do sistema registra exatamente qual foi, com data e hora.</p>
          </div>
        ),
      },
      {
        h2: 'Existe um código secreto de bipes (3 bipes, 4 bipes, 5 bipes)?',
        content: (
          <div className="space-y-4">
            <p>Uma das buscas mais comuns é "DVR apitando 4 vezes" ou "DVR apitando 5 vezes", como se a quantidade de bipes fosse um código de erro de BIOS de computador. Não é assim que funciona nos DVRs de CFTV. O buzzer do DVR Intelbras é orientado a eventos, não a contagem. Não existe uma tabela oficial onde 3 bipes = HD com erro ou 4 bipes = câmera offline. O que varia é o padrão do som (contínuo, intermitente, em rajadas), que muda conforme o modelo e o firmware — mas não corresponde a um código de erro publicável.</p>
            <p>O cenário mais frequente por trás de "4 bipes" é simples: 4 câmeras perderam o sinal ao mesmo tempo — por queda de energia momentânea, conector solto ou fonte com problema. O DVR dispara o buzzer para cada canal afetado, resultando em múltiplos bipes em sequência. Ao verificar a tela principal, 4 canais vão mostrar "Perda de Vídeo" ou "Sem Sinal". Se for o seu caso, vale conferir as <Link to="/blog/camera-fora-do-ar-causas-solucoes" className="text-white underline hover:text-slate-300">causas mais comuns de câmera fora do ar</Link>.</p>
            <p>O que realmente funciona não é contar bipes, mas fazer o DVR "falar" em vez de apitar. No menu de Anormalidade, além do buzzer, existe a opção de exibir mensagem na tela. Ative a mensagem para cada evento e, na próxima vez que o alarme disparar, o próprio gravador escreve o motivo no monitor — sem adivinhação.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de padrões de apito e causas prováveis',
        content: (
          <div className="space-y-4">
            <p>A tabela abaixo reúne padrões observados com frequência na prática. Eles variam conforme o modelo e o firmware e não substituem a consulta ao menu de Anormalidade, que é a forma confiável de confirmar a causa.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Padrão do apito</th>
                    <th className="text-left p-3 text-white font-bold">Causa mais provável</th>
                    <th className="text-left p-3 text-white font-bold">Como confirmar</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">1 bipe curto ao ligar</td><td className="p-3">Inicialização normal do sistema</td><td className="p-3">Nenhuma ação necessária</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Bipes contínuos sem pausa</td><td className="p-3">Uma ou mais câmeras com perda de vídeo ativa</td><td className="p-3">Verificar canais na tela principal</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Múltiplos bipes rápidos seguidos</td><td className="p-3">Múltiplas câmeras offline ao mesmo tempo</td><td className="p-3">Verificar quantos canais estão sem imagem</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Bipes periódicos a cada 1-2 minutos</td><td className="p-3">HD com erro, HD cheio ou HD ausente</td><td className="p-3">Menu Principal &gt; Armazenamento &gt; Disco Rígido</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Bipe isolado ao desconectar o cabo de rede</td><td className="p-3">Alerta de rede ativo no menu</td><td className="p-3">Configurável em Evento &gt; Anormalidade</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Bipes que somem após alguns minutos</td><td className="p-3">Câmera oscilou e reconectou</td><td className="p-3">Verificar log de eventos</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-400">Fonte: Leste Câmeras.</p>
          </div>
        ),
      },
      {
        h2: 'As 5 causas do apito, uma a uma',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Sem HD (HD ausente ou não detectado)</h3>
            <p><strong className="text-white">O que está acontecendo:</strong> o DVR não encontrou nenhum disco rígido. As causas mais comuns são: HD ausente (o equipamento está operando sem disco, o que é possível em alguns modelos), cabo SATA solto ou danificado, HD queimado ou modelo incompatível (fora da lista de homologados do fabricante).</p>
            <p><strong className="text-white">Como confirmar:</strong> acesse Menu Principal &gt; Armazenamento &gt; Disco Rígido e verifique se o disco aparece na lista. Se não aparecer, o problema é de conexão, compatibilidade ou falha física no disco.</p>
            <p><strong className="text-white">O que fazer:</strong> desligue o DVR, verifique as conexões do cabo SATA e do cabo de alimentação do HD e reconecte firmemente. Se o HD continuar sem ser reconhecido, teste-o em outro equipamento (DVR ou computador) para isolar se o problema é o disco ou o gravador. Não formate o HD se houver gravações a preservar. O passo a passo completo está no guia sobre <Link to="/blog/hd-do-dvr-nao-e-reconhecido-defeito-disco-cabo-ou-gravador" className="text-white underline hover:text-slate-300">HD do DVR que não é reconhecido</Link>.</p>
            <p><strong className="text-white">Observação importante:</strong> se o DVR nunca teve um HD instalado, ele continuará apitando e o som não poderá ser desativado até que um disco seja instalado e formatado. Nesse caso, a solução é instalar um HD compatível.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Erro no HD (falha de leitura/gravação)</h3>
            <p><strong className="text-white">O que está acontecendo:</strong> o disco foi detectado, mas apresenta falha de leitura ou gravação — o quadro clássico de HD chegando ao fim da vida útil. Setores defeituosos (bad blocks), desgaste mecânico ou corrupção do sistema de arquivos são as causas mais comuns. O DVR continua mostrando imagem ao vivo, mas pode não estar gravando corretamente ou estar gravando de forma intermitente.</p>
            <p><strong className="text-white">Como confirmar:</strong> acesse Menu Principal &gt; Armazenamento &gt; Disco Rígido e verifique o status do HD. Se estiver como "Erro" ou "Anormal", o disco está falhando.</p>
            <p><strong className="text-white">O que fazer:</strong> não formate o HD como primeira medida. Se houver gravações importantes, tente exportá-las antes de qualquer intervenção. Em alguns casos, uma verificação de disco (check disk) pelo próprio DVR pode corrigir pequenos erros de índice de arquivos. Se o erro persistir, o HD provavelmente precisa ser substituído por um modelo novo e homologado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. HD sem espaço (disco cheio sem sobrescrita)</h3>
            <p><strong className="text-white">O que está acontecendo:</strong> o disco encheu e a sobrescrita automática está desativada. Sem espaço para gravar novos vídeos, o DVR para de gravar e dispara o alarme sonoro.</p>
            <p><strong className="text-white">Como confirmar:</strong> acesse Menu Principal &gt; Armazenamento e verifique o percentual de uso do HD. Se estiver em 100% e a opção de sobrescrita (Overwrite / Recycle) estiver desativada, essa é a causa. Como imagem ao vivo e gravação são funções separadas, confirme também se o DVR está gravando — veja como fazer o teste de playback em <Link to="/blog/dvr-mostra-imagem-ao-vivo-mas-nao-grava" className="text-white underline hover:text-slate-300">DVR que mostra imagem ao vivo mas não grava</Link>.</p>
            <p><strong className="text-white">O que fazer:</strong> ative a sobrescrita automática no menu de armazenamento, o que permite ao DVR continuar gravando e substituir as gravações mais antigas pelas mais recentes. Atenção: se você precisa preservar gravações de um período específico, exporte esses arquivos antes de ativar a sobrescrita.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">4. Rede ausente (cabo desconectado ou sem conexão)</h3>
            <p><strong className="text-white">O que está acontecendo:</strong> o DVR perdeu a conexão de rede — o cabo foi desconectado, o roteador está desligado ou a rede caiu. Se o alerta de rede estiver ativo no menu, o DVR emite um bipe isolado no momento da desconexão.</p>
            <p><strong className="text-white">Como confirmar:</strong> verifique se o cabo de rede está conectado firmemente na traseira do DVR e no roteador/switch e se os LEDs da porta de rede estão acesos. Acesse o menu de Configurações de Rede e veja se o DVR está com endereço IP válido.</p>
            <p><strong className="text-white">O que fazer:</strong> reconecte o cabo de rede. Se a rede voltar, o bipe deve parar. Se o bipe continuar mesmo com a rede funcionando, o problema pode ser outro evento — verifique o log do sistema.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">5. Conflito de IP (dois dispositivos com o mesmo endereço)</h3>
            <p><strong className="text-white">O que está acontecendo:</strong> o DVR está usando o mesmo endereço IP de outro dispositivo na rede (roteador, computador, outra câmera IP). O conflito causa instabilidade na comunicação e aciona o buzzer.</p>
            <p><strong className="text-white">Como confirmar:</strong> acesse as Configurações de Rede do DVR, verifique o endereço IP atual e compare com os IPs de outros dispositivos. O DVR pode estar com IP fixo fora da faixa de DHCP, ou o roteador pode ter atribuído o mesmo IP para dois dispositivos.</p>
            <p><strong className="text-white">O que fazer:</strong> altere o endereço IP do DVR para um endereço livre na rede ou ative o DHCP para que o roteador atribua um IP automaticamente. Em alguns casos, a solução é desativar o DHCP e configurar um IP fixo fora da faixa de distribuição do roteador.</p>
          </div>
        ),
      },
      {
        h2: 'Como identificar a causa exata pelo menu e pelos logs',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Passo 1: acesse o menu de Anormalidade</h3>
            <p>O caminho varia conforme o modelo do DVR, mas a lógica é a mesma:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Modelos Intelbras MHDX (mais recentes):</strong> Menu Principal &gt; Evento &gt; Anormalidade.</li>
              <li><strong className="text-white">Modelos Intelbras MHDX (mais antigos):</strong> Menu Principal &gt; Avançado &gt; Anormalidade.</li>
            </ul>
            <p>Nessa tela, você vê cada evento configurável (sem HD, erro no HD, HD sem espaço, rede ausente, conflito de IP) e pode verificar qual deles está com o buzzer habilitado. O evento com o buzzer ativo é o que está causando o apito.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Passo 2: ative a mensagem na tela</h3>
            <p>Em vez de só ouvir o bipe, faça o DVR mostrar o motivo na tela. No mesmo menu de Anormalidade, ative a opção de exibir mensagem na tela para cada evento. Na próxima vez que o alarme disparar, o próprio gravador escreve o motivo no monitor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Passo 3: consulte os logs do sistema</h3>
            <p>O log registra com data e hora cada evento que acionou o buzzer. Acesse Menu Principal &gt; Registros / Log e procure pelos eventos mais recentes. O log mostra exatamente qual anormalidade ocorreu e quando — o que ajuda a correlacionar o apito com um evento real (uma câmera que caiu, uma oscilação de rede, um erro de HD).</p>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não desligue o buzzer sem investigar a causa</h3>
            <p>Desligar o buzzer resolve o barulho, mas mantém o problema. Se o DVR está apitando por erro no HD, você desliga o som e continua sem gravação — e só vai descobrir quando precisar das imagens. O buzzer existe justamente para chamar atenção para um problema que pode comprometer a segurança.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não formate o HD como primeira medida</h3>
            <p>Formatar o HD apaga todas as gravações. Se o apito é por erro no HD, a formatação pode até resolver temporariamente o alarme, mas destrói o histórico de imagens. Exporte as gravações importantes antes de qualquer formatação.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não inicialize o disco</h3>
            <p>A inicialização (initialize) apaga e recria a estrutura de arquivos do HD. O resultado é o mesmo da formatação: perda de dados. Não confunda "inicializar" com "reconhecer".</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não restaure o DVR para configurações de fábrica</h3>
            <p>O reset de fábrica pode apagar configurações de rede, senhas de acesso, agenda de gravação e, em alguns modelos, a estrutura de arquivos do HD. Se o problema é de configuração, você pode corrigi-lo manualmente sem reset.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não abra o DVR se não tiver experiência</h3>
            <p>Abrir o DVR para mexer no HD ou nos cabos expõe você a risco de choque elétrico e pode danificar componentes sensíveis. Se você não tem multímetro, não sabe medir tensões ou não se sente seguro, não abra o equipamento — encaminhe para um técnico especializado.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A triagem pelo menu de Anormalidade e pelos logs pode ser feita por você. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>HD com erro persistente mesmo após verificação das conexões — pode ser falha física no disco que exige substituição.</li>
              <li>HD não reconhecido após testar em outro equipamento — pode ser falha na porta SATA ou na placa do DVR.</li>
              <li>Apito continua mesmo após desativar todos os eventos de anormalidade — pode ser falha no firmware ou na placa do gravador.</li>
              <li>DVR reinicia, trava ou superaquece junto com o apito — problema de hardware que exige avaliação técnica.</li>
              <li>Existem gravações importantes que precisam ser preservadas — um técnico pode tentar exportar as imagens antes de qualquer intervenção.</li>
              <li>O equipamento está na garantia — abrir o DVR ou mexer no HD sem autorização pode anular a garantia.</li>
              <li>Você não se sente seguro para navegar nos menus ou fazer as verificações.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de CFTV em Curitiba e Região Metropolitana. O atendimento prioriza a preservação das gravações existentes antes de qualquer intervenção — e o orçamento é apresentado com clareza depois do diagnóstico.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>DVR apitando sem parar é um alarme de anormalidade — e o som está comunicando um problema real. As cinco causas mais comuns são: sem HD, erro no HD, HD sem espaço, rede ausente e conflito de IP — e três delas envolvem o disco rígido. A triagem correta começa pelo menu de Anormalidade, onde você identifica qual evento está com o buzzer ativo, e segue pelos logs do sistema, para confirmar o que aconteceu e quando.</p>
            <p>A regra mais importante: não desligue o buzzer sem investigar, não formate o HD sem preservar as gravações e não restaure o DVR sem necessidade. Se a triagem não resolveu, ou se existem gravações importantes que precisam ser preservadas, a avaliação de um técnico especializado é o caminho mais seguro.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'DVR apitando 4 vezes: o que significa?',
        answer: 'Não existe um código oficial onde 4 bipes correspondem a um erro específico. O que acontece na maioria dos casos é que 4 câmeras perderam o sinal ao mesmo tempo — por queda de energia, conector solto ou fonte com problema. O DVR dispara o buzzer para cada canal afetado, resultando em múltiplos bipes em sequência. Verifique na tela principal quantos canais estão mostrando "Perda de Vídeo" ou "Sem Sinal".',
      },
      {
        question: 'Posso simplesmente desligar o buzzer para parar o barulho?',
        answer: 'Pode, mas não é recomendado sem antes investigar a causa. Desligar o buzzer silencia o alarme, mas mantém o problema — se o DVR está apitando por erro no HD, você continua sem gravação. O ideal é identificar o evento que disparou o alarme (pelo menu de Anormalidade ou pelos logs), resolver a causa e, só então, decidir se o buzzer deve ser desativado.',
      },
      {
        question: 'Como desativar o buzzer do DVR Intelbras?',
        answer: 'Acesse Menu Principal > Evento > Anormalidade (ou Menu Principal > Avançado > Anormalidade em modelos mais antigos) e verifique se a opção de buzzer está desabilitada para os eventos como sem HD, erro no HD, HD sem espaço, rede ausente e conflito de IP. Para o buzzer de detecção de movimento, acesse Menu Principal > Evento > Detectar e desabilite a opção de buzzer para todos os canais nas abas de Movimento, Mascaramento e Perda de Vídeo.',
      },
      {
        question: 'O DVR apita mesmo sem HD instalado. É normal?',
        answer: 'Sim, e nesse caso o apito não pode ser desativado enquanto não houver um disco instalado. O DVR continua apitando para alertar que não tem onde gravar. A solução é instalar um HD compatível e formatá-lo pelo próprio DVR.',
      },
      {
        question: 'O apito pode indicar que o DVR não está gravando?',
        answer: 'Sim, e essa é a principal preocupação. A maioria dos eventos que disparam o apito (sem HD, erro no HD, HD sem espaço) afeta diretamente a gravação. Se o DVR está apitando, verifique imediatamente se está gravando acessando o menu de Playback e testando a reprodução de uma data recente. Imagem ao vivo e gravação são funções separadas.',
      },
      {
        question: 'O apito para sozinho depois de alguns minutos. Devo me preocupar?',
        answer: 'Se o apito para sozinho, pode ter sido um evento momentâneo — uma câmera que oscilou e reconectou, uma oscilação rápida de rede ou um pico de temperatura. Ainda assim, vale verificar o log do sistema para identificar qual evento ocorreu e se ele pode se repetir, porque eventos intermitentes podem evoluir para falhas permanentes.',
      },
    ],
    internalLink: {
      text: 'Seu DVR está apitando sem parar? Precisa de diagnóstico sem perder as gravações?',
      url: '/servicos/manutencao/',
      linkText: 'Ver Manutenção de Sistemas',
    },
    whatsappMessage: 'Vim do blog e meu DVR está apitando',
    ctaFinal: {
      title: 'Seu DVR está apitando sem parar? Precisa de diagnóstico sem perder as gravações?',
      text: 'A Intelsecsul realiza diagnóstico de CFTV em Curitiba e Região Metropolitana, com prioridade para a preservação das gravações existentes antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'nvr-nao-reconhece-camera-ip-depois-de-trocar-roteador',
    slug: 'nvr-nao-reconhece-camera-ip-depois-de-trocar-roteador',
    title: 'NVR Não Reconhece Câmera IP Depois de Trocar o Roteador',
    metaTitle: 'NVR Não Reconhece Câmera IP Depois de Trocar o Roteador',
    metaDescription: 'Trocou o roteador e o NVR não vê as câmeras IP? Veja como checar DHCP, faixa de IP, PoE e senhas, sem resetar o NVR nem perder as configurações.',
    h1: 'NVR não reconhece câmeras IP depois de trocar o roteador',
    category: 'Câmeras de Segurança',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-13',
    updatedDate: '2026-11-10',
    summary: 'Quando o roteador é trocado, três coisas mudam silenciosamente: a faixa de endereços IP, o comportamento do DHCP e, às vezes, as credenciais das câmeras. Na maioria dos casos, basta alinhar a faixa de IP entre NVR, câmeras e roteador — sem resetar nada.',
    intro: 'Quando você troca o roteador, o NVR e as câmeras IP continuam ligados, os cabos continuam conectados e o sistema parece intacto. Mas por trás disso, três coisas mudam silenciosamente: a faixa de endereços IP da rede (o roteador novo pode usar 192.168.1.x, enquanto o antigo usava 192.168.0.x), as credenciais de acesso (a câmera pode ter usuário e senha diferentes do que o NVR espera) e o comportamento do servidor DHCP. O resultado é sempre o mesmo sintoma: o NVR lista os canais como "Offline", "Sem Host de Rede" ou simplesmente não encontra nenhuma câmera na busca automática. O erro mais comum é a mudança de faixa de IP: se o roteador antigo usava 192.168.0.1 e o novo usa 192.168.1.1, todas as câmeras configuradas com IP fixo na faixa antiga ficam inalcançáveis pelo NVR. A boa notícia é que, na maioria dos casos, a solução não exige resetar o NVR nem reinstalar as câmeras. Antes de qualquer ação: não restaure o NVR para configurações de fábrica, não formate o HD e não resete as câmeras.',
    sections: [
      {
        h2: 'Primeiro: entenda onde está o problema (rede local, PoE ou configuração)',
        content: (
          <div className="space-y-4">
            <p>A falha pode estar em três camadas diferentes, e cada uma exige um tipo de verificação:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Rede local (LAN):</strong> o NVR e as câmeras precisam estar na mesma sub-rede. Se o roteador mudou a faixa de IP, os dispositivos ficam em "ilhas" separadas e não se enxergam.</li>
              <li><strong className="text-white">Alimentação PoE:</strong> se as câmeras são alimentadas pelas portas PoE do próprio NVR, a troca do roteador não afeta a alimentação. Mas se houver um switch PoE externo entre o roteador e as câmeras, a troca pode ter interrompido a comunicação com esse switch.</li>
              <li><strong className="text-white">Configuração de cada câmera:</strong> mesmo com a rede alinhada, o NVR precisa das credenciais corretas (usuário e senha) para acessar cada câmera. Se a câmera foi reiniciada ou perdeu configuração, o NVR não consegue autenticar.</li>
            </ul>
            <p>A ordem de verificação segue essa lógica: primeiro a rede, depois a alimentação, depois as credenciais. Pular etapas gera tentativas aleatórias que podem piorar o problema.</p>
          </div>
        ),
      },
      {
        h2: 'Verificações na ordem certa (sem resetar nada)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Confirme a faixa de IP do novo roteador</h3>
            <p>Acesse o painel do roteador novo (geralmente 192.168.1.1 ou 192.168.0.1, conforme a etiqueta do aparelho) e verifique qual é a faixa de IP da rede local. Anote o gateway (endereço do roteador) e a máscara de sub-rede (geralmente 255.255.255.0).</p>
            <p>Exemplo: se o roteador novo usa 192.168.2.1 como gateway, todos os dispositivos da rede precisam estar na faixa 192.168.2.x para se comunicarem entre si. Se o NVR está em 192.168.1.108 (faixa antiga) e as câmeras também, eles não conseguem se alcançar pelo novo roteador.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Verifique o IP atual do NVR</h3>
            <p>No menu do NVR, acesse Menu Principal &gt; Ajustes &gt; Rede &gt; TCP/IP e confira: o endereço IP do NVR está na mesma faixa do roteador novo? A máscara de sub-rede corresponde à do roteador? O gateway está configurado com o IP do roteador novo?</p>
            <p>Se o NVR estiver na faixa antiga (192.168.1.x) e o roteador novo for 192.168.2.x, o NVR está em uma sub-rede diferente. Nesse caso, você precisa alterar o IP do NVR para a faixa nova — ou alterar a faixa do roteador para a faixa antiga, se for possível e não afetar outros dispositivos.</p>
            <p><strong className="text-white">Cuidado:</strong> alterar o IP do NVR pode exigir que você acesse o equipamento pela interface local (monitor e mouse conectados diretamente) se o acesso remoto pelo navegador parar de funcionar. Faça a alteração com o NVR conectado a um monitor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Verifique se as câmeras estão na mesma faixa</h3>
            <p>Se as câmeras estão conectadas diretamente nas portas PoE do NVR, o próprio NVR distribui IPs para elas (geralmente em uma faixa interna, como 10.1.1.x). Nesse caso, a troca do roteador não afeta a comunicação entre NVR e câmeras — o problema pode ser outro.</p>
            <p>Se as câmeras estão conectadas a um switch externo (com ou sem PoE), elas precisam estar na mesma faixa do NVR. Para verificar o IP de cada câmera, use a ferramenta de busca do NVR (geralmente no menu Disp. Remoto &gt; Buscar) ou um software de descoberta do fabricante da câmera.</p>
            <p>Se a câmera não aparece na busca, o problema pode ser: câmera sem alimentação (PoE), cabo de rede desconectado, ou câmera em uma sub-rede inalcançável. Vale conferir também as <Link to="/blog/camera-fora-do-ar-causas-solucoes" className="text-white underline hover:text-slate-300">causas mais comuns de câmera fora do ar</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">4. Verifique a alimentação PoE</h3>
            <p>Se as câmeras são alimentadas por PoE (pelo NVR ou por um switch externo), confirme: o LED da porta PoE está aceso? O cabo de rede está firmemente conectado nas duas pontas? O switch PoE (se externo) está ligado e conectado ao roteador novo?</p>
            <p>Se o LED da porta PoE estiver apagado, tente mover a câmera para outra porta PoE ou substituir o cabo de rede. Se o LED continuar apagado, a câmera pode não estar recebendo energia — o que pode indicar problema no switch PoE ou no próprio cabo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">5. Verifique as credenciais de acesso</h3>
            <p>Mesmo com a rede alinhada e a alimentação correta, o NVR precisa das credenciais certas para acessar cada câmera. No menu do NVR, acesse Disp. Remoto e verifique se cada canal está configurado com:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Usuário correto</strong> (por padrão, admin — mas pode ter sido alterado).</li>
              <li><strong className="text-white">Senha correta</strong> (se a câmera foi resetada, a senha volta ao padrão de fábrica e pode ser diferente da que o NVR tem salva).</li>
              <li><strong className="text-white">Protocolo correto</strong> (Intelbras-1 para câmeras Intelbras, ONVIF para câmeras de outras marcas).</li>
            </ul>
            <p>Se a câmera aparece na busca mas não conecta, o problema é de credencial ou protocolo. Edite o canal, insira a senha correta e teste novamente.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">6. Renove o DHCP ou defina IP fixo</h3>
            <p>Se as câmeras estão configuradas como DHCP, elas precisam renovar o endereço IP com o novo roteador. A forma mais simples é reiniciar as câmeras (desligar e ligar) para que solicitem um novo IP ao servidor DHCP do roteador novo.</p>
            <p>Se as câmeras estão com IP fixo, você precisa alterar manualmente o IP de cada uma para a faixa do roteador novo. Isso exige acessar a interface web de cada câmera (pelo IP antigo, em um computador configurado na mesma faixa) e alterar o endereço.</p>
            <p><strong className="text-white">Recomendação prática:</strong> para evitar que esse problema se repita na próxima troca de roteador, use a reserva de IP (DHCP reservation) no roteador. Assim, o NVR e as câmeras mantêm sempre o mesmo endereço sem precisar configurá-lo manualmente em cada dispositivo. Deixar tudo em DHCP puro também funciona, mas o IP pode mudar a qualquer reinício, e o NVR pode perder as câmeras.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">NVR não encontra nenhuma câmera</td><td className="p-3">Faixa de IP do NVR e do roteador</td><td className="p-3">Sub-redes diferentes</td><td className="p-3">Alinhar IP do NVR à faixa do roteador</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmera aparece na busca mas fica offline</td><td className="p-3">Credenciais (usuário/senha)</td><td className="p-3">Senha da câmera diferente do NVR</td><td className="p-3">Editar canal e inserir senha correta</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">LED da porta PoE apagado</td><td className="p-3">Alimentação PoE</td><td className="p-3">Cabo desconectado ou porta com defeito</td><td className="p-3">Trocar cabo ou porta PoE</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras DHCP não aparecem após troca</td><td className="p-3">Renovação de DHCP</td><td className="p-3">Câmeras mantiveram IP da faixa antiga</td><td className="p-3">Reiniciar câmeras para renovar DHCP</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmera com IP fixo não aparece</td><td className="p-3">Faixa de IP da câmera</td><td className="p-3">IP fora da faixa do roteador novo</td><td className="p-3">Acessar câmera e alterar IP manualmente</td></tr>
                <tr><td className="p-3 font-semibold text-white">NVR perde configuração após reinício</td><td className="p-3">Modo DHCP do NVR</td><td className="p-3">NVR recebe IP diferente a cada reinício</td><td className="p-3">Reservar IP no roteador ou fixar IP estático</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'Passo a passo para reconectar as câmeras ao NVR',
        content: (
          <div className="space-y-4">
            <p>Se as verificações acima não resolveram, siga esta sequência para forçar a redescoberta:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Reinicie o NVR (desligue e ligue pela fonte) para que ele solicite um novo IP ao roteador novo, caso esteja em DHCP.</li>
              <li>Reinicie as câmeras (desligue e ligue a alimentação) para que renovem o DHCP.</li>
              <li>No NVR, acesse Disp. Remoto e clique em Buscar. Aguarde a listagem dos dispositivos encontrados na mesma rede.</li>
              <li>Selecione as câmeras que aparecerem e clique em Adicionar (ou dê duplo clique).</li>
              <li>Se a câmera não aparecer na busca, use a função Adicionar Manualmente e preencha o endereço IP, porta, protocolo e credenciais.</li>
              <li>Após adicionar, aguarde alguns segundos para que o NVR estabilize a conexão e a detecção de movimento.</li>
              <li>Se a imagem não aparecer, acesse Disp. Remoto, selecione o canal e verifique os parâmetros de configuração (protocolo, porta, credenciais).</li>
            </ol>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não restaure o NVR para configurações de fábrica</h3>
            <p>O reset de fábrica pode apagar configurações de rede, senhas de acesso, agenda de gravação e, em alguns modelos, a estrutura de arquivos do HD. Se o problema é de faixa de IP ou credenciais, você pode corrigir manualmente sem reset. O reset só deve ser considerado depois de esgotar todas as outras possibilidades.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não resete as câmeras sem necessidade</h3>
            <p>Resetar uma câmera IP apaga todas as configurações dela — incluindo IP, senha, configurações de stream e detecção de movimento. Se o problema é de faixa de IP, você pode alterar o IP sem resetar. Se a câmera foi resetada acidentalmente, será necessário reconfigurá-la do zero, o que pode exigir acesso físico e um aplicativo do fabricante.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não altere o IP do NVR sem ter acesso local</h3>
            <p>Se você alterar o IP do NVR para uma faixa diferente da que o seu computador está usando, perderá o acesso remoto ao equipamento. Faça alterações de IP com o NVR conectado a um monitor e mouse (acesso local), para não ficar sem interface de configuração.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a possibilidade de conflito de IP</h3>
            <p>Se o roteador novo atribuiu o mesmo IP para o NVR e para outro dispositivo (ou para uma câmera), a rede fica instável e a comunicação falha. Verifique a lista de dispositivos conectados no painel do roteador e procure por IPs duplicados.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A triagem de rede pode ser feita por você, mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>As câmeras não aparecem na busca mesmo com NVR e câmeras na mesma faixa de IP.</li>
              <li>O NVR não aceita alteração de IP ou perde a configuração após reiniciar.</li>
              <li>As câmeras estão em locais de difícil acesso e exigem remoção para teste.</li>
              <li>Há múltiplos switches PoE na rede e a topologia é complexa.</li>
              <li>O sistema tem câmeras de marcas diferentes (Intelbras, Hikvision, Dahua) e a compatibilidade ONVIF está falhando.</li>
              <li>Você não se sente seguro para mexer nas configurações de rede — uma alteração errada pode deixar o sistema inteiro inacessível.</li>
            </ul>
            <p>A Intelsecsul atende chamados de configuração e manutenção de CFTV IP em Curitiba e Região Metropolitana. O diagnóstico identifica se o problema é de rede, PoE, credenciais ou configuração do NVR — e o orçamento é apresentado com clareza antes de qualquer intervenção.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>NVR que não reconhece câmeras IP depois de trocar o roteador é um problema de rede, não de equipamento. A causa mais comum é a mudança de faixa de IP: o roteador novo usa uma sub-rede diferente da que o NVR e as câmeras estavam configurados, e nenhum dispositivo consegue alcançar o outro.</p>
            <p>A solução segue uma ordem clara: confirme a faixa do roteador, verifique o IP do NVR, alinhe as câmeras à mesma faixa, verifique a alimentação PoE e, por fim, confirme as credenciais. Em muitos casos, basta reiniciar as câmeras para que renovem o DHCP e voltem a aparecer. A regra que vale para todos os cenários: não resete o NVR, não resete as câmeras e não restaure configurações de fábrica antes de esgotar as verificações de rede.</p>
            <p>Quando as câmeras voltarem, confirme que o NVR está realmente gravando — imagem ao vivo não garante gravação, como explicamos em <Link to="/blog/dvr-mostra-imagem-ao-vivo-mas-nao-grava" className="text-white underline hover:text-slate-300">DVR que mostra imagem ao vivo mas não grava</Link>. E se a troca de roteador veio junto com a ampliação do sistema, vale conferir <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa" className="text-white underline hover:text-slate-300">quantas câmeras o seu imóvel realmente precisa</Link> antes de adicionar novos pontos.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Preciso resetar o NVR depois de trocar o roteador?',
        answer: 'Não. Na grande maioria dos casos, o problema é apenas de faixa de IP ou credenciais. Resetar o NVR apaga configurações e não resolve o problema de rede. O caminho correto é alinhar o IP do NVR à faixa do roteador novo e renovar o DHCP das câmeras.',
      },
      {
        question: 'As câmeras estão em DHCP. Por que não aparecem no NVR?',
        answer: 'Se as câmeras estão em DHCP, elas precisam renovar o endereço IP com o novo roteador. Reinicie as câmeras (desligue e ligue a alimentação) para que solicitem um novo IP. Se elas mantiverem o IP da faixa antiga (por exemplo, 192.168.1.x enquanto o roteador novo usa 192.168.2.x), não serão alcançadas pelo NVR.',
      },
      {
        question: 'Como saber o IP atual das câmeras?',
        answer: 'Use a ferramenta de busca do NVR (menu Disp. Remoto > Buscar) ou um software de descoberta do fabricante da câmera (Intelbras IP Utility, Hikvision SADP, Dahua ConfigTool). Esses programas escaneiam a rede e listam todos os dispositivos IP encontrados, com seus respectivos endereços.',
      },
      {
        question: 'O NVR não encontra as câmeras nem na busca manual. O que fazer?',
        answer: 'Verifique: alimentação PoE (LED da porta aceso), cabo de rede (substitua por um novo), faixa de IP (NVR e câmeras na mesma sub-rede) e firewall do roteador (pode estar bloqueando a comunicação entre dispositivos na rede local). Se tudo estiver correto e o problema persistir, o diagnóstico técnico é necessário.',
      },
      {
        question: 'A troca do roteador afeta a gravação do NVR?',
        answer: 'A gravação continua normalmente enquanto o NVR tiver um HD reconhecido e configurado para gravar. A troca do roteador afeta a comunicação com as câmeras IP: se o NVR perde contato com uma câmera, ele para de gravar aquele canal. Os canais cujas câmeras continuam alcançáveis seguem gravando normalmente.',
      },
    ],
    internalLink: {
      text: 'Seu NVR não está reconhecendo as câmeras IP depois de trocar o roteador? Precisa de ajuda para alinhar a rede?',
      url: '/servicos/cameras-de-seguranca/',
      linkText: 'Ver Câmeras de Segurança',
    },
    whatsappMessage: 'Vim do blog e meu NVR não reconhece as câmeras IP',
    ctaFinal: {
      title: 'Seu NVR não está reconhecendo as câmeras IP depois de trocar o roteador?',
      text: 'A Intelsecsul realiza configuração e manutenção de CFTV IP em Curitiba e Região Metropolitana, com diagnóstico no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'alarme-nao-arma-causas-zona-aberta-bateria-falha-comunicacao',
    slug: 'alarme-nao-arma-causas-zona-aberta-bateria-falha-comunicacao',
    title: 'Alarme Não Arma: Zona Aberta, Bateria ou Comunicação?',
    metaTitle: 'Alarme Não Arma: Zona Aberta, Bateria ou Comunicação?',
    metaDescription: 'Alarme não arma ou mostra zona aberta? Veja as causas (zona aberta, bateria fraca, falha de comunicação e senha) e como diagnosticar cada uma.',
    h1: 'Alarme não arma: causas de zona aberta, bateria e falha de comunicação',
    category: 'Alarmes',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-13',
    updatedDate: '2026-11-10',
    summary: 'Quando o alarme não arma, o problema quase sempre está em uma de quatro categorias: zona aberta, bateria fraca ou ausente, falha de comunicação ou senha e teclado com problema. A falha é silenciosa: o imóvel parece protegido, mas não está.',
    intro: 'Quando você digita a senha, ouve o bipe de confirmação e espera o alarme armar — mas ele simplesmente não ativa, ou exibe uma mensagem de erro no teclado, o problema quase sempre está em uma destas quatro categorias: zona aberta (algum sensor ou contato está violado), bateria fraca ou ausente (a central não tem energia suficiente para completar o arme), falha de comunicação (a central não consegue se conectar à rede ou à empresa de monitoramento) ou senha ou teclado com problema (a central não reconhece o código digitado). A dor aqui é silenciosa e perigosa: o sistema parece instalado, mas não está protegendo. Você fecha o imóvel acreditando que está seguro, e o alarme está desarmado ou inoperante.',
    sections: [
      {
        h2: 'Primeiro: identifique a mensagem de erro no teclado',
        content: (
          <div className="space-y-4">
            <p>O teclado da central é o seu principal instrumento de diagnóstico. Antes de abrir qualquer coisa ou mexer na fiação, observe o que ele está informando. As centrais Intelbras (linhas AMT e ANM) usam um sistema de indicação por teclas numéricas acesas ou piscando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Tecla acesa:</strong> zona aberta (sensor violado naquela zona).</li>
              <li><strong className="text-white">Tecla apagada:</strong> zona fechada (normal).</li>
              <li><strong className="text-white">Tecla piscando:</strong> zona disparada (o alarme já ocorreu naquela zona).</li>
            </ul>
            <p>Para ver quais zonas estão abertas no momento, pressione a tecla Menu, acesse Sens. abertos (ou o equivalente no seu modelo) e depois Enter. O teclado exibirá os sensores violados.</p>
            <p>Se o LED "Problema" estiver piscando, pressione a tecla F1 uma vez: a tecla numérica correspondente ao problema ficará acesa. Nas centrais ANM, por exemplo, a tecla 1 indica falha na rede elétrica e a tecla 2 indica falha de supervisão (sensor sem comunicação).</p>
            <p>Essa leitura inicial evita que você tente armar o alarme repetidamente enquanto um sensor está aberto, ou que troque a bateria quando o problema é de rede.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Zona aberta — o sensor está violado',
        content: (
          <div className="space-y-4">
            <p>Esta é, de longe, a causa mais comum de alarme que não arma. A central se recusa a armar enquanto houver qualquer zona aberta — é uma proteção para que você não saia de casa com uma porta ou janela desprotegida.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que é uma zona aberta</h3>
            <p>Uma zona é considerada aberta quando o sensor conectado a ela está no estado de "violado". Isso acontece quando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Porta ou janela está aberta:</strong> o ímã do sensor de abertura está longe do contato, e a central interpreta como "porta aberta".</li>
              <li><strong className="text-white">Sensor de presença detectou movimento:</strong> o PIR (infravermelho passivo) acionou e a zona ficou violada. Se ele dispara sem motivo aparente, veja também as <Link to="/blog/alarme-disparando-sozinho-causas-reduzir-falsos-alarmes" className="text-white underline hover:text-slate-300">causas de alarme disparando sozinho</Link>.</li>
              <li><strong className="text-white">Sensor com fio mal instalado:</strong> o contato seco não está fechando o circuito, e a central interpreta a zona como permanentemente aberta.</li>
              <li><strong className="text-white">Sensor sem fio com problema de comunicação:</strong> a central não recebe o sinal de "zona fechada" e mantém a zona aberta por segurança.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar e resolver</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Verifique fisicamente portas e janelas.</strong> Faça uma volta pelo imóvel e confira se tudo está bem fechado. Uma janela entreaberta ou uma porta mal encostada é suficiente para manter a zona aberta.</li>
              <li><strong className="text-white">Consulte as zonas abertas no teclado.</strong> Pressione Menu &gt; Sens. abertos &gt; Enter, anote o número da zona e identifique qual sensor corresponde a ela.</li>
              <li><strong className="text-white">Se for um sensor sem fio,</strong> verifique se a bateria dele está fraca ou se foi movido de posição. Bateria baixa pode impedir a transmissão correta do sinal de "zona fechada".</li>
              <li><strong className="text-white">Se for um sensor com fio,</strong> o problema pode ser contato seco que não fecha o circuito ou fiação invertida. Um técnico pode testar fechando a zona com um pedaço de fio no lugar do sensor para ver o comportamento da central.</li>
              <li><strong className="text-white">Considere a anulação de zonas abertas.</strong> Algumas centrais (como a AMT 8000) permitem anular zonas abertas antes de armar, fazendo a central ignorar aquela zona e armar o restante. Atenção: é uma solução temporária — não deve virar prática regular, porque deixa parte do imóvel desprotegida.</li>
            </ol>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Bateria fraca ou ausente — a central não tem energia',
        content: (
          <div className="space-y-4">
            <p>A bateria da central mantém o sistema funcionando durante uma queda de energia. Mas ela também se desgasta com o tempo — e, quando está fraca ou ausente, a central pode se recusar a armar.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de problema na bateria</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>LED de problema aceso ou piscando no teclado.</li>
              <li>A central não liga mesmo com a energia da tomada presente — em alguns modelos, ela não inicializa sem a bateria conectada.</li>
              <li>A central desarma sozinha após alguns segundos de arme.</li>
              <li>O teclado exibe falha de bateria no menu de problemas.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar e resolver</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Verifique o LED de energia.</strong> Se o LED que indica a presença de energia elétrica estiver apagado ou piscando, o fusível da rede ou a fonte AC da central podem estar com problema. Nesse caso, a falha é na alimentação elétrica, não na bateria.</li>
              <li><strong className="text-white">Verifique a conexão da bateria.</strong> Ela é ligada por dois fios (vermelho e preto). Confira se os terminais estão firmes e sem oxidação.</li>
              <li><strong className="text-white">Verifique a tensão da bateria.</strong> Com um multímetro e a central ligada à energia elétrica, meça nos terminais: uma bateria de chumbo-ácido de 12V em bom estado marca entre 13 e 14 VDC. Abaixo de 12V, ela está descarregada ou danificada.</li>
              <li><strong className="text-white">Se estiver descarregada,</strong> deixe a central conectada à energia por cerca de 24 horas para recarregar. Se depois disso a bateria não mantiver a carga, ela precisa ser substituída. Baterias de centrais de alarme duram, em média, 3 a 5 anos.</li>
            </ol>
            <p><strong className="text-white">Atenção:</strong> em algumas centrais (como a AMT 8000 Lite), a central não liga se a bateria estiver desconectada — mesmo com a energia AC presente. A bateria precisa estar conectada para que a central inicialize.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Falha de comunicação — a central não conecta',
        content: (
          <div className="space-y-4">
            <p>Se a central tem monitoramento (empresa de segurança) ou acesso remoto pelo aplicativo, uma falha de comunicação pode impedir o arme ou gerar alertas de erro.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de falha de comunicação</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>LED de problema piscando e tecla 2 acesa (falha de supervisão): a central não recebe sinal de algum sensor sem fio.</li>
              <li>A central não envia eventos para a empresa de monitoramento ou para o aplicativo.</li>
              <li>O aplicativo mostra a central offline, mesmo com o imóvel conectado à internet.</li>
              <li>A central não responde a comandos remotos de arme e desarme.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar e resolver</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Verifique a conexão de rede (Ethernet).</strong> O cabo está firme na central e no roteador ou switch? Os LEDs da porta de rede estão acesos? O endereço IP da central está correto? Conferir o IP pelo teclado exige entrar na programação da central com a senha do instalador, procedimento que consta no manual do modelo e que, em caso de dúvida, deve ficar com um técnico.</li>
              <li><strong className="text-white">Teste a conectividade com ping.</strong> Em um computador na mesma rede, abra o Prompt de Comando e execute ping seguido do IP da central. Se houver resposta, a central está na rede local; se não houver, o problema é físico (cabo, porta ou switch).</li>
              <li><strong className="text-white">Verifique a conexão GPRS/GSM (se aplicável).</strong> O chip está ativo (com crédito, se for pré-pago)? A antena está bem conectada? Há sinal da operadora no local? A central envia periodicamente uma mensagem de verificação (heartbeat) ao receptor; se ela não chega dentro do intervalo programado (padrão de fábrica: 5 minutos), um evento de falha é gerado.</li>
              <li><strong className="text-white">Verifique DNS e gateway.</strong> Se a central não consegue falar com a nuvem ou com a empresa de monitoramento, confira se o gateway e o DNS estão corretos. Em muitos casos, fixar manualmente o endereço da nuvem ou do receptor IP resolve.</li>
            </ol>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Senha ou teclado com problema',
        content: (
          <div className="space-y-4">
            <p>Se a central rejeita a senha digitada, o problema pode estar no teclado, na senha ou na própria programação da central.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de problema de senha ou teclado</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O teclado exibe "Senha incorreta" ou mensagem equivalente.</li>
              <li>As teclas não respondem ao toque.</li>
              <li>A central aceita a senha para desarmar, mas não arma.</li>
              <li>O teclado está travado ou piscando de forma errática.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar e resolver</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Confirme a senha correta.</strong> Se a senha nunca foi alterada, a de fábrica consta no manual do seu modelo — e é importante trocá-la, porque senhas de fábrica são de conhecimento público.</li>
              <li><strong className="text-white">Verifique se o teclado está no modo correto.</strong> Alguns teclados têm modos de operação diferentes (usuário, instalador, programação). No modo de programação, ele não aceita comandos de arme e desarme.</li>
              <li><strong className="text-white">Se for preciso acessar a programação</strong> para checar se as zonas estão habilitadas ou se alguma configuração impede o arme, isso exige a senha do instalador. Deixe esse passo com um técnico.</li>
              <li><strong className="text-white">Se o teclado não responde,</strong> verifique a conexão dele com a central e se há energia chegando ao teclado. Um teclado sem energia não se comunica com a central.</li>
            </ol>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Teclado exibe "zona aberta"</td><td className="p-3">Menu &gt; Sens. abertos</td><td className="p-3">Porta/janela aberta ou sensor violado</td><td className="p-3">Fechar acessos; verificar sensor</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">LED Problema piscando, tecla 1 acesa</td><td className="p-3">Alimentação elétrica</td><td className="p-3">Falha na rede elétrica ou fonte</td><td className="p-3">Verificar disjuntor e fusível</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">LED Problema piscando, tecla 2 acesa</td><td className="p-3">Supervisão dos sensores sem fio</td><td className="p-3">Sensor sem comunicação ou bateria baixa</td><td className="p-3">Verificar sensor e bateria</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Central não liga nem com energia AC</td><td className="p-3">Bateria conectada?</td><td className="p-3">Bateria ausente ou desconectada</td><td className="p-3">Conectar ou substituir a bateria</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Central não conecta ao app ou ao monitoramento</td><td className="p-3">Cabo de rede, IP, chip GPRS</td><td className="p-3">Falha de comunicação</td><td className="p-3">Testar cabo; verificar IP e chip</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Teclado exibe "Senha incorreta"</td><td className="p-3">Senha digitada e manual do modelo</td><td className="p-3">Senha errada ou teclado com problema</td><td className="p-3">Conferir senha no manual; verificar teclado</td></tr>
                <tr><td className="p-3 font-semibold text-white">Central arma mas desarma sozinha</td><td className="p-3">Zona aberta momentânea ou bateria</td><td className="p-3">Sensor com falha intermitente</td><td className="p-3">Verificar histórico de eventos; testar sensor</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não fique tentando armar repetidamente com zona aberta</h3>
            <p>Se o teclado indica zona aberta, armar repetidamente não resolve — a central vai continuar recusando. Identifique qual zona está aberta e resolva a causa antes de tentar de novo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não anule zonas abertas como prática regular</h3>
            <p>A anulação é uma solução temporária para emergências, como um sensor com defeito que você não consegue consertar naquele momento. Usada como rotina, deixa partes do imóvel desprotegidas e mascara problemas reais (sensor com bateria fraca, fiação com mau contato).</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não desconecte a bateria para "testar"</h3>
            <p>Em algumas centrais, desconectar a bateria impede a central de ligar, mesmo com a energia AC presente. Além disso, a bateria é o que mantém o sistema funcionando durante uma queda de energia — desconectá-la sem necessidade deixa o imóvel vulnerável.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não restaure a central para configurações de fábrica sem orientação</h3>
            <p>O reset de fábrica apaga todas as programações: zonas, senhas, números de telefone, configurações de comunicação. Se o problema é zona aberta ou senha errada, dá para corrigir sem reset. Ele só deve ser considerado depois de esgotar as outras possibilidades e, de preferência, com um técnico.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não abra a central se não tiver experiência</h3>
            <p>Abrir a central expõe você a risco de choque elétrico e pode danificar componentes sensíveis. Se você não tem multímetro, não sabe medir tensões ou não se sente seguro, não abra o equipamento — encaminhe para um técnico especializado.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A triagem pelo teclado e as verificações de bateria e rede podem ser feitas por você. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Zona aberta persistente mesmo com portas e janelas fechadas — pode ser sensor com defeito, fiação rompida ou contato seco mal instalado.</li>
              <li>Bateria que não recarrega após 24 horas conectada à energia — ela precisa ser substituída.</li>
              <li>Central que não conecta à rede mesmo com cabo e IP corretos — pode ser falha na placa de rede ou no módulo GPRS.</li>
              <li>Teclado que não responde ou exibe mensagens inconsistentes — pode ser problema no teclado ou na comunicação com a central.</li>
              <li>Central que reinicia, trava ou desarma sozinha — problema de hardware ou firmware.</li>
              <li>Você não se sente seguro para navegar nos menus ou fazer as verificações.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de alarmes em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. Para evitar que a falha só apareça quando você mais precisa, vale considerar um <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção preventiva</Link>, que inclui a revisão periódica de bateria, sensores e comunicação.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Alarme que não arma tem, na grande maioria dos casos, uma causa identificável, e o teclado da central é o seu principal aliado no diagnóstico. As quatro causas mais comuns são zona aberta, bateria fraca ou ausente, falha de comunicação e senha ou teclado com problema.</p>
            <p>A triagem começa pela leitura do que o teclado indica: teclas acesas (zonas abertas), teclas piscando (zonas disparadas), LED de problema e teclas de diagnóstico. Daí em diante, as verificações são simples: fechar portas e janelas, conferir a bateria, testar a rede e confirmar a senha.</p>
            <p>A regra vale para todos os cenários: não anule zonas abertas como prática regular, não desconecte a bateria para "testar" e não restaure a central para configurações de fábrica antes de esgotar as verificações. Se a triagem não resolveu, a avaliação de um técnico especializado é o caminho mais seguro.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Meu alarme não arma e o teclado mostra "zona aberta". O que faço?',
        answer: 'Verifique fisicamente todas as portas e janelas — uma delas pode estar entreaberta. Depois, no teclado, acesse Menu > Sens. abertos e veja qual zona está violada. Se todos os acessos estiverem fechados e a zona continuar aberta, o sensor pode estar com defeito ou com fiação mal conectada, e é necessário testar o sensor ou a fiação.',
      },
      {
        question: 'Posso armar o alarme com uma zona aberta?',
        answer: 'Algumas centrais permitem anular zonas abertas antes de armar, fazendo a central ignorar temporariamente aquela zona e armar o restante do sistema. Não é recomendado como prática regular, porque deixa uma parte do imóvel desprotegida. Use apenas como solução temporária, até resolver a causa da zona aberta.',
      },
      {
        question: 'A bateria da central de alarme precisa ser trocada com que frequência?',
        answer: 'Em média, a cada 3 a 5 anos. A bateria é um consumível e perde capacidade com o tempo. Se a central não mantém a operação durante uma queda de energia, ou se a bateria não recarrega após 24 horas ligada à energia, é hora de substituí-la.',
      },
      {
        question: 'A central não liga nem com a energia da tomada. O que pode ser?',
        answer: 'Verifique se a bateria está conectada: em algumas centrais, ela não liga sem a bateria, mesmo com a energia AC presente. Se a bateria estiver conectada e a central continuar sem ligar, verifique o fusível da rede e a fonte AC. Se o fusível estiver queimado, a substituição exige um técnico.',
      },
      {
        question: 'O alarme não arma e o LED "Problema" está piscando. O que significa?',
        answer: 'Pressione a tecla F1 no teclado: a tecla numérica que acender corresponde ao problema. Nas centrais ANM, a tecla 1 indica falha na rede elétrica e a tecla 2 indica falha de supervisão (sensor sem comunicação ou bateria baixa). Se a tecla 2 estiver acesa, verifique a bateria e a comunicação dos sensores sem fio.',
      },
      {
        question: 'Zona aberta pode ser problema de fiação?',
        answer: 'Sim. Se o sensor é com fio e a central indica zona aberta mesmo com a porta ou janela fechada, pode haver fiação rompida, contato seco mal instalado ou fio invertido. Um técnico pode testar fechando a zona com um pedaço de fio no lugar do sensor para verificar o comportamento da central.',
      },
    ],
    internalLink: {
      text: 'Seu alarme não está armando? Precisa de ajuda para identificar a causa?',
      url: '/servicos/instalacao-de-alarmes/',
      linkText: 'Ver Instalação de Alarmes',
    },
    whatsappMessage: 'Vim do blog e meu alarme não está armando',
    ctaFinal: {
      title: 'Seu alarme não está armando? Precisa de ajuda para identificar a causa?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de alarmes em Curitiba e Região Metropolitana, com prioridade para que o seu sistema volte a proteger o imóvel o mais rápido possível.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'cerca-eletrica-dispara-depois-da-chuva-isoladores-fuga-corrente-instalacao',
    slug: 'cerca-eletrica-dispara-depois-da-chuva-isoladores-fuga-corrente-instalacao',
    title: 'Cerca Elétrica Dispara Quando Chove: Causas e Como Resolver',
    metaTitle: 'Cerca Elétrica Dispara Quando Chove: Causas e Como Resolver',
    metaDescription: 'Cerca elétrica disparando quando chove? Veja as causas (isoladores, fuga de corrente, aterramento e vegetação) e como diagnosticar antes de chamar o técnico.',
    h1: 'Cerca elétrica dispara depois da chuva: isoladores, fuga de corrente ou instalação',
    category: 'Cerca Elétrica',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-16',
    updatedDate: '2026-11-10',
    summary: 'Cerca elétrica que dispara depois da chuva não é normal: a água é o agente revelador de um problema de isolamento ou manutenção. As causas mais comuns são isolador rachado ou ressecado (a mais frequente), fuga de corrente no perímetro, aterramento inadequado, vegetação encostando nos fios e umidade no eletrificador.',
    intro: 'Uma cerca elétrica que dispara depois da chuva — ou durante ela — está revelando um problema de isolamento ou manutenção que fica mascarado no tempo seco. A água da chuva, por si só, não é a causa do disparo: ela é o agente revelador. Quando a umidade entra em contato com um ponto falho do sistema, a corrente de alta tensão encontra um caminho para o solo (fuga) e a central interpreta isso como uma violação do perímetro, disparando o alarme. A boa notícia é que, na maioria dos casos, o problema é identificável e solucionável sem substituir a central. A triagem abaixo ajuda você a distinguir entre chuva normal (que não deveria causar disparo) e problema real: isolador rachado, fuga de corrente, aterramento inadequado ou vegetação encostando nos fios.',
    sections: [
      {
        h2: 'Primeiro: entenda por que a chuva revela o problema',
        content: (
          <div className="space-y-4">
            <p>A Intelbras, em seu material técnico "TOP 10 Problemas de Cercas Elétricas", aponta a causa de forma direta: "Central dispara com chuva e/ou neblina. Causa: Instalação da cerca susceptível a fuga / Choque muito forte para cercas de perímetro pequeno / isolador da haste com fissuras, rachaduras segurando umidade, fuga no perímetro onde deve checar os fios de inox estão com 'barriga'."</p>
            <p>Em fóruns técnicos da Intelbras, a avaliação de técnicos converge: "os isoladores normalmente são a causa mais frequente de disparos que ocorrem na chuva". A lógica é simples: isoladores rachados, ressecados pelo sol ou acumulando água criam um caminho de fuga para a corrente de alta tensão quando estão molhados.</p>
            <p>Em tempo seco, a resistência elétrica do ar e dos materiais isolantes é alta o suficiente para conter a corrente de alta tensão nos fios da cerca. Quando chove:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">A umidade no ar aumenta a condutividade elétrica.</strong> Pequenas fugas que não aconteciam no seco começam a acontecer.</li>
              <li><strong className="text-white">Isoladores rachados ou com fissuras seguram umidade.</strong> A água penetra nas fissuras e cria um caminho condutor entre o fio de alta tensão e a haste metálica (que está aterrada).</li>
              <li><strong className="text-white">Vegetação molhada encosta nos fios.</strong> Folhas e galhos que estavam secos e afastados se tornam condutores quando encharcados.</li>
              <li><strong className="text-white">O solo encharcado altera o aterramento.</strong> Em alguns casos o aterramento fica mais eficiente; em outros, a água acumulada cria caminhos de fuga inesperados.</li>
            </ul>
            <p>A Belgo Arames, fabricante de arames e soluções para cercas, alerta que "chuvas intensas afetam diretamente o funcionamento das cercas elétricas" e que "condições climáticas extremas, como altas taxas de umidade e incidência de raios, podem comprometer o desempenho das cercas elétricas, aumentando o risco de curto-circuito e danos aos componentes do sistema".</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Isolador rachado, ressecado ou com fissuras — a causa mais frequente',
        content: (
          <div className="space-y-4">
            <p>O isolador é a peça que impede que o fio de alta tensão entre em contato direto com a haste metálica (que está aterrada). Quando o isolador está íntegro, a corrente passa pelo fio e retorna à central sem encontrar caminho para o solo. Quando ele está danificado, a corrente escapa.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Por que o isolador falha na chuva</h3>
            <p>O isolador fica exposto ao sol e à chuva durante anos. O sol resseca o plástico, criando microfissuras. A chuva, então, penetra nessas fissuras e a água, que é condutora, cria um caminho elétrico entre o fio e a haste. O resultado é a fuga de corrente e o disparo da central.</p>
            <p>A Belgo Arames recomenda isoladores fabricados com plástico virgem e equipados com filtro ultravioleta (UV), que "evitam o ressecamento devido à exposição solar e o acúmulo excessivo de água".</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Faça uma inspeção visual dos isoladores, com a cerca desligada na central.</strong> Procure rachaduras, fissuras, pontos esbranquiçados ou deformações. Passe a mão para sentir se a superfície está áspera ou trincada.</li>
              <li><strong className="text-white">Observe o comportamento com a cerca ligada, sem encostar nela.</strong> Em dia seco e depois em dia de chuva, observe à distância segura, sem tocar nos fios nem nas hastes, e nunca durante tempestade com raios, se há estalos ou faíscas saindo dos isoladores. Em fóruns técnicos, usuários relatam exatamente isso: as cercas dos vizinhos estalam, mas a sua, que tem isoladores danificados, dispara silenciosamente.</li>
              <li><strong className="text-white">Substitua os isoladores suspeitos por modelos reforçados anti-UV.</strong> A recomendação técnica é usar isoladores de qualidade, com proteção UV, que resistem melhor à exposição solar e não seguram umidade.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>Se encontrar isoladores rachados ou ressecados, a substituição é a solução. Não tente "consertar" o isolador com fita isolante ou produtos improvisados — a fita também se deteriora com a chuva e o problema volta. A substituição é simples e barata, e pode ser feita pelo próprio morador (com a cerca desligada na central) ou por um técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Fuga de corrente no perímetro (fios com "barriga" ou em contato com estruturas)',
        content: (
          <div className="space-y-4">
            <p>Além dos isoladores, a própria instalação da cerca pode ter pontos de fuga que só se manifestam na chuva. A Intelbras aponta como causa "fuga no perímetro onde deve checar os fios de inox estão com 'barriga'". "Barriga" é o termo usado para fios que estão frouxos, com folga ou desalinhados, o que aumenta a chance de encostarem em estruturas metálicas ou em outros fios.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Tipos de fuga no perímetro</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Fio encostando em calha, grade ou estrutura metálica.</strong> A estrutura está aterrada (ou em contato com o solo) e cria um caminho de fuga.</li>
              <li><strong className="text-white">Fio encostando em outro fio.</strong> Dois fios de alta tensão se tocando podem causar curto-circuito, especialmente se um deles estiver com isolamento danificado.</li>
              <li><strong className="text-white">Fio com isolamento rompido ou oxidado.</strong> O isolamento pode ter se desgastado com o tempo, expondo o condutor.</li>
              <li><strong className="text-white">Cabo de alta isolação passando junto ao fio de retorno.</strong> Em alguns casos, os dois cabos percorrem o mesmo conduíte ou tubulação, o que pode causar interferência e fuga.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Percorra o perímetro visualmente, com a cerca desligada na central.</strong> Procure fios frouxos, em contato com estruturas metálicas, ou com isolamento danificado. Verifique especialmente os pontos de fixação e as curvas.</li>
              <li><strong className="text-white">Verifique se o fio tem "barriga".</strong> São trechos em que o fio está visivelmente mais baixo ou com folga, aumentando a chance de contato com vegetação ou estruturas.</li>
              <li><strong className="text-white">Peça ao técnico a medição da resistência de isolamento.</strong> Ela é feita com a cerca desconectada da central, preferencialmente com um megômetro (instrumento específico), medindo a resistência entre o fio e o solo. Valores muito baixos indicam fuga.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>Qualquer ajuste nos fios deve ser feito com a cerca desligada na central.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Reestique os fios que estiverem frouxos, usando conectores adequados.</li>
              <li>Substitua trechos de fio com isolamento rompido ou oxidado.</li>
              <li>Afaste os fios de estruturas metálicas ou instale isoladores adicionais nos pontos de contato.</li>
              <li>Separe fisicamente o cabo de alta tensão do cabo de retorno — eles não devem percorrer o mesmo conduíte.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Aterramento inadequado ou mal localizado',
        content: (
          <div className="space-y-4">
            <p>O aterramento é um componente essencial da cerca elétrica. Ele serve para fechar o circuito (a corrente sai pela cerca, passa pelo corpo de quem toca e retorna ao solo, encontrando o aterramento da central) e para proteger o equipamento contra descargas atmosféricas. Um aterramento mal feito ou localizado de forma inadequada pode causar disparos falsos, especialmente na chuva.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Problemas comuns de aterramento</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Haste muito curta ou poucas hastes.</strong> A recomendação técnica é haste de aço galvanizado de 2 metros de profundidade por joule de energia liberada pelo eletrificador, com espaçamento de 3 metros entre cada haste. Para eletrificadores de 1 a 3 joules, o ideal é formar um triângulo com no mínimo três hastes.</li>
              <li><strong className="text-white">Aterramento compartilhado com outros sistemas.</strong> A Intelbras alerta que "problema no aterramento (não eficaz)" é uma causa de disparos falsos e de danos por descarga elétrica. O aterramento da cerca deve ser exclusivo, distante no mínimo 30 metros de qualquer outro aterramento (antenas, central de alarme, rede elétrica).</li>
              <li><strong className="text-white">Local seco ou inadequado.</strong> O aterramento precisa estar em local úmido para funcionar bem. Se as hastes estiverem em solo muito seco e arenoso, a resistência de terra fica alta e o sistema pode disparar falsamente. A recomendação é procurar sempre um local mais úmido para fixação da haste.</li>
              <li><strong className="text-white">Corrosão das hastes ou conexões.</strong> Com o tempo, as hastes de cobre ou aço cobreado podem oxidar, aumentando a resistência. A oxidação das conexões também é um problema comum.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Verifique a localização e o número de hastes.</strong> O aterramento da cerca deve estar separado de qualquer outro aterramento, em local úmido, com pelo menos três hastes espaçadas 3 metros entre si (para eletrificadores de 1 a 3 J).</li>
              <li><strong className="text-white">Verifique o estado das hastes e conexões.</strong> Procure por oxidação, corrosão ou conexões soltas.</li>
              <li><strong className="text-white">Meça a resistência de terra com um terrômetro</strong> (instrumento específico). Valores acima de 10 ohms indicam aterramento ineficaz.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>Se o aterramento estiver inadequado, a correção exige cravar novas hastes em local úmido, refazer as conexões com cabo de cobre e garantir que o sistema esteja isolado de outros aterramentos. Esse é um serviço que exige ferramentas específicas e conhecimento técnico — não é recomendado fazer por conta própria.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Vegetação encostando nos fios',
        content: (
          <div className="space-y-4">
            <p>Vegetação encostando nos fios da cerca é uma causa clássica de disparo na chuva. No tempo seco, a vegetação tem alta resistência elétrica e não causa fuga. Quando molhada, a resistência cai drasticamente, e a corrente escapa para o solo através das folhas e galhos.</p>
            <p>A Belgo Arames alerta que "vegetação em contato com o arame aumenta a resistência elétrica e reduz a voltagem" do sistema. Em fóruns técnicos, a recomendação é "impedir que a vegetação encoste na fiação da cerca eletrificada, uma vez que isto poderá causar fugas elétricas e, portanto, disparos aleatórios".</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar</h3>
            <p>Percorra o perímetro da cerca e verifique se há galhos, folhas, trepadeiras ou mato alto encostando nos fios. Preste atenção especial aos pontos em que a vegetação cresceu durante a primavera e o verão — o crescimento pode ter aproximado galhos dos fios sem que você perceba.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Faça a poda da vegetação que estiver encostando nos fios. Desligue a cerca antes de podar — a recomendação é "desligar a cerca para eventuais podas de vegetação e/ou manutenção dos fios".</li>
              <li>Mantenha uma faixa de segurança de pelo menos 30 a 50 cm entre a vegetação e os fios.</li>
              <li>Faça a manutenção da vegetação regularmente — pelo menos uma vez por semana em períodos de crescimento intenso, ou após chuvas intensas e ventos fortes.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 5: Umidade no eletrificador ou na fiação de conexão',
        content: (
          <div className="space-y-4">
            <p>A central de choque (eletrificador) precisa estar abrigada do sol e da chuva. Se o equipamento estiver exposto ou em local úmido, a umidade pode penetrar nos componentes internos e causar disparos falsos.</p>
            <p>A Intelbras orienta que o produto "deve ser fixado em local protegido do sol, chuva e umidade". Manuais de fabricantes de eletrificadores rurais reforçam: "procure um lugar onde o aparelho fique abrigado do sol e da chuva. Se for fora do galpão, construir um abrigo". Além do eletrificador, a fiação de conexão entre a central e a cerca também pode ser afetada pela umidade. Se o cabo de alta isolação estiver danificado ou se os conectores estiverem oxidados, a chuva pode causar fuga nessa conexão.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Verifique se o eletrificador está em local abrigado — coberto, ventilado e protegido de respingos de chuva.</li>
              <li>Inspecione a fiação de conexão entre a central e a cerca — procure por isolamento danificado, conectores oxidados ou emendas mal feitas.</li>
              <li>Verifique se há água acumulada próxima ao eletrificador ou nos conduítes de passagem dos cabos.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Instale o eletrificador em local abrigado (dentro de casa, em uma caixa de proteção ou em um abrigo construído para esse fim).</li>
              <li>Substitua a fiação de conexão danificada e os conectores oxidados.</li>
              <li>Vede os conduítes para evitar entrada de água.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dispara só na chuva, tempo seco OK</td><td className="p-3">Isoladores (visual: rachaduras, fissuras)</td><td className="p-3">Isolador rachado segurando umidade</td><td className="p-3">Substituir isoladores por modelos anti-UV</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dispara com chuva forte e vento</td><td className="p-3">Vegetação encostando nos fios</td><td className="p-3">Vegetação molhada conduzindo corrente</td><td className="p-3">Poda técnica (desligar cerca antes)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dispara mesmo com cerca limpa e isoladores OK</td><td className="p-3">Aterramento (número de hastes, localização)</td><td className="p-3">Aterramento inadequado ou compartilhado</td><td className="p-3">Verificar/corrigir aterramento com técnico</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dispara após chuva, com estalos audíveis</td><td className="p-3">Fios com "barriga" ou em contato com estruturas</td><td className="p-3">Fuga no perímetro</td><td className="p-3">Reestirar fios, afastar de estruturas metálicas</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dispara com neblina ou alta umidade</td><td className="p-3">Isoladores + aterramento</td><td className="p-3">Isolamento comprometido</td><td className="p-3">Revisar isoladores e aterramento</td></tr>
                <tr><td className="p-3 font-semibold text-white">Central dispara sozinha, sem chuva</td><td className="p-3">Verificar sensibilidade e aprendizado</td><td className="p-3">Sensibilidade muito alta ou aprendizado incorreto</td><td className="p-3">Reajustar sensibilidade; refazer aprendizado</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não aumente a sensibilidade da central para "compensar" a chuva</h3>
            <p>A tentação de aumentar a sensibilidade da cerca para que ela "sinta melhor" o toque é um erro. Sensibilidade mais alta significa que qualquer fuga mínima (umidade, vegetação, isolador com microfissura) será interpretada como violação, e a cerca vai disparar ainda mais. A Intelbras orienta "diminuir a tensão dos pulsos da cerca" quando o perímetro é pequeno e a tensão está muito alta, pois isso também pode causar disparos.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não desligue o alarme para "resolver" o barulho</h3>
            <p>Desligar o alarme silencia o problema, mas mantém a cerca inoperante ou com fuga. Se a cerca dispara por fuga de corrente, desligar o alarme não corrige a fuga — e você fica sem a proteção. O disparo é um sintoma; a causa precisa ser corrigida.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não use fita isolante ou improvisos para "consertar" isoladores</h3>
            <p>Fita isolante comum não é adequada para alta tensão e se deteriora rapidamente com a chuva e o sol. O problema volta em poucos dias. A substituição do isolador por um modelo reforçado anti-UV é a solução correta e barata.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não faça poda de vegetação com a cerca ligada</h3>
            <p>A recomendação técnica é desligar a cerca antes de podar a vegetação próxima aos fios. Podar com a cerca ligada expõe você a choques e pode causar danos ao sistema.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não meça a tensão dos fios com multímetro comum</h3>
            <p>Os pulsos de uma cerca elétrica são de alta tensão. Um multímetro comum não foi feito para esse tipo de medição: pode ser danificado e causar acidente. A medição de tensão exige instrumento específico para cerca elétrica e conhecimento técnico — se for necessária, deixe com um profissional.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não compartilhe o aterramento da cerca com outros sistemas</h3>
            <p>O aterramento da cerca elétrica deve ser exclusivo. Compartilhar o aterramento com a central de alarme, antena de TV, rede elétrica ou outros sistemas é uma causa comum de disparos falsos e pode danificar equipamentos em caso de descarga elétrica.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A triagem visual — verificar isoladores, vegetação e abrigo do eletrificador — pode ser feita por você, com a cerca desligada na central. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Substituição de isoladores em hastes de difícil acesso ou em cercas com muitos pontos.</li>
              <li>Correção de aterramento — exige cravar novas hastes, refazer conexões e medir a resistência de terra com equipamento específico.</li>
              <li>Fuga de corrente persistente que não é resolvida com a limpeza de vegetação e substituição de isoladores.</li>
              <li>Fios com isolamento danificado que precisam ser substituídos em trechos longos.</li>
              <li>Eletrificador com danos internos (após descarga elétrica ou infiltração de água).</li>
              <li>Sistema com mais de 5 anos sem manutenção preventiva — uma revisão completa identifica múltiplos pontos de desgaste antes que o sistema pare de proteger.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de cercas elétricas em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica se o problema é de isolador, fuga de corrente, aterramento ou instalação — e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Cerca elétrica disparando depois da chuva não é normal — é um sinal de que o sistema tem um ponto de fuga que a umidade está revelando. As causas mais comuns são: isolador rachado ou ressecado (a mais frequente, segundo técnicos em fóruns da Intelbras), fuga de corrente no perímetro (fios com "barriga" ou em contato com estruturas metálicas), aterramento inadequado (hastes insuficientes, local seco ou aterramento compartilhado) e vegetação encostando nos fios.</p>
            <p>A triagem começa pela inspeção visual dos isoladores — procure por rachaduras e fissuras — e pela verificação da vegetação que possa estar encostando nos fios. Se esses dois pontos estiverem OK, o problema pode estar no aterramento, que exige verificação técnica.</p>
            <p>E a regra que vale para todos os cenários: não aumente a sensibilidade da central para "compensar" a chuva, não desligue o alarme como solução e não compartilhe o aterramento da cerca com outros sistemas. Essas ações mascaram o problema e podem deixar o imóvel desprotegido.</p>
            <p>Se o problema se repete a cada chuva e você está repensando a proteção do muro, vale conferir o comparativo <Link to="/blog/cerca-eletrica-x-concertina-diferenca" className="text-white underline hover:text-slate-300">cerca elétrica x concertina</Link>. E para que isolador, vegetação e aterramento não sejam lembrados só quando o alarme dispara, um <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">contrato de manutenção preventiva</Link> inclui essas revisões periodicamente.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Cerca elétrica disparando na chuva é normal?',
        answer: 'Não. Uma cerca elétrica instalada corretamente e com manutenção em dia não deve disparar com a chuva. Se ela dispara toda vez que chove, há um problema de isolamento, fuga de corrente ou aterramento que precisa ser corrigido. A chuva é o agente que revela o problema — não a causa dele.',
      },
      {
        question: 'Qual a causa mais frequente de cerca elétrica disparando na chuva?',
        answer: 'Segundo técnicos em fóruns da Intelbras, os isoladores são a causa mais frequente de disparos que ocorrem na chuva. Isoladores com fissuras, rachaduras ou ressecamento pelo sol seguram umidade e criam um caminho de fuga para a corrente de alta tensão. A substituição por isoladores reforçados anti-UV resolve a maioria dos casos.',
      },
      {
        question: 'Como saber se o problema é isolador ou aterramento?',
        answer: 'Se a cerca dispara apenas na chuva e para no tempo seco, a causa mais provável é isolador (a umidade cria o caminho de fuga). Se a cerca dispara mesmo com isoladores em bom estado e vegetação limpa, o problema pode ser aterramento inadequado. A medição de resistência de isolamento (megômetro) e de aterramento (terrômetro), feita por um técnico, ajuda a distinguir entre fuga de isolamento e aterramento ineficaz.',
      },
      {
        question: 'Posso testar a cerca elétrica sozinho?',
        answer: 'Você pode fazer inspeção visual de isoladores, vegetação e abrigo do eletrificador, sempre com a cerca desligada na central. Não meça a tensão dos fios com multímetro comum: os pulsos da cerca são de alta tensão e podem danificar o aparelho e causar acidentes. A medição de tensão, de resistência de isolamento e de aterramento exige instrumentos específicos (voltímetro para cerca elétrica, megômetro, terrômetro) e conhecimento técnico. Se não se sentir seguro, chame um técnico.',
      },
      {
        question: 'Cerca elétrica dispara na chuva e o alarme toca. Devo desligar a cerca?',
        answer: 'Desligar a cerca silencia o alarme, mas não corrige o problema. Se a cerca dispara por fuga de corrente, ela continua inoperante (ou com fuga) mesmo com o alarme desligado. O ideal é identificar a causa — isolador, vegetação, aterramento — e corrigi-la. Se você precisa desligar temporariamente para fazer manutenção, lembre-se de religar depois e testar o funcionamento.',
      },
      {
        question: 'Com que frequência devo fazer manutenção na cerca elétrica?',
        answer: 'A recomendação técnica é fazer inspeções visuais e funcionais pelo menos uma vez por semana, além de verificações após chuvas intensas ou ventos fortes. Em sistemas mais intensivos, o ideal é o monitoramento contínuo da voltagem. A manutenção preventiva completa (substituição de isoladores, reaperto de conexões, limpeza de vegetação) deve ser feita a cada 3 a 6 meses.',
      },
    ],
    internalLink: {
      text: 'Sua cerca elétrica está disparando na chuva? Precisa de diagnóstico técnico?',
      url: '/servicos/cerca-eletrica/',
      linkText: 'Ver Cerca Elétrica',
    },
    whatsappMessage: 'Vim do blog e minha cerca elétrica está disparando na chuva',
    ctaFinal: {
      title: 'Sua cerca elétrica está disparando na chuva? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de cercas elétricas em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'cancela-ou-catraca-travou-diagnostico-rapido',
    slug: 'cancela-ou-catraca-travou-diagnostico-rapido',
    title: 'Cancela ou Catraca Travou: Diagnóstico Rápido por Sintoma',
    metaTitle: 'Cancela ou Catraca Travou: Diagnóstico Rápido por Sintoma',
    metaDescription: 'Cancela ou catraca travou e a entrada parou? Siga o diagnóstico por sintoma (haste, tag, fotocélula, laço, display, solenoide) e saiba quando chamar o técnico.',
    h1: 'Cancela ou catraca travou: diagnóstico rápido para não parar a entrada',
    category: 'Cancelas e Catracas',
    readTime: '9 min de leitura',
    publishedDate: '2026-10-19',
    updatedDate: '2026-11-10',
    summary: 'Cancela ou catraca travada para a portaria inteira. Este guia organiza o diagnóstico por sintoma: haste parada no meio do curso, tag sem comando, fotocélula, laço indutivo, solenoide e display de erro. Mostra o que dá para verificar com segurança e quando chamar manutenção de cancela e catraca em Curitiba.',
    intro: 'Uma cancela ou catraca travada não é só um equipamento com defeito: é a portaria inteira parada. Em um condomínio, a fila se forma na guarita em minutos. Em um estacionamento comercial, cada veículo retido é receita perdida e reclamação acumulada. Em uma empresa, o acesso de colaboradores e visitantes trava junto com o equipamento. A diferença entre resolver o problema em minutos ou em horas está quase sempre na triagem correta: muitos travamentos têm causas simples e identificáveis, como um obstáculo na fotocélula, um laço indutivo que perdeu a sintonia, uma tag que não está sendo lida ou um solenoide que não libera o giro. Outros são sintomas de desgaste que exige manutenção especializada.',
    sections: [
      {
        h2: 'Como fazer a triagem: por sintoma, do visível ao técnico',
        content: (
          <div className="space-y-4">
            <p>Este guia organiza o diagnóstico por sintoma — o que você está vendo no equipamento — para que a triagem seja rápida e segura. A regra é começar pelo que é visível e não invasivo, e só avançar para verificações técnicas quando o problema não se resolve na superfície. Para manutenção de cancela e catraca em Curitiba, o diagnóstico local evita a troca desnecessária de peças e reduz o tempo de parada.</p>
            <p>Se a entrada trava com frequência nos horários de pico, o problema pode não ser defeito, e sim um fluxo acima do que o equipamento suporta. Veja como <Link to="/blog/cancela-automatica-condominio-empresa-como-dimensionar-fluxo" className="text-white underline hover:text-slate-300">dimensionar o fluxo de veículos de uma cancela automática</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Antes de tudo: segurança e limites do que você pode fazer',
        content: (
          <div className="space-y-4">
            <p>Cancela e catraca têm partes móveis motorizadas e componentes elétricos. Antes de qualquer verificação:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Não coloque as mãos no mecanismo</strong> com o equipamento energizado.</li>
              <li><strong className="text-white">Não force a haste ou o braço da catraca</strong> manualmente quando o equipamento estiver travado — isso pode danificar engrenagens, solenoides e o motor.</li>
              <li><strong className="text-white">Não abra o painel elétrico se não tiver experiência.</strong> A maioria dos fabricantes recomenda que a manutenção seja feita por pessoal tecnicamente competente.</li>
              <li><strong className="text-white">Se houver cheiro de queimado, fumaça ou faísca,</strong> desligue a alimentação no disjuntor e chame assistência imediatamente.</li>
            </ul>
            <p>O que você pode fazer com segurança: inspeção visual, limpeza externa de sensores, verificação de obstáculos e leitura de indicadores no display.</p>
          </div>
        ),
      },
      {
        h2: 'Sintoma 1: A haste da cancela para no meio do curso (não abre ou não fecha completamente)',
        content: (
          <div className="space-y-4">
            <p>Quando a haste para no meio do caminho, o problema está quase sempre em um dispositivo de segurança que está sendo acionado ou em uma referência de posição que se perdeu.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Causas prováveis</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Fotocélula obstruída ou desalinhada.</strong> A fotocélula é o sensor que impede a cancela de fechar sobre um veículo ou pessoa. Se houver qualquer obstáculo entre o transmissor e o receptor — inclusive sujeira, folhas ou um objeto esquecido — a cancela interpreta como presença e interrompe o movimento. Se as lentes estiverem desalinhadas, o feixe não chega ao receptor e o comportamento é o mesmo.</li>
              <li><strong className="text-white">Fim de curso desregulado ou com mau contato.</strong> O fim de curso é o sensor que informa à central onde a haste deve parar (totalmente aberta e totalmente fechada). Se ele perder a referência — por desgaste, mau contato ou reprogramação — a haste para antes do ponto correto ou não completa o ciclo.</li>
              <li><strong className="text-white">Obstáculo físico no trilho ou na cremalheira.</strong> Sujeira acumulada, uma pedra pequena ou o desalinhamento da própria haste podem fazer o motor "sentir" resistência e interromper o movimento como medida de proteção.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que verificar primeiro</h3>
            <p>Limpe as lentes da fotocélula com um pano seco, confirme visualmente se elas estão alinhadas uma com a outra e remova qualquer objeto entre elas. Se a haste voltar a completar o curso, o problema era obstrução ou desalinhamento. Se continuar parando, o fim de curso ou o mecanismo precisam de avaliação técnica.</p>
          </div>
        ),
      },
      {
        h2: 'Sintoma 2: A tag ou o controle não dá comando (a cancela não reage ao acionamento)',
        content: (
          <div className="space-y-4">
            <p>Se você aproxima a tag, aperta o controle ou digita o código, e a cancela não faz nada, o problema pode estar na identificação (o equipamento não está lendo a credencial) ou no receptor (a central não está recebendo o comando).</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Causas prováveis</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Tag ou cartão com problema.</strong> A tag pode estar danificada, sem leitura, com bateria fraca (no caso de tags ativas) ou fora do alcance do leitor. Teste com outra tag ou outro cartão cadastrado. Se outra credencial funcionar, o problema é a tag específica.</li>
              <li><strong className="text-white">Leitor desalinhado ou sujo.</strong> O leitor de proximidade (RFID) ou o leitor de código pode estar sujo, desalinhado ou com mau contato. Limpe a superfície do leitor e verifique se há algum obstáculo físico na frente dele.</li>
              <li><strong className="text-white">Receptor ou central sem receber o comando.</strong> Se a cancela funciona com o botão interno (na guarita ou no painel), mas não com a tag ou o controle, o problema está no receptor ou na central de comando — não no motor nem no mecanismo. Nesse caso, a verificação exige acesso ao painel e conhecimento da central.</li>
              <li><strong className="text-white">Controle remoto sem bateria ou fora de sintonia.</strong> Se o controle remoto não funciona, mas a tag funciona, verifique a bateria do controle e, se necessário, refaça a memorização no receptor.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que verificar primeiro</h3>
            <p>Teste com outra credencial (outra tag ou outro controle). Se outra funcionar, o problema é a credencial original. Se nenhuma funcionar, limpe o leitor e verifique se a cancela responde ao botão interno.</p>
          </div>
        ),
      },
      {
        h2: 'Sintoma 3: A fotocélula não está funcionando (a cancela não fecha ou fecha e reabre)',
        content: (
          <div className="space-y-4">
            <p>Este é um dos sintomas mais específicos e um dos mais perigosos se ignorado, porque a fotocélula é o dispositivo de segurança anti-esmagamento. Se ela não está funcionando, a cancela pode fechar sobre um veículo ou uma pessoa.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como confirmar que o problema é a fotocélula</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Teste de bloqueio do feixe.</strong> Peça a alguém para comandar o fechamento enquanto você bloqueia o feixe entre transmissor e receptor com a mão ou um objeto, mantendo-se sempre fora do trajeto da haste. Se a cancela não parar nem reverter, a fotocélula não está sendo lida pela central. Nunca coloque o corpo ou a mão no caminho da haste para testar.</li>
              <li><strong className="text-white">Lentes e LED.</strong> Verifique se as lentes estão limpas e se o LED do receptor está aceso (na maioria dos modelos, um LED indica alinhamento e detecção).</li>
              <li><strong className="text-white">Cabo da fotocélula.</strong> Verifique, apenas visualmente, se o cabo está firme e sem trechos rompidos ou oxidados. Mexer nas conexões da central é serviço técnico.</li>
            </ul>
            <p>Se a fotocélula não responde ao teste, o problema pode ser desalinhamento, sujeira, fiação ou falha no próprio sensor. A substituição do sensor é necessária se ele estiver defeituoso. <strong className="text-white">Não desative a fotocélula para "resolver" o travamento</strong> — isso elimina a proteção anti-esmagamento e cria risco de acidente.</p>
          </div>
        ),
      },
      {
        h2: 'Sintoma 4: O laço indutivo não detecta o veículo (a cancela não abre na aproximação)',
        content: (
          <div className="space-y-4">
            <p>O laço indutivo é o sensor instalado no piso que detecta a presença de veículos por variação do campo magnético. Quando ele não detecta o carro, a cancela não recebe o comando de abertura — e o motorista fica parado na frente da haste.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Causas prováveis</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Laço danificado ou com mau contato.</strong> O fio do laço indutivo fica embutido no piso e pode se romper com o desgaste, com obras ou com infiltração. Se o laço estiver aberto (fio rompido), o detector não funciona.</li>
              <li><strong className="text-white">Interferência de metal próximo.</strong> Uma malha de aço ou estrutura metálica muito próxima ao laço reduz o campo magnético e prejudica a detecção.</li>
              <li><strong className="text-white">Detector desregulado ou com falha.</strong> O módulo detector pode estar descalibrado ou com falha eletrônica. Em alguns casos, o veículo permanece sobre o laço por muito tempo e o detector deixa de detectá-lo, porque alguns modelos têm tempo máximo de presença.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que verificar primeiro</h3>
            <p>Observe se o LED do detector de laço acende quando um veículo se aproxima. Se não acender, o laço pode estar rompido ou o detector com falha. Se acender mas a cancela não abrir, o problema está na comunicação entre o detector e a central. A verificação do laço exige equipamento de teste e, muitas vezes, a substituição do laço no piso — um serviço técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Sintoma 5: A catraca não libera o giro (display aponta erro ou solenoide não aciona)',
        content: (
          <div className="space-y-4">
            <p>Na catraca, o travamento tem um componente eletromecânico central: o solenoide de liberação. Quando a placa recebe a autorização de acesso, ela energiza o solenoide, que destrava o mecanismo e permite o giro do braço. Se o solenoide não aciona, o braço fica travado mesmo com a credencial válida.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Causas prováveis</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Solenoide com bobina queimada ou sem alimentação.</strong> A Intelbras orienta que, quando o solenoide não libera ou trava o braço, o técnico verifique a bobina, a tensão que sai da placa e chega ao solenoide, teste o funcionamento com alimentação externa de 24V e analise o alinhamento da peça. Se o solenoide não responde nem com alimentação externa, ele precisa ser substituído. Esses testes são elétricos e devem ser feitos por técnico.</li>
              <li><strong className="text-white">Solenoide desalinhado ou com desgaste.</strong> O pino e a mola de retorno do solenoide se desgastam com o uso. Um solenoide desalinhado pode travar o braço mesmo estando eletricamente bom.</li>
              <li><strong className="text-white">Mecanismo com atrito ou desalinhamento.</strong> Barulhos, travamentos ou giro pesado podem indicar torque incorreto nos parafusos de fixação, falta de lubrificação ou desalinhamento do mecanismo com os demais componentes da catraca.</li>
              <li><strong className="text-white">Display com código de erro.</strong> Se o display da catraca mostra um código de erro, ele é a primeira pista. Os códigos variam conforme o modelo — consulte o manual do fabricante. Em alguns modelos, o display indica o estado do solenoide e da liberação do giro.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que verificar primeiro</h3>
            <p>Leia o display e anote o código (se houver). Teste com outra credencial válida. Se o display indicar acesso liberado mas o braço não girar, o problema está no solenoide ou no mecanismo — não na leitura da credencial. A substituição ou o ajuste do solenoide exige um técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Haste para no meio do curso</td><td className="p-3">Fotocélula limpa e alinhada?</td><td className="p-3">Obstrução ou desalinhamento da fotocélula</td><td className="p-3">Limpar lentes e remover obstáculos</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Haste não completa a abertura ou o fechamento</td><td className="p-3">Fim de curso com mau contato?</td><td className="p-3">Fim de curso desregulado</td><td className="p-3">Não forçar; chamar técnico para reprogramar</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tag não dá comando</td><td className="p-3">Outra tag funciona?</td><td className="p-3">Tag danificada ou leitor com problema</td><td className="p-3">Testar outra credencial; limpar leitor</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cancela não fecha ou fecha e reabre</td><td className="p-3">Teste de bloqueio do feixe (fora do trajeto da haste)</td><td className="p-3">Fotocélula com falha ou desalinhada</td><td className="p-3">Não desativar; corrigir alinhamento ou substituir</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cancela não abre na aproximação</td><td className="p-3">LED do detector de laço acende?</td><td className="p-3">Laço rompido ou detector com falha</td><td className="p-3">Verificação técnica do laço e do detector</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Catraca não libera giro</td><td className="p-3">Display mostra erro?</td><td className="p-3">Solenoide sem acionamento ou desalinhado</td><td className="p-3">Anotar código; chamar técnico</td></tr>
                <tr><td className="p-3 font-semibold text-white">Catraca com giro pesado ou barulho</td><td className="p-3">Parafusos e lubrificação</td><td className="p-3">Mecanismo desalinhado ou sem lubrificação</td><td className="p-3">Manutenção preventiva</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não force a haste ou o braço manualmente</h3>
            <p>Forçar a cancela ou a catraca travada pode quebrar engrenagens, empenar a haste ou danificar o solenoide. O equipamento tem um sistema de destravamento manual para situações de emergência (falta de energia, por exemplo) — use esse recurso, não a força.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não desative a fotocélula para "resolver" o travamento</h3>
            <p>A fotocélula é o dispositivo anti-esmagamento. Desativá-la faz a cancela fechar sem detectar obstáculos, criando risco de acidente grave. Se a fotocélula está causando travamento, o problema é obstrução, desalinhamento ou falha — e deve ser corrigido, não contornado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não aumente a força do motor para "vencer" o travamento</h3>
            <p>Aumentar a força do motor (ou o torque do solenoide) para superar um obstáculo mascara o problema e acelera o desgaste de engrenagens, correia e motor. O travamento é um sintoma de que algo está errado no mecanismo, na segurança ou na instalação.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não abra o painel elétrico sem experiência</h3>
            <p>A maioria dos fabricantes recomenda que a manutenção seja feita por pessoal tecnicamente competente. Abrir o painel expõe você a risco elétrico e pode danificar componentes sensíveis. Se você não tem multímetro ou não sabe medir tensões, não abra.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a manutenção preventiva</h3>
            <p>A falta de manutenção preventiva é o erro mais frequente que leva a falhas em cancelas e catracas. A recomendação técnica é realizar vistorias a cada 100 mil ciclos ou a cada seis meses, o que ocorrer primeiro. Em catracas, a Intelbras recomenda inspeções e ajustes periódicos para evitar "falhas inesperadas, perdas de acesso e prejuízos causados pela paralisação do sistema".</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar manutenção de cancela e catraca em Curitiba',
        content: (
          <div className="space-y-4">
            <p>A triagem visual resolve os casos de obstrução, sujeira e credencial com problema. Mas alguns cenários exigem atendimento técnico local:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>A haste para no meio do curso mesmo com a fotocélula limpa e alinhada — pode ser fim de curso, placa ou mecanismo.</li>
              <li>A fotocélula não responde ao teste de bloqueio do feixe — pode ser sensor defeituoso ou fiação rompida.</li>
              <li>O laço indutivo não detecta veículo — exige teste do laço e do detector, com possível substituição do laço no piso.</li>
              <li>A catraca não libera o giro mesmo com credencial válida e display indicando acesso — solenoide, placa ou mecanismo.</li>
              <li>O display mostra código de erro que não se resolve com reinício.</li>
              <li>Há cheiro de queimado, ruído anormal ou superaquecimento — risco elétrico ou de dano maior.</li>
              <li>O equipamento está na garantia — abrir ou forçar pode anular a garantia.</li>
            </ul>
            <p>A Intelsecsul atende chamados de manutenção de cancela e catraca em Curitiba e Região Metropolitana, com diagnóstico no local e orçamento claro antes de qualquer intervenção. O atendimento prioriza a liberação rápida da entrada — sem sacrificar a segurança nem a integridade dos equipamentos.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Cancela ou catraca travada tem, na maioria dos casos, uma causa identificável por sintoma: haste no meio do curso aponta para fotocélula ou fim de curso; tag sem comando aponta para credencial ou leitor; fotocélula que não responde é falha de segurança que não pode ser ignorada; laço indutivo que não detecta é problema de sensor de piso; catraca que não libera o giro aponta para solenoide ou mecanismo.</p>
            <p>A triagem correta começa pelo que é visível e não invasivo — limpar lentes, remover obstáculos, testar outra credencial, ler o display. E a regra que vale para todos os cenários: não force a haste, não desative a fotocélula, não aumente a força do motor e não abra o painel elétrico sem experiência.</p>
            <p>Se a triagem não resolver, ou se o problema envolver solenoide, laço indutivo, placa ou fim de curso, a manutenção de cancela e catraca em Curitiba com diagnóstico local é o caminho mais seguro para liberar a entrada sem comprometer a segurança. Para que essas revisões aconteçam antes da parada, e não depois, veja também <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>. A Intelsecsul realiza atendimento técnico em Curitiba e Região Metropolitana, com prioridade para a liberação rápida da portaria.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Cancela não abre com a tag, mas abre com o botão interno. O que pode ser?',
        answer: 'Se a cancela responde ao botão interno mas não à tag, o problema está na identificação, e não no motor nem no mecanismo. As causas mais prováveis são tag danificada ou com bateria fraca, leitor sujo ou desalinhado, ou receptor sem receber o comando. Teste com outra tag: se outra funcionar, o problema é a credencial original. Se nenhuma funcionar, limpe o leitor e verifique a conexão do receptor com a central.',
      },
      {
        question: 'A cancela fecha e reabre sozinha. É a fotocélula?',
        answer: 'Pode ser. Quando a fotocélula detecta um obstáculo durante o fechamento, a cancela reverte o movimento por segurança. Se isso acontece sem nenhum obstáculo visível, a fotocélula pode estar suja, desalinhada ou com falha. Limpe as lentes e verifique o alinhamento. Se o problema persistir, faça o teste de bloqueio do feixe: com alguém comandando o fechamento e você fora do trajeto da haste, bloqueie o feixe entre transmissor e receptor. Se a cancela não parar, a fotocélula não está sendo lida e precisa de verificação técnica.',
      },
      {
        question: 'Catraca travada com display indicando erro: o que fazer?',
        answer: 'Anote o código de erro exibido no display e consulte o manual do fabricante. Os códigos variam conforme o modelo e indicam desde falha de comunicação até problema no solenoide ou no motor. Não tente abrir o mecanismo nem forçar o braço. Se o código indicar falha no solenoide ou no motor, o equipamento precisa de assistência técnica.',
      },
      {
        question: 'Posso destravar a cancela manualmente em caso de falta de energia?',
        answer: 'Sim, a maioria das cancelas automáticas tem um sistema de destravamento manual para situações de emergência, como falta de energia. O procedimento varia conforme o modelo e geralmente envolve girar uma chave ou acionar uma alavanca no operador. Antes de destravar, desligue a alimentação do operador e confirme que ninguém está na área de giro da haste. Não force a haste sem usar o destravamento, porque isso pode danificar o mecanismo. Consulte o manual do seu equipamento para o procedimento correto.',
      },
      {
        question: 'Com que frequência devo fazer manutenção preventiva em cancela e catraca?',
        answer: 'A recomendação técnica é a cada 100 mil ciclos ou a cada seis meses, o que ocorrer primeiro. Em locais de alto fluxo, como estacionamentos comerciais, portarias de condomínios grandes e catracas de academias, a frequência deve ser maior. A manutenção preventiva inclui limpeza, lubrificação, verificação de solenoides, ajuste de fim de curso, teste de fotocélulas e reaperto de conexões.',
      },
    ],
    internalLink: {
      text: 'Sua cancela ou catraca travou? Precisa de manutenção local em Curitiba?',
      url: '/servicos/cancelas-e-catracas/',
      linkText: 'Ver Cancelas e Catracas',
    },
    whatsappMessage: 'Vim do blog e minha cancela ou catraca travou',
    ctaFinal: {
      title: 'Sua cancela ou catraca travou? Precisa de manutenção local em Curitiba?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de cancelas e catracas em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'camera-de-seguranca-fica-preta-a-noite-infravermelho-fonte-configuracao',
    slug: 'camera-de-seguranca-fica-preta-a-noite-infravermelho-fonte-configuracao',
    title: 'Câmera Preta à Noite ou Sem Infravermelho: Causas e Solução',
    metaTitle: 'Câmera Preta à Noite ou Sem Infravermelho: Causas e Solução',
    metaDescription: 'Câmera preta à noite ou infravermelho que não funciona? Veja as causas (LEDs IR, reflexo no domo, fonte e modo noturno) e como testar cada uma.',
    h1: 'Câmera de segurança fica preta à noite: infravermelho, fonte ou configuração?',
    category: 'Câmeras de Segurança',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-20',
    updatedDate: '2026-11-10',
    summary: 'Câmera que funciona de dia e fica preta à noite costuma ter problema em um de quatro pontos: LEDs infravermelhos que não acendem, reflexo do IR no domo ou em objetos próximos, fonte de alimentação insuficiente ou configuração do modo noturno. Veja como fazer a triagem na ordem certa e quando chamar assistência técnica.',
    intro: 'Uma câmera que funciona perfeitamente durante o dia e fica completamente preta à noite tem, na maioria dos casos, um problema em um de quatro sistemas: a iluminação infravermelha (IR), que não está acendendo; o reflexo do infravermelho no domo ou em objetos próximos, que "estoura" a imagem e a deixa inutilizável; a fonte de alimentação, que não fornece energia suficiente para acender os LEDs IR; ou a configuração do modo noturno, que pode estar desativada ou com o limiar de luminosidade mal ajustado. O risco é silencioso: o cliente acredita estar protegido porque a imagem diurna é nítida, mas perde a visão justamente em um dos períodos mais críticos. É diferente de uma câmera "embaçada" ou "nebulosa": o sintoma de tela preta ou imagem totalmente escura aponta para causas mais específicas. Este guia ajuda você a fazer a triagem na ordem certa, do mais simples e visível ao mais técnico, e a entender quando o problema está na configuração, na instalação ou em um componente que exige substituição.',
    sections: [
      {
        h2: 'Primeiro: confirme se a câmera está no modo noturno correto',
        content: (
          <div className="space-y-4">
            <p>Antes de suspeitar de hardware, verifique se a câmera está realmente tentando entrar no modo noturno. Câmeras de segurança têm um sensor de luminosidade (lux) que decide quando desligar o filtro IR-cut e acender os LEDs infravermelhos. Se esse sensor estiver bloqueado ou se a configuração estiver errada, a câmera pode permanecer no modo diurno à noite — e o resultado é uma imagem escura, sem o auxílio do infravermelho.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que verificar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Modo noturno.</strong> No aplicativo ou no software de gestão, procure a opção "Modo Noturno" ou "Night Vision" e confirme se está em "Automático" ou "Ligado". Se estiver "Desligado", a câmera não vai acender os LEDs IR.</li>
              <li><strong className="text-white">Limiar de luminosidade (lux).</strong> Quando o menu oferece essa opção, confira o ponto em que a câmera troca entre dia e noite. Se estiver ajustado para trocar só com muita escuridão, a câmera demora a entrar no modo noturno ao anoitecer e a imagem fica escura nesse intervalo. Se trocar cedo demais, ela passa para preto e branco enquanto ainda há luz no ambiente. O ajuste ideal depende do local, e o nome da opção varia conforme o fabricante.</li>
              <li><strong className="text-white">Sensor de luminosidade físico.</strong> Algumas câmeras têm um pequeno sensor na parte frontal. Se ele estiver obstruído por sujeira, tinta ou pela própria instalação (por exemplo, a câmera montada muito próxima a uma parede), a câmera pode não perceber que escureceu.</li>
            </ul>
            <p>Sinais de que o problema pode ser configuração: a câmera exibe imagem colorida mesmo em ambiente totalmente escuro (não entra no modo preto e branco), ou os LEDs IR não acendem com o ambiente totalmente escuro. O mais provável, nesse caso, é ajuste ou sensor obstruído. Se a configuração estiver correta e o sintoma continuar, o filtro IR-cut pode estar travado (veja a Causa 4). Lembre que, perto de poste de iluminação ou refletor, imagem colorida à noite pode ser normal.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: LEDs infravermelhos não estão acendendo',
        content: (
          <div className="space-y-4">
            <p>Se a câmera está no modo noturno, mas os LEDs IR não emitem luz, o problema pode estar nos próprios LEDs, na fonte de alimentação ou no circuito de acionamento.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como confirmar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Olhe a frente da câmera no escuro.</strong> Em muitos modelos, os LEDs IR emitem um brilho vermelho fraco quando estão ligados. Outros usam infravermelho de 940 nm, que não tem brilho visível. Por isso, a ausência de brilho não prova que os LEDs estão queimados: faça também o teste do celular.</li>
              <li><strong className="text-white">Use a câmera do celular para "ver" os LEDs.</strong> A câmera frontal costuma mostrar melhor, porque a traseira de muitos aparelhos tem filtro de infravermelho. Se o celular mostrar os LEDs acesos e a câmera de segurança continuar sem imagem, o problema está na captação, e não na emissão.</li>
              <li><strong className="text-white">Verifique se a câmera funciona durante o dia.</strong> Se a imagem diurna é normal, o sensor de imagem está bom. O problema está no subsistema de infravermelho (LEDs, driver ou alimentação) ou no filtro IR-cut.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>Se os LEDs não acendem, não tente abrir a câmera para "trocar o LED". Os LEDs IR são componentes soldados na placa e não são substituíveis pelo usuário. A solução é encaminhar a câmera para assistência técnica ou substituí-la. Antes disso, porém, verifique a fonte de alimentação (próxima causa), porque a falta de energia é uma das razões mais comuns para os LEDs não acenderem.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Fonte de alimentação insuficiente',
        content: (
          <div className="space-y-4">
            <p>Os LEDs infravermelhos consomem bastante energia — muito mais do que o sensor de imagem sozinho. Quando a fonte de alimentação não fornece tensão ou corrente suficientes, a câmera pode até funcionar durante o dia (quando os LEDs estão desligados), mas falha ou fica completamente preta à noite, quando os LEDs precisam acender.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como confirmar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Verifique a especificação da fonte.</strong> A câmera precisa de uma fonte com tensão e corrente compatíveis com o consumo dela. Por exemplo, câmeras que exigem 12V 1A ou 12V 2A podem não funcionar corretamente com fontes de menor capacidade.</li>
              <li><strong className="text-white">Meça a tensão nos terminais da câmera.</strong> Em câmeras alimentadas por fonte 12 V DC, com a câmera ligada e os LEDs em operação, meça a tensão no lado de baixa tensão. Segundo a orientação da Intelbras, tensão abaixo de 9V indica problema na fonte ou no cabo. Meça sempre no lado de baixa tensão, nunca na entrada de energia da fonte (127/220 V). Se não tiver experiência com multímetro, deixe essa medição com um técnico. Não se aplica a câmeras PoE.</li>
              <li><strong className="text-white">Teste a câmera com outra fonte de mesma especificação.</strong> Se a imagem noturna voltar a funcionar, o problema era a fonte original.</li>
              <li><strong className="text-white">Verifique o comprimento e a qualidade do cabo de alimentação.</strong> Cabos muito longos ou com seção insuficiente causam queda de tensão: a câmera recebe menos energia do que o necessário, e os LEDs IR não acendem.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Substitua a fonte por uma de mesma tensão e corrente igual ou superior à especificada no manual da câmera.</li>
              <li>Encurte o cabo de alimentação ou use um cabo com bitola maior para reduzir a queda de tensão.</li>
              <li>Instale a fonte o mais próximo possível da câmera, conforme orientação da Intelbras.</li>
              <li>Se a câmera for PoE, verifique se o switch PoE está fornecendo potência suficiente para todas as câmeras conectadas. Switches no limite de potência podem fazer algumas câmeras reiniciarem ou operarem com infravermelho reduzido.</li>
            </ul>
            <p>Se a câmera não apresenta o problema só à noite, mas some ou reinicia em outros horários, veja também <Link to="/blog/camera-fora-do-ar-causas-solucoes" className="text-white underline hover:text-slate-300">câmera fora do ar: as causas mais comuns e como resolver</Link>. E, se o cabo é longo por causa do ambiente, vale entender as diferenças entre <Link to="/blog/camera-com-fio-ou-wifi-qual-escolher" className="text-white underline hover:text-slate-300">câmera com fio ou Wi-Fi</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Reflexo do infravermelho no domo ou em objetos próximos',
        content: (
          <div className="space-y-4">
            <p>Este é um dos problemas mais comuns em câmeras dome (as câmeras com formato de cúpula). O infravermelho emitido pelos LEDs reflete na superfície do domo ou em objetos próximos e volta para a lente, criando um efeito de "neblina" ou "imagem leitosa" que, em casos extremos, deixa a imagem escura ou inutilizável.</p>
            <p>A Axis, em material técnico sobre reflexos de IR em câmeras dome, explica que os problemas são normalmente causados por objetos próximos (paredes, postes), gotas de água, sujeira ou poeira no domo e fontes de luz externas voltadas para a câmera. Segundo a Trendnet, nos modelos com anel de espuma, o caso mais grave de reflexão ocorre quando o anel não está firmemente pressionado contra a cúpula, o que cria um efeito de "névoa circular" na imagem.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como confirmar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Limpe o domo com um pano de microfibra limpo.</strong> Poeira, gordura (de dedadas) e gotas de chuva são suficientes para causar reflexão.</li>
              <li><strong className="text-white">Verifique se há objetos próximos à frente da câmera:</strong> paredes, beirais, plantas, placas. Mesmo que esses objetos não apareçam no campo de visão, eles podem refletir o IR de volta para a lente.</li>
              <li><strong className="text-white">Teste a câmera em outro local,</strong> longe de superfícies refletivas. Se a imagem noturna melhorar, o problema é de instalação, não de hardware.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Limpe o domo regularmente com pano de microfibra e produto adequado para lentes. Evite tocar na cúpula com os dedos durante a instalação.</li>
              <li>Afaste a câmera de paredes e superfícies refletivas. Use suportes de montagem para deslocar a câmera da parede e evitar que o feixe IR atinja superfícies próximas.</li>
              <li>Ajuste o ângulo da câmera para que o feixe IR não incida diretamente sobre objetos próximos.</li>
              <li>Nos modelos que têm anel de espuma, verifique se ele está no lugar e bem pressionado contra a cúpula. Se estiver solto ou ausente, ele precisa ser recolocado ou substituído.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Configuração do filtro IR-cut ou do modo noturno',
        content: (
          <div className="space-y-4">
            <p>O filtro IR-cut é um componente mecânico que fica na frente do sensor de imagem. Durante o dia, ele bloqueia a luz infravermelha para que as cores sejam reproduzidas corretamente. À noite, ele se retira para permitir que o sensor capte a luz infravermelha dos LEDs.</p>
            <p>Se o filtro IR-cut travar na posição diurna, a câmera não capta o infravermelho à noite, e a imagem fica preta ou extremamente escura. Se travar na posição noturna, a imagem pode ficar com cores distorcidas durante o dia.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como confirmar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Ouça a câmera ao anoitecer.</strong> Em muitos modelos, é normal ouvir um "clique" suave quando o filtro IR-cut se move. Se não houver clique, o filtro pode estar travado. Alguns modelos têm acionamento silencioso, então a ausência de clique, sozinha, não prova defeito.</li>
              <li><strong className="text-white">Verifique a configuração do modo noturno</strong> no aplicativo ou software. Alguns modelos permitem escolher entre "Automático", "Dia" e "Noite". Se estiver em "Dia" à noite, a câmera não vai acender os LEDs.</li>
              <li><strong className="text-white">Compare a imagem de dia e de noite.</strong> Cores estranhas de dia e imagem preta à noite, juntas, são um sinal típico de filtro que não está trocando de posição.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Ajuste a configuração para "Automático" ou "Noite" e verifique se o ponto de troca entre dia e noite está adequado.</li>
              <li>Se o filtro estiver travado mecanicamente, a câmera precisa de assistência técnica. O filtro IR-cut é um componente interno e não deve ser reparado pelo usuário.</li>
              <li>Em câmeras de marcas que oferecem atualização de firmware, verifique se há uma versão mais recente que corrija problemas relacionados ao modo noturno.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Imagem totalmente preta à noite, LEDs IR não acendem</td><td className="p-3">Fonte de alimentação (tensão e corrente)</td><td className="p-3">Fonte insuficiente ou cabo com queda de tensão</td><td className="p-3">Substituir fonte; encurtar cabo</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">LEDs IR acendem, mas imagem fica "nebulosa" ou escura</td><td className="p-3">Domo limpo? Objetos próximos?</td><td className="p-3">Reflexo de IR no domo ou em superfícies</td><td className="p-3">Limpar domo; afastar de paredes</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmera não "clica" ao anoitecer e fica preta</td><td className="p-3">Filtro IR-cut travado</td><td className="p-3">Falha mecânica no filtro IR-cut</td><td className="p-3">Assistência técnica</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Configuração do app mostra "Modo Noturno" desligado</td><td className="p-3">Configuração do modo noturno</td><td className="p-3">Configuração incorreta</td><td className="p-3">Ativar o modo "Automático" ou "Noite"</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmera demora a entrar no modo noturno ao anoitecer</td><td className="p-3">Ponto de troca entre dia e noite (lux)</td><td className="p-3">Limiar de luminosidade mal ajustado</td><td className="p-3">Ajustar a sensibilidade de troca (a direção depende do menu do fabricante)</td></tr>
                <tr><td className="p-3 font-semibold text-white">Câmera funciona de dia, mas fica preta à noite, sem brilho nos LEDs</td><td className="p-3">Teste com a câmera do celular; fonte nova</td><td className="p-3">LEDs IR queimados ou driver com falha</td><td className="p-3">Assistência técnica ou substituição</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não abra a câmera para "trocar o LED" ou o filtro IR-cut</h3>
            <p>Os LEDs infravermelhos e o filtro IR-cut são componentes internos soldados ou montados em mecanismos delicados. Abrir a câmera expõe você a risco de danificar o sensor de imagem, a vedação contra água e a garantia do equipamento. A substituição desses componentes exige assistência técnica.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não sacuda nem bata na câmera para "destravar" o filtro</h3>
            <p>Alguns guias de câmeras domésticas sugerem sacudir o aparelho. Em câmeras fixadas na parede ou no teto, isso pode soltar o suporte, desalinhar a lente e comprometer a vedação. Mesmo que o filtro volte a mexer, o travamento tende a se repetir: o caminho correto é a assistência técnica.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não use produtos abrasivos para limpar o domo</h3>
            <p>Alguns domos têm revestimento antirreflexivo. Produtos abrasivos (álcool em excesso, thinner, panos ásperos) podem danificar esse revestimento, riscar a cúpula e piorar o reflexo do infravermelho. Use um pano de microfibra limpo ou um produto específico para lentes.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a fonte de alimentação</h3>
            <p>Muitas câmeras são substituídas desnecessariamente porque o problema era fonte insuficiente ou cabo com queda de tensão. Antes de comprar uma câmera nova, teste com outra fonte de mesma especificação e, se souber medir com segurança, confira a tensão no lado de baixa tensão. Essa verificação custa pouco e pode economizar o preço de um equipamento novo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não instale a câmera em cantos apertados</h3>
            <p>Cantos e superfícies muito próximas refletem o infravermelho de volta para a lente, criando o efeito de "neblina" que deixa a imagem escura. A Trendnet recomenda evitar a instalação em cantos apertados e usar suportes de montagem para afastar a câmera de paredes e superfícies próximas.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A triagem de configuração, a limpeza do domo e a verificação da fonte podem ser feitas por você. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>LEDs IR não acendem mesmo com fonte nova e configuração correta — pode ser falha no driver de IR ou nos próprios LEDs.</li>
              <li>Filtro IR-cut travado (a câmera não faz a troca de imagem ao anoitecer) — falha mecânica que exige assistência.</li>
              <li>Reflexo de IR persistente mesmo após limpeza e reposicionamento — pode exigir reposicionar a câmera, trocar o domo ou usar um modelo com tecnologia anti-reflexo (como a OptimizedIR, da Axis).</li>
              <li>Câmera com mais de 5 anos de uso que nunca passou por manutenção preventiva — os LEDs IR têm vida útil limitada e podem estar no fim da vida.</li>
              <li>Sistema com várias câmeras em que apenas uma apresenta o problema — a substituição ou o reparo pontual é mais simples com diagnóstico técnico.</li>
              <li>Você não se sente seguro para mexer nas configurações ou na instalação — uma alteração errada pode comprometer a segurança do imóvel.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de câmeras de segurança em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica se o problema é de infravermelho, fonte, configuração ou instalação — e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Câmera de segurança que fica preta à noite tem, na grande maioria dos casos, uma causa identificável: configuração do modo noturno, fonte de alimentação insuficiente, LEDs infravermelhos queimados ou sem energia, reflexo do IR no domo ou em objetos próximos, ou filtro IR-cut travado.</p>
            <p>A triagem começa pelo que é mais simples e não invasivo: verifique a configuração, limpe o domo, afaste a câmera de paredes e teste a fonte. Se os LEDs não acenderem com uma fonte nova, ou se o filtro IR-cut estiver travado, a assistência técnica é necessária.</p>
            <p>E a regra que vale para todos os cenários: não abra a câmera, não a sacuda, não use produtos abrasivos no domo, não ignore a fonte e não instale a câmera em cantos apertados. Essas atitudes podem danificar o equipamento ou agravar o problema de reflexo.</p>
            <p>Se você está revendo o posicionamento das câmeras, veja também <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa" className="text-white underline hover:text-slate-300">quantas câmeras de segurança preciso para minha casa</Link>. E, se a triagem não resolveu, a Intelsecsul realiza diagnóstico e manutenção de câmeras de segurança em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Câmera de segurança fica preta à noite, mas funciona de dia. O que pode ser?',
        answer: 'As causas mais prováveis são: LEDs infravermelhos queimados ou sem energia, fonte de alimentação insuficiente (que não fornece corrente suficiente para acender os LEDs), filtro IR-cut travado na posição diurna, reflexo do infravermelho no domo ou configuração do modo noturno desativada. A ordem de verificação é: configuração, fonte, LEDs e, por último, filtro IR-cut.',
      },
      {
        question: 'Os LEDs vermelhos da câmera acendem, mas a imagem fica escura. Por quê?',
        answer: 'Se os LEDs acendem, mas a imagem não ilumina, o problema pode ser reflexo do infravermelho no domo ou em objetos próximos, potência insuficiente dos LEDs (mesmo acendendo, podem estar fracos), filtro IR-cut travado ou sensor de imagem com baixa sensibilidade ao IR. Limpe o domo, verifique se há objetos próximos refletindo o feixe e teste a câmera em outro local.',
      },
      {
        question: 'Como saber se o problema é a fonte de alimentação?',
        answer: 'O teste mais seguro é trocar a fonte por outra de mesma especificação e ver se a imagem noturna volta. Se você souber usar um multímetro, meça a tensão no lado de baixa tensão da câmera, com ela ligada e em modo noturno: para uma câmera de 12 V, tensão muito abaixo da especificada (por exemplo, abaixo de 9 V, segundo orientação da Intelbras) indica problema na fonte ou no cabo. Nunca meça na entrada de energia da fonte (127/220 V), e essa medição não se aplica a câmeras PoE. Em caso de dúvida, chame um técnico.',
      },
      {
        question: 'Câmera dome com imagem "nebulosa" à noite. O que fazer?',
        answer: 'A imagem "nebulosa" ou "leitosa" à noite é o sintoma clássico de reflexo de infravermelho. Limpe o domo com um pano de microfibra, verifique se o anel de espuma (nos modelos que têm) está no lugar e bem pressionado, e afaste a câmera de paredes e superfícies refletivas. Se o problema persistir, pode ser necessário trocar o domo ou usar um modelo com tecnologia anti-reflexo.',
      },
      {
        question: 'Preciso trocar a câmera se ela fica preta à noite?',
        answer: 'Nem sempre. Na maioria dos casos, o problema está na fonte, na configuração, no domo sujo ou no posicionamento, e não na câmera em si. A substituição só é necessária quando os LEDs IR ou o filtro IR-cut estão defeituosos, ou quando a câmera já tem muitos anos de uso e o subsistema de infravermelho chegou ao fim da vida útil.',
      },
      {
        question: 'Câmera com visão noturna colorida funciona melhor à noite?',
        answer: 'Câmeras com visão noturna colorida (que usam sensores de alta sensibilidade ou iluminação branca integrada) podem oferecer imagem colorida em condições de baixa luminosidade, mas geralmente têm alcance menor que as câmeras com IR tradicional. A escolha depende do ambiente: para grandes áreas externas, o IR tradicional costuma ter alcance maior; para áreas internas ou com alguma luz residual, a visão noturna colorida pode ser mais útil.',
      },
    ],
    internalLink: {
      text: 'Sua câmera fica preta à noite? Precisa de diagnóstico técnico?',
      url: '/servicos/cameras-de-seguranca/',
      linkText: 'Ver Câmeras de Segurança',
    },
    whatsappMessage: 'Vim do blog e minha câmera fica preta à noite',
    ctaFinal: {
      title: 'Sua câmera fica preta à noite? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de câmeras de segurança em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'portao-eletronico-trava-no-meio-do-caminho-causas',
    slug: 'portao-eletronico-trava-no-meio-do-caminho-causas',
    title: 'Portão Eletrônico Trava no Meio do Caminho: Causas',
    metaTitle: 'Portão Eletrônico Trava no Meio do Caminho: Causas',
    metaDescription: 'Portão eletrônico trava no meio do percurso? Veja as causas (proteção térmica, capacitor de partida, desbalanceamento e esforço do motor) e quando é defeito.',
    h1: 'Portão eletrônico trava no meio do caminho: causas além do barulho',
    category: 'Portão Eletrônico',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-20',
    updatedDate: '2026-11-10',
    summary: 'Portão que trava no meio do percurso costuma ter problema de força, torque ou proteção, e não de comando. As causas mais comuns são proteção térmica, capacitor de partida desgastado, portão desbalanceado, atrito mecânico e configuração de força ou fim de curso. Veja o que verificar com segurança e quando chamar assistência técnica.',
    intro: 'Um portão que trava no meio do caminho — abre alguns centímetros, perde força e para, ou fecha pela metade e interrompe o movimento — tem um comportamento diferente de um portão que simplesmente "não abre" ou "não fecha completamente". Na maioria dos casos, o portão começa o movimento normalmente e para no meio do curso porque a central eletrônica detectou um esforço excessivo ou porque um componente perdeu a capacidade de sustentar o torque necessário. As causas mais comuns estão em cinco frentes: proteção térmica (o motor superaquece e a central corta a energia para não queimar), capacitor de partida desgastado (nos motores que usam capacitor, o motor perde o impulso inicial), desbalanceamento do portão (o motor precisa fazer muito mais força do que o normal), esforço mecânico por atrito ou desalinhamento (trilho sujo, roldanas travadas, cremalheira desalinhada) e configuração de força ou de fim de curso inadequada (a central interpreta o esforço normal como obstrução e interrompe o ciclo). Este guia separa cada uma dessas causas, mostra o que você pode verificar com segurança e indica o momento em que o problema deixa de ser ajuste e passa a ser defeito que exige assistência técnica.',
    sections: [
      {
        h2: 'Primeiro: entenda a diferença entre "travar no meio" e "não abrir"',
        content: (
          <div className="space-y-4">
            <p>Um portão que não abre normalmente tem um problema de comando (controle, receptor, fotocélula ou central). Um portão que trava no meio do percurso geralmente tem um problema de força, torque ou proteção. O motor recebe o comando, começa a movimentar o portão e para porque a central entende que continuar seria perigoso para o equipamento.</p>
            <p>Essa distinção é importante porque muda completamente o tipo de verificação. Se o portão não abre, você investiga o comando: veja <Link to="/blog/portao-eletronico-nao-abre-ou-nao-fecha" className="text-white underline hover:text-slate-300">portão eletrônico não abre ou não fecha: causas e o que verificar</Link>. Se o portão trava no meio, você investiga esforço, alimentação, capacitor, balanceamento e configuração de força, que é o foco deste guia.</p>
            <p>Antes de qualquer verificação, desligue a energia no disjuntor, mantenha mãos e pés fora de trilhos, roldanas e partes móveis e nunca mexa no portão enquanto ele estiver em movimento.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Proteção térmica — o motor esquenta e a central corta a energia',
        content: (
          <div className="space-y-4">
            <p>Esta é uma das causas mais frequentes e menos compreendidas. O motor do portão não foi projetado para operar em esforço contínuo. Quando ele trabalha acima do torque nominal — por atrito, desbalanceamento ou obstrução —, a temperatura sobe, e a central (ou o próprio motor) aciona um protetor térmico que interrompe a energia para evitar a queima da bobina ou da placa.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como identificar</h3>
            <p>O sintoma clássico é um portão que abre alguns centímetros, para, e só volta a funcionar depois de alguns minutos (tempo necessário para o motor esfriar). Em alguns modelos Intelbras, a central sinaliza com o LED de força aceso (LED2 – Força), indicando "Alarme Temperatura ou Corrente Motor". A sinalização varia conforme a marca e o modelo: consulte o manual da sua central.</p>
            <p>A causa subjacente quase sempre é esforço excessivo: trilho desalinhado, roldanas travadas, portão pesado ou desbalanceado, ou configuração de força muito alta na central.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Não insista em acionar o portão repetidamente enquanto ele está quente.</strong> Isso agrava o superaquecimento e pode queimar o motor.</li>
              <li>Aguarde o motor esfriar e verifique se há obstrução visível no trilho, sujeira acumulada ou objetos presos.</li>
              <li>Se o portão volta a funcionar após esfriar, mas o problema se repete, a causa raiz (esforço excessivo) precisa ser corrigida. A proteção térmica está fazendo o papel dela: o problema não é a proteção, é o esforço que a aciona.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Capacitor de partida desgastado — o motor perde o impulso inicial',
        content: (
          <div className="space-y-4">
            <p>O capacitor de partida é o componente que armazena e libera energia para dar o impulso inicial ao motor. Ele é usado em motores AC (corrente alternada); alguns automatizadores têm motor DC e não usam esse componente, e nesses casos o sintoma aponta para outras causas. Sem o capacitor em bom estado, o motor não vence a inércia da carga, e o portão começa a andar e perde força no meio do percurso.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como identificar</h3>
            <p>Os sintomas típicos de capacitor fraco ou queimado são:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Zumbido no motor (som de esforço), mas o portão não se move ou se move muito devagar.</li>
              <li>Portão que começa rápido e perde força no meio do caminho.</li>
              <li>Motor que funciona em apenas um sentido (abre mas não fecha, ou vice-versa), o que também pode indicar capacitor.</li>
              <li>Necessidade de empurrar o portão manualmente para ajudar o motor a arrancar.</li>
              <li>Em alguns casos, estufamento visível na carcaça do capacitor.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>A substituição do capacitor é um reparo relativamente simples e barato, mas exige cuidado: o capacitor armazena carga elétrica mesmo após o desligamento. A recomendação técnica é que a troca seja feita por um profissional qualificado, que desliga a energia, descarrega o capacitor com segurança e instala um componente de mesma especificação (medida em microfarads – uF).</p>
            <p>Não tente trocar o capacitor sem conhecer a especificação correta. Um capacitor com valor errado pode não resolver o problema ou danificar o motor.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Portão desbalanceado — o motor faz muito mais força do que deveria',
        content: (
          <div className="space-y-4">
            <p>O desbalanceamento é apontado como uma das principais causas de queima prematura de automatizadores. O motor foi projetado para movimentar o portão, não para sustentar o peso dele. Quem deve equilibrar o peso são as molas e os contrapesos (em portões basculantes) ou as roldanas (em deslizantes). Quando o portão está desbalanceado, o motor precisa fazer muito mais força do que o normal, o que leva a superaquecimento, desgaste da coroa interna e queima da placa ou da bobina.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O teste que você pode fazer (com cuidado)</h3>
            <p><strong className="text-white">Portão basculante (que sobe):</strong></p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Desligue a energia no disjuntor e feche o portão totalmente.</li>
              <li>Destrave o motor (chave de desbloqueio) para colocá-lo no modo manual.</li>
              <li>Com duas pessoas e com mãos e pés fora da trajetória do portão, levante-o até a metade do caminho e solte com cuidado.</li>
              <li>Resultado esperado: o portão deve ficar parado onde você soltou. Se ele cair com tudo ou subir sozinho, está desbalanceado.</li>
            </ol>
            <p>Como um portão desbalanceado pode cair com força e machucar, se ele for muito pesado deixe esse teste com um técnico.</p>
            <p><strong className="text-white">Portão deslizante:</strong></p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Desligue a energia no disjuntor e destrave o motor.</li>
              <li>Empurre o portão com uma das mãos ao longo de todo o curso.</li>
              <li>Resultado esperado: ele deve deslizar com esforço leve e constante, sem pontos duros nem ruído de atrito. Se emperrar em pontos específicos ou exigir muita força, há atrito ou desalinhamento (veja a Causa 4).</li>
            </ol>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>Se o teste confirmar o desbalanceamento, não adianta trocar o motor nem o capacitor: o problema está no portão, e um motor novo também vai queimar em poucos meses. A correção exige:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Basculantes:</strong> ajuste ou troca de molas, ou adição de contrapeso nas caixas. As molas ficam sob tensão e são perigosas de ajustar: deixe com profissional.</li>
              <li><strong className="text-white">Deslizantes:</strong> substituição de roldanas travadas ou desgastadas e alinhamento do trilho.</li>
            </ul>
            <p>Esse é um serviço de serralheria ou manutenção especializada, não de ajuste elétrico.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Esforço mecânico — atrito, desalinhamento e obstrução',
        content: (
          <div className="space-y-4">
            <p>Além do desbalanceamento, o esforço excessivo pode vir de atrito mecânico no caminho do portão. A central detecta o aumento no consumo de corrente e interrompe o movimento como proteção para evitar a queima do motor diante de uma obstrução mecânica ou falta de lubrificação. Se, além de travar, o portão faz ruídos de atrito ou rangidos, veja também <Link to="/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito" className="text-white underline hover:text-slate-300">portão eletrônico faz barulho: ajuste ou defeito</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Causas comuns de atrito</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Trilho sujo ou desalinhado.</strong> Poeira, areia e detritos aumentam o atrito e podem desviar a trajetória.</li>
              <li><strong className="text-white">Roldanas travadas ou desgastadas.</strong> Roldanas "quadradas" (com facetas) batem no trilho e aumentam a resistência.</li>
              <li><strong className="text-white">Cremalheira desalinhada ou com emendas irregulares.</strong> Os dentes não engatam corretamente e o motor "sente" resistência.</li>
              <li><strong className="text-white">Corrente ou correia frouxa ou tensionada demais.</strong> Nos modelos que usam corrente ou correia, a tensão incorreta prejudica a transmissão de força.</li>
              <li><strong className="text-white">Falta de lubrificação</strong> nos pontos de contato indicados pelo fabricante.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Com o portão desenergizado, limpe o trilho com escova macia ou aspirador.</li>
              <li>Verifique visualmente se há objetos presos no caminho do portão.</li>
              <li>Com o motor no modo manual e a energia desligada, observe se as roldanas giram livremente.</li>
              <li>Se o atrito persistir após a limpeza, o problema pode ser desalinhamento estrutural ou desgaste de peças, e exige avaliação técnica.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 5: Configuração de força ou fim de curso inadequada',
        content: (
          <div className="space-y-4">
            <p>A central do portão tem um parâmetro de força (ou torque) que define quanta resistência o motor pode vencer antes de a central interpretar como obstrução e parar. Se esse parâmetro estiver muito baixo, o portão para no meio do percurso mesmo sem obstáculo real. Se estiver muito alto, a central pode deixar de detectar obstáculos e o motor sofre esforço excessivo, o que pode levar à proteção térmica ou à queima.</p>
            <p>Além da força, o fim de curso (ou encoder) informa à central onde o portão deve desacelerar e parar. Se o fim de curso estiver desregulado ou com mau contato, o portão pode interromper o movimento antes do ponto correto.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como identificar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O portão para sempre no mesmo ponto do percurso (indicando fim de curso ou encoder).</li>
              <li>O portão para em pontos aleatórios (indicando força mal ajustada ou esforço variável).</li>
              <li>A central exibe código de erro relacionado a percurso ou fim de curso.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p><strong className="text-white">Não ajuste a força "no chute".</strong> A configuração de força deve ser calibrada para o peso real do portão, e um valor muito alto reduz ou elimina a proteção contra obstáculos. O ajuste deve ser feito por um técnico que conheça o modelo da central e possa reprogramar o percurso e a força com segurança. Em alguns modelos, o próprio manual orienta o reaprendizado do percurso após qualquer alteração mecânica.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão abre alguns centímetros e para; volta a funcionar após alguns minutos</td><td className="p-3">Motor quente? Indicação de força/temperatura na central?</td><td className="p-3">Proteção térmica por esforço excessivo</td><td className="p-3">Não insistir; verificar trilho e balanceamento</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Motor zumbe, mas o portão não sai do lugar</td><td className="p-3">Capacitor de partida (motores AC)</td><td className="p-3">Capacitor fraco ou queimado</td><td className="p-3">Substituir capacitor (técnico)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão começa rápido e perde força no meio</td><td className="p-3">Teste de balanceamento manual</td><td className="p-3">Portão desbalanceado</td><td className="p-3">Corrigir contrapeso, molas ou roldanas</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão para em pontos aleatórios</td><td className="p-3">Trilho limpo? Roldanas livres?</td><td className="p-3">Atrito ou obstrução mecânica</td><td className="p-3">Limpar trilho; verificar roldanas</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão para sempre no mesmo ponto</td><td className="p-3">Fim de curso ou encoder</td><td className="p-3">Fim de curso desregulado</td><td className="p-3">Reprogramar percurso (técnico)</td></tr>
                <tr><td className="p-3 font-semibold text-white">Central exibe código de erro de força</td><td className="p-3">Manual da central</td><td className="p-3">Força mal ajustada ou obstrução</td><td className="p-3">Não aumentar a força sem diagnóstico</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não aumente a força da central para "resolver" o travamento</h3>
            <p>Aumentar a força pode fazer o portão vencer o obstáculo, mas reduz ou elimina a proteção contra esmagamento e força o motor além do limite, acelerando o desgaste e a queima. Se o portão trava no meio, a causa é esforço ou falha de componente, e não falta de força configurada.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não insista em acionar o portão enquanto ele está quente</h3>
            <p>O protetor térmico está fazendo o papel dele: evitar a queima. Insistir em acionar um motor superaquecido agrava o problema e pode transformar uma proteção temporária em queima definitiva.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não troque o motor sem antes verificar o balanceamento</h3>
            <p>Se o portão está desbalanceado, um motor novo também vai queimar em poucos meses. O balanceamento é a causa raiz, e trocar o motor sem corrigi-lo é gasto desnecessário.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não tente trocar o capacitor sem conhecer a especificação</h3>
            <p>O capacitor armazena carga e exige descarga segura. Além disso, a especificação (uF) precisa ser exata. Uma troca incorreta pode não resolver o problema ou danificar a placa.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não use óleo comum ou WD-40 como lubrificante</h3>
            <p>Óleos comuns atraem poeira e pioram o atrito a médio prazo, e o WD-40 não foi feito para lubrificar de forma duradoura. Lubrifique apenas os pontos indicados pelo fabricante (por exemplo, rolamentos das roldanas, dobradiças e cremalheira) com graxa adequada, e mantenha o trilho limpo, sem excesso de graxa.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A verificação visual do trilho, o teste de balanceamento (com os cuidados descritos) e a observação do comportamento do portão podem ser feitos por você. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Capacitor de partida precisa ser substituído — exige descarga segura e especificação correta.</li>
              <li>Desbalanceamento confirmado — exige ajuste de contrapeso, molas ou roldanas, que é serviço de serralheria ou manutenção especializada.</li>
              <li>Proteção térmica recorrente — indica esforço excessivo que precisa ser diagnosticado na origem (trilho, alinhamento, configuração).</li>
              <li>Fim de curso ou encoder desregulado — exige reprogramação com conhecimento do modelo da central.</li>
              <li>Configuração de força precisa ser recalibrada — não deve ser feita "no chute".</li>
              <li>Cheiro de queimado ou superaquecimento persistente — desligue a energia no disjuntor e chame assistência. Pode indicar fiação com mau contato ou bobina sob estresse.</li>
              <li>O equipamento está na garantia — abrir ou mexer nos componentes sem autorização pode anular a garantia.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">manutenção de portões automáticos</Link> em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica se o problema é proteção térmica, capacitor, desbalanceamento, esforço mecânico ou configuração — e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Portão eletrônico que trava no meio do caminho tem, na grande maioria dos casos, uma causa identificável: proteção térmica (motor superaquece por esforço), capacitor de partida desgastado (perda do impulso inicial), desbalanceamento (motor faz muito mais força), atrito mecânico (trilho sujo, roldanas travadas) ou configuração de força ou fim de curso inadequada.</p>
            <p>A triagem começa pelo que é seguro e não invasivo: teste de balanceamento manual, limpeza do trilho e observação do comportamento do motor (se esquenta, se zumbe, se para no mesmo ponto). E a regra que vale para todos os cenários: não aumente a força da central, não insista com o motor quente, não troque o motor sem verificar o balanceamento e não troque o capacitor sem conhecer a especificação.</p>
            <p>Se a triagem não resolveu, ou se o problema envolve capacitor, fim de curso ou configuração de força, a avaliação de um técnico especializado é o caminho mais seguro. Para que trilho, roldanas e balanceamento sejam revisados antes de o portão parar, veja <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>. A Intelsecsul realiza diagnóstico e <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">manutenção de portões automáticos</Link> em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/portao-automatico/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de portão automático</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Portão eletrônico abre alguns centímetros e para. O que pode ser?',
        answer: 'As causas mais prováveis são proteção térmica (o motor esquenta e a central corta a energia), capacitor de partida fraco (o motor não vence a inércia) ou desbalanceamento (o motor faz força excessiva). Se o portão volta a funcionar após alguns minutos, a proteção térmica está atuando, e a causa raiz é o esforço excessivo, que precisa ser corrigido.',
      },
      {
        question: 'Motor do portão zumbe mas o portão não se move. É o capacitor?',
        answer: 'Pode ser, em motores AC que usam capacitor de partida. O zumbido com ausência de movimento é um dos sintomas clássicos de capacitor fraco ou queimado. No entanto, o mesmo sintoma pode ocorrer se o motor estiver travado mecanicamente, e alguns automatizadores têm motor DC, sem capacitor. O teste com um técnico ajuda a distinguir entre falha elétrica (capacitor) e falha mecânica (travamento).',
      },
      {
        question: 'Portão desbalanceado queima o motor?',
        answer: 'Pode queimar. O desbalanceamento é apontado como uma das principais causas de queima prematura de automatizadores. Quando o portão está desbalanceado, o motor precisa fazer muito mais força, o que leva a superaquecimento e queima da placa ou da bobina. Se o portão está desbalanceado, trocar o motor sem corrigir o balanceamento não resolve.',
      },
      {
        question: 'Como saber se o problema é o capacitor ou a placa?',
        answer: 'O capacitor fraco causa perda de força de partida (o motor zumbe, o portão não sai do lugar ou começa e perde força). A placa com defeito pode causar comportamentos erráticos, erros de leitura de fim de curso ou falhas intermitentes. O diagnóstico preciso exige medição com instrumentos e conhecimento técnico, e não é possível distinguir apenas pelo sintoma.',
      },
      {
        question: 'Posso ajustar a força do portão sozinho?',
        answer: 'Não é recomendado. A configuração de força deve ser calibrada para o peso real do portão. Um valor muito alto reduz ou elimina a proteção contra obstáculos e força o motor além do limite; um valor muito baixo faz o portão parar sem motivo. O ajuste deve ser feito por um técnico que conheça o modelo da central.',
      },
      {
        question: 'Portão que trava no meio do caminho pode ser problema de fim de curso?',
        answer: 'Sim. Se o portão para sempre no mesmo ponto do percurso, o fim de curso (ou encoder) pode estar desregulado ou com mau contato. Nesse caso, a central "acha" que o portão chegou ao fim do curso e interrompe o movimento. A reprogramação do percurso resolve, e deve ser feita por um técnico.',
      },
    ],
    internalLink: {
      text: 'Seu portão está travando no meio do caminho? Precisa de diagnóstico técnico?',
      url: '/servicos/portao-automatico/',
      linkText: 'Ver Portão Automático',
    },
    whatsappMessage: 'Vim do blog e meu portão trava no meio do caminho',
    ctaFinal: {
      title: 'Seu portão está travando no meio do caminho? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de portões automáticos em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'cameras-queimaram-depois-de-um-raio-como-evitar-nova-perda',
    slug: 'cameras-queimaram-depois-de-um-raio-como-evitar-nova-perda',
    title: 'Câmeras Queimaram Depois de um Raio: Como Evitar Nova Perda',
    metaTitle: 'Câmeras Queimaram Depois de um Raio: Como Evitar Nova Perda',
    metaDescription: 'Câmeras queimaram depois de um raio? Entenda por que o CFTV queima, como funcionam DPS, aterramento e cabos blindados e como evitar nova perda.',
    h1: 'Câmeras queimaram depois de um raio: como evitar nova perda',
    category: 'Câmeras de Segurança',
    readTime: '11 min de leitura',
    publishedDate: '2026-10-22',
    updatedDate: '2026-11-10',
    summary: 'Câmeras e DVR queimam depois de um raio principalmente por surtos indiretos, que entram pela rede elétrica, pelo cabo de rede e pelo aterramento. A proteção é uma arquitetura em camadas: DPS no quadro, protetores nas linhas de CFTV, aterramento equipotencializado, cabeamento adequado e proteção local. Veja o que fazer depois da perda e por que nenhuma proteção é absoluta.',
    intro: 'Quando um raio atinge ou cai próximo de um imóvel, ele não precisa acertar a câmera diretamente para destruí-la. A maior parte dos danos em sistemas de CFTV vem de surtos indiretos: a descarga atmosférica provoca um pico de tensão, de milhares de volts, na rede elétrica e nos cabos, e esse pico percorre a fiação elétrica, o cabo de rede e até o cabo de vídeo até chegar aos equipamentos. Em frações de segundo, o surto pode destruir memórias, processadores e capacitores, e a câmera, o DVR ou o switch PoE param de funcionar. O problema raramente é um único componente. Um surto pode queimar a câmera, o DVR e a fonte ao mesmo tempo, porque todos estão conectados à mesma rede elétrica e à mesma infraestrutura de dados. E o erro mais comum que leva à repetição da perda é acreditar que "já queimou uma vez, não vai queimar de novo": sem proteção adequada, uma nova perda na próxima tempestade é provável. A boa notícia é que existem camadas de proteção que reduzem muito o risco. Nenhuma delas oferece proteção absoluta — nenhum sistema é 100% imune a uma descarga direta ou a um surto de energia extrema —, mas a combinação correta de DPS, aterramento equipotencializado, cabeamento adequado e proteção de rede é o que separa um sistema que resiste a tempestades de um sistema que queima a cada temporada de chuvas.',
    sections: [
      {
        h2: 'O que acontece exatamente quando um raio atinge o sistema',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Surto pela rede elétrica</h3>
            <p>O caminho mais comum de entrada é a rede elétrica. O raio eleva a tensão na rede de distribuição, e esse pico entra pela tomada que alimenta a câmera, o DVR ou a fonte. Segundo a Schneider Electric, os DPS de classe II são projetados para proteger as instalações elétricas e os equipamentos eletroeletrônicos contra os efeitos indiretos das descargas atmosféricas, reduzindo o pico de tensão para um valor suportável pelos aparelhos conectados (tipicamente em torno de 1,3 kV a 1,5 kV).</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Surto pelo cabo de rede ou de vídeo</h3>
            <p>O cabo de rede (Ethernet) e o cabo de vídeo (coaxial ou UTP) também captam o campo eletromagnético da descarga. A Axis alerta que cabos de rede não blindados podem ser afetados por surtos causados por campos eletromagnéticos fortes nas proximidades do cabo. Em sistemas IP, o surto pode entrar pela porta PoE do switch e queimar tanto o switch quanto a câmera.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Surto pelo aterramento</h3>
            <p>Se o aterramento do sistema de CFTV não estiver corretamente dimensionado e interligado ao da edificação, o surto pode encontrar caminhos indesejados através dos equipamentos. Uma referência técnica comum é resistência de aterramento de até 10 ohms, comprovada por medição com terrômetro; o valor exato é definido em projeto. Um aterramento inadequado deixa o DPS sem caminho seguro para desviar o surto.</p>
          </div>
        ),
      },
      {
        h2: 'As camadas de proteção que realmente funcionam',
        content: (
          <div className="space-y-4">
            <p>A proteção contra raios em CFTV não é um único dispositivo: é uma arquitetura em camadas. Cada camada reduz a energia do surto antes que ele chegue ao próximo estágio.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Camada 1: DPS na entrada da rede elétrica (classe II)</h3>
            <p>O DPS de classe II é instalado no quadro de distribuição, no ponto de entrada da energia elétrica. Ele é o primeiro obstáculo ao surto que vem da rua. A instalação no quadro é serviço de eletricista habilitado.</p>
            <p>A Schneider Electric recomenda que o DPS seja instalado no ponto de entrada do quadro, conectado a todos os condutores ativos (fases + neutro) e ao terra. Em materiais técnicos da fabricante, a corrente máxima de descarga de 20 kA é citada como adequada para a maioria das aplicações, e a de 45 kA para regiões de alto risco e tempestades frequentes. O dimensionamento correto depende do projeto e deve ser definido por profissional habilitado.</p>
            <p>A NBR 5410 prevê a instalação de DPS em diversas situações, entre elas edificações com para-raios (SPDA) e instalações alimentadas por linha aérea em regiões com alta incidência de trovoadas. Se o seu imóvel se encaixa nesse perfil e não tem DPS no quadro, essa é a primeira lacuna a verificar. A exigência para cada instalação deve ser confirmada por um profissional habilitado, de acordo com a versão vigente da norma.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Camada 2: DPS para as linhas de CFTV (vídeo, dados e alimentação)</h3>
            <p>Além do DPS do quadro, as linhas de sinal e de alimentação das câmeras precisam de proteção específica. Segundo a A3A Engenharia, selecionar um protetor apenas pelo conector ("DPS RJ45", "DPS para câmera") não é suficiente: é necessário conhecer a interface elétrica, a tensão normal do circuito e o nível de exposição do ponto.</p>
            <p>Para sistemas analógicos (coaxiais ou UTP), existem protetores específicos para cabo coaxial com conector BNC e para linhas de par trançado. Para sistemas IP/PoE, existem protetores compatíveis com PoE que desviam o surto para o terra antes que ele atinja a câmera, sem interromper a transmissão de dados e energia.</p>
            <p><strong className="text-white">Onde instalar:</strong> a Axis recomenda que o protetor seja colocado no ponto em que o cabo de rede está prestes a entrar no edifício, desviando o surto para o terra antes que ele alcance a câmera. Para câmeras externas mais distantes, um protetor adicional pode ser instalado junto à própria câmera.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Camada 3: Aterramento adequado e equipotencializado</h3>
            <p>O aterramento é a base de todo o sistema de proteção. Sem um caminho de terra de baixa resistência, o DPS não tem para onde desviar o surto, e a energia acaba passando pelos equipamentos. Uma referência técnica comum é resistência de até 10 ohms, medida com terrômetro por profissional habilitado; o valor exato depende do projeto e do nível de exposição do imóvel.</p>
            <p>Além da resistência, a topologia importa: o aterramento do CFTV deve ser interligado ao sistema de aterramento da edificação por ligação equipotencial, de modo que quadro, DPS, DVR, switch PoE e câmeras referenciem o mesmo terra. Terras independentes e não interligados criam diferenças de potencial durante o surto, e é por essas diferenças que a energia passa pelos equipamentos.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Camada 4: Cabos blindados (STP), fibra óptica e aterramento do switch PoE</h3>
            <p>Se as câmeras são IP e usam PoE, o cabo de rede é um caminho crítico de surto. A Axis recomenda o uso de cabos de rede blindados (STP) em toda a instalação. A blindagem reduz a indução do surto no cabo e desvia parte da energia para o terra antes que ela chegue à câmera.</p>
            <p>Para que a blindagem funcione, porém, é indispensável que o switch PoE (ou midspan) esteja devidamente aterrado. A Axis alerta que um switch de mesa pode não ter conexão de terra pela tomada, e nesse caso ele precisa ser aterrado separadamente. De nada adianta o cabo blindado se o equipamento que o alimenta não tem caminho para o terra.</p>
            <p>Em trechos externos longos ou entre edificações, a fibra óptica com conversores de mídia é uma alternativa que isola eletricamente os pontos e elimina o caminho do surto pelo cabo de dados. Os conversores continuam precisando de proteção na alimentação.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Camada 5: Proteção da rede elétrica local (filtro de linha com DPS ou nobreak)</h3>
            <p>Para câmeras e DVRs que não estão no mesmo quadro principal, um filtro de linha com DPS oferece uma proteção mínima real para setups simples, como um roteador e uma câmera. Para equipamentos essenciais, um nobreak de qualidade mantém o funcionamento durante quedas de energia e ajuda a condicionar a energia, mas não substitui o DPS. A Intelbras reforça que câmeras, fechaduras eletrônicas e hubs de automação são especialmente vulneráveis a surtos e precisam desse tipo de proteção.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de camadas de proteção',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Camada</th>
                  <th className="text-left p-3 text-white font-bold">O que protege</th>
                  <th className="text-left p-3 text-white font-bold">Onde instalar</th>
                  <th className="text-left p-3 text-white font-bold">Referência técnica</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">DPS classe II no quadro</td><td className="p-3">Rede elétrica de toda a edificação</td><td className="p-3">Ponto de entrada do quadro, fases + neutro + terra</td><td className="p-3">NBR 5410; dimensionar conforme o risco da região</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">DPS para linhas de CFTV</td><td className="p-3">Cabo de vídeo, dados e alimentação</td><td className="p-3">Entrada do edifício e junto à câmera externa</td><td className="p-3">Protetores BNC, UTP ou PoE, conforme a interface</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Aterramento e equipotencialização</td><td className="p-3">Todo o sistema</td><td className="p-3">Hastes ou malha interligadas ao terra da edificação</td><td className="p-3">Referência comum: resistência até 10 Ω (terrômetro)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cabo blindado (STP) ou fibra óptica</td><td className="p-3">Cabo de rede IP</td><td className="p-3">Trechos externos e longos</td><td className="p-3">Blindagem contínua até o terra, ou isolamento por fibra</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Aterramento do switch PoE</td><td className="p-3">Porta PoE e câmera</td><td className="p-3">Ponto de alimentação (switch ou midspan)</td><td className="p-3">Aterrar separadamente se não houver terra pela tomada</td></tr>
                <tr><td className="p-3 font-semibold text-white">Filtro com DPS ou nobreak</td><td className="p-3">Câmera ou DVR individual</td><td className="p-3">Tomada do equipamento</td><td className="p-3">Proteção mínima para setup simples</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que fazer depois que as câmeras já queimaram',
        content: (
          <div className="space-y-4">
            <p>Antes de qualquer verificação, desligue o disjuntor do circuito afetado e não toque em fiação, quadro ou equipamento com sinais de queima (cheiro, fuligem, derretimento). Se houver aquecimento, fumaça ou risco de incêndio, acione o Corpo de Bombeiros e chame um eletricista habilitado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Não reconecte equipamento novo na mesma infraestrutura sem corrigir a proteção</h3>
            <p>Se as câmeras ou o DVR queimaram, não os substitua e ligue na mesma infraestrutura sem antes corrigir as camadas de proteção. Um equipamento novo ligado na mesma rede sem DPS e sem aterramento adequado tem alta probabilidade de queimar na próxima tempestade, e o prejuízo se repete.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Peça a verificação do aterramento e do DPS antes de reinstalar</h3>
            <p>Antes de instalar câmeras novas, peça a um profissional habilitado que meça a resistência do aterramento com terrômetro e confira se ele está interligado ao terra da edificação. Peça também que verifique se o DPS do quadro está funcional (alguns modelos têm indicador de status) e se há protetores nas linhas de CFTV. Se apenas parte das câmeras parou e você não sabe se foi queima ou outra falha, veja <Link to="/blog/camera-fora-do-ar-causas-solucoes" className="text-white underline hover:text-slate-300">câmera fora do ar: as causas mais comuns e como resolver</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Substitua o que queimou, mas priorize a proteção</h3>
            <p>A substituição das câmeras e do DVR é necessária, mas a prioridade deve ser a proteção. O custo de um DPS de classe II e de um conjunto de protetores para as linhas de CFTV costuma ser muito menor do que o de substituir câmeras, DVR e switch a cada temporada de chuvas. Se o DVR sobreviveu, mas deixou de gravar, veja <Link to="/blog/dvr-mostra-imagem-ao-vivo-mas-nao-grava" className="text-white underline hover:text-slate-300">DVR mostra imagem ao vivo, mas não grava: o que verificar antes de perder provas</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">4. Documente o que aconteceu</h3>
            <p>Anote quais equipamentos queimaram, em que ponto da rede estavam conectados e se havia proteção, e tire fotos. Essas informações ajudam o técnico a identificar a lacuna de proteção que permitiu o dano, e a corrigi-la antes da próxima tempestade. Se o imóvel tem seguro, avise a seguradora: a cobertura para danos elétricos depende da apólice.</p>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não acredite em "proteção absoluta"</h3>
            <p>Nenhum DPS, aterramento ou cabo blindado oferece proteção total contra uma descarga direta ou um surto de energia extrema. O objetivo da proteção é reduzir o risco e aumentar a resiliência do sistema, e não torná-lo invulnerável. Desconfie de qualquer promessa de "proteção 100% contra raios".</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não use apenas um filtro de linha comum</h3>
            <p>Um filtro de linha sem DPS não protege contra surtos de alta tensão. A Intelbras diferencia claramente: o filtro comum é básico; o filtro com DPS oferece proteção mínima real; o nobreak é a melhor escolha para equipamentos essenciais. Para CFTV, o ponto de partida é um DPS de classe II no quadro e protetores nas linhas.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não crie aterramentos independentes sem interligá-los</h3>
            <p>Um terra "só do CFTV", sem ligação equipotencial com o aterramento da edificação, cria diferenças de potencial durante o surto e pode direcionar a energia para os equipamentos em vez de desviá-la para o solo. O aterramento deve ser adequado ao projeto e interligado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não deixe cabos de rede externos sem proteção</h3>
            <p>A Axis recomenda cabo blindado (STP) em toda a instalação, com a blindagem em caminho contínuo até o terra. Cabo comum sem proteção em áreas externas fica mais exposto ao surto induzido, e o uso de cabo próprio para ambiente externo também importa.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a norma nem improvise na parte elétrica</h3>
            <p>Verifique com um profissional habilitado se a sua instalação exige DPS conforme a NBR 5410, e deixe quadro, DPS e aterramento com eletricista. Mexer no quadro ou no aterramento por conta própria expõe você a risco de choque e pode agravar o problema.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A inspeção visual dos equipamentos e o registro do que queimou são os passos iniciais. Mas a arquitetura de proteção de um CFTV exige avaliação profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Dimensionamento do DPS</strong> — a escolha da corrente de descarga depende da frequência de descargas na região e do nível de exposição do imóvel.</li>
              <li><strong className="text-white">Projeto de aterramento</strong> — número de hastes, seção do condutor, equipotencialização e medição com terrômetro, por profissional habilitado.</li>
              <li><strong className="text-white">Seleção de protetores para linhas de CFTV</strong> — a escolha correta depende da interface elétrica (BNC, UTP, PoE), da tensão do circuito e do nível de proteção necessário.</li>
              <li><strong className="text-white">Instalação de DPS em linhas PoE</strong> — exige compatibilidade com o switch e com a blindagem do cabo.</li>
              <li><strong className="text-white">Substituição de equipamentos queimados</strong> — com verificação da infraestrutura antes de reconectar os novos.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de CFTV em Curitiba e Região Metropolitana. A avaliação identifica quais camadas de proteção estão ausentes e apresenta um plano para reduzir o risco de nova perda, sem prometer proteção absoluta. As partes de quadro elétrico e aterramento devem ser executadas por eletricista habilitado, em conjunto com a equipe de CFTV.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Câmeras que queimam depois de um raio não são vítimas de azar: são vítimas de lacunas de proteção. O surto indireto encontra o caminho mais fácil: a rede elétrica sem DPS, o cabo de rede sem proteção, o aterramento inadequado ou não interligado, ou o switch PoE sem terra.</p>
            <p>A proteção eficaz é uma arquitetura em camadas: DPS classe II no quadro (a NBR 5410 prevê DPS em diversas situações, como edificações com para-raios e alimentação por linha aérea em regiões de muita trovoada), protetores nas linhas de CFTV, aterramento equipotencializado de baixa resistência e cabos blindados (STP) com switch PoE aterrado, ou fibra óptica nos trechos críticos.</p>
            <p>Nenhuma camada oferece proteção absoluta. Mas a combinação correta reduz drasticamente o risco de nova perda e transforma um sistema que queima a cada tempestade em um sistema que resiste e continua gravando.</p>
            <p>Se o seu CFTV já queimou uma vez, a prioridade não é apenas substituir os equipamentos: é corrigir a arquitetura de proteção antes que a próxima tempestade chegue. Para manter essas revisões em dia, veja também <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>. A Intelsecsul realiza diagnóstico e <Link to="/servicos/manutencao/" className="text-white underline hover:text-slate-300">manutenção de CFTV</Link> em Curitiba e Região Metropolitana, com avaliação das camadas de proteção e plano de correção, para que você não perca tudo de novo.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de câmeras e CFTV</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Um raio pode queimar a câmera mesmo sem atingir diretamente o imóvel?',
        answer: 'Sim. A maior parte dos danos vem de surtos indiretos: a descarga provoca um pico de tensão, de milhares de volts, na rede elétrica e nos cabos, e esse pico percorre a fiação até os equipamentos. O raio não precisa acertar a câmera; basta cair próximo o suficiente para induzir o surto na rede elétrica ou no cabo de rede.',
      },
      {
        question: 'DPS resolve completamente o problema de raio?',
        answer: 'Não. O DPS reduz o risco e é uma camada essencial de proteção, mas nenhum dispositivo oferece proteção absoluta contra uma descarga direta ou um surto extremo. A proteção eficaz combina DPS no quadro, DPS nas linhas de CFTV, aterramento adequado e equipotencializado e cabos blindados ou fibra óptica, e cada camada reduz a energia do surto antes que ela chegue ao próximo estágio.',
      },
      {
        question: 'Qual a diferença entre DPS de classe II e protetor para CFTV?',
        answer: 'O DPS de classe II é instalado no quadro de distribuição e protege a instalação elétrica como um todo contra surtos indiretos. O protetor para CFTV é instalado nas linhas de sinal e alimentação (cabo de vídeo, cabo de rede, PoE) e protege especificamente as câmeras e o DVR contra surtos que entram por esses cabos. Os dois são complementares: um não substitui o outro.',
      },
      {
        question: 'Meu aterramento precisa ter quantos ohms?',
        answer: 'Uma referência técnica comum é de até 10 ohms, medida com terrômetro por profissional habilitado. O valor exato depende do projeto e do nível de exposição do imóvel, e o aterramento do CFTV deve estar interligado (equipotencializado) ao da edificação.',
      },
      {
        question: 'Cabo de rede blindado (STP) realmente faz diferença?',
        answer: 'Faz diferença quando bem instalado. A blindagem reduz a indução do surto no cabo e desvia parte da energia para o terra antes que ela chegue à câmera, mas só funciona se houver caminho contínuo até o terra, ou seja, se o switch PoE estiver devidamente aterrado. Cabo blindado com switch sem terra não protege. Em trechos externos longos, a fibra óptica com conversores é uma alternativa que isola eletricamente os pontos.',
      },
      {
        question: 'Posso simplesmente trocar as câmeras queimadas e ligar de novo?',
        answer: 'Não sem antes corrigir a proteção. Se você substituir as câmeras na mesma rede sem DPS e sem aterramento adequado, a chance de queimar novamente na próxima tempestade é alta. A ordem correta é: desligar o circuito afetado, verificar aterramento e quadro com profissional habilitado, instalar DPS e protetores, e só então reconectar os equipamentos novos.',
      },
    ],
    internalLink: {
      text: 'Suas câmeras queimaram depois de um raio? Precisa avaliar a proteção antes de reinstalar?',
      url: '/servicos/manutencao/',
      linkText: 'Ver Manutenção',
    },
    whatsappMessage: 'Vim do blog e minhas câmeras queimaram depois de um raio',
    ctaFinal: {
      title: 'Suas câmeras queimaram depois de um raio? Precisa avaliar a proteção antes de reinstalar?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de CFTV em Curitiba e Região Metropolitana, com avaliação das camadas de proteção e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'controle-remoto-portao-nao-funciona-bateria-codificacao-receptor',
    slug: 'controle-remoto-portao-nao-funciona-bateria-codificacao-receptor',
    title: 'Controle do Portão Não Funciona: Bateria, Código ou Receptor',
    metaTitle: 'Controle do Portão Não Funciona: Bateria, Código ou Receptor',
    metaDescription: 'Controle do portão não funciona? Veja como separar bateria fraca, codificação, alcance e interferência, receptor e placa, sem ficar com o portão aberto.',
    h1: 'Controle remoto do portão não funciona: bateria, codificação ou receptor?',
    category: 'Portão Eletrônico',
    readTime: '9 min de leitura',
    publishedDate: '2026-10-22',
    updatedDate: '2026-11-10',
    summary: 'Quando o controle do portão para de funcionar, o problema costuma estar em quatro pontos: bateria do transmissor, codificação entre controle e receptor, receptor ou antena (alcance e interferência) e placa de comando. Um teste de escopo simples (um controle ou todos?) mostra por onde começar, antes de comprar controle novo ou chamar técnico.',
    intro: 'Quando o controle remoto do portão deixa de funcionar, o problema pode estar em quatro pontos distintos: a bateria do transmissor (descarregada ou mal contatada), a codificação entre controle e receptor (dessincronização ou perda de memória), o receptor ou a antena (alcance reduzido, interferência ou falha na recepção) ou a placa de comando (que processa o sinal e aciona o motor). A boa notícia é que a ordem de investigação pode ser padronizada, e na maioria dos casos o próprio usuário consegue identificar em qual desses pontos está a falha antes de chamar um técnico. O problema é duplo e imediato: você pode ficar preso do lado de fora da sua própria casa ou condomínio, ou deixar o portão aberto por não conseguir fechá-lo. É diferente de um problema no motor ou no trilho: nesse caso o portão se move, mas aqui o comando não chega. A triagem correta evita duas decisões ruins: forçar o portão manualmente (o que pode danificar o mecanismo) ou comprar um controle novo sem necessidade, quando o problema era apenas bateria ou reprogramação.',
    sections: [
      {
        h2: 'Primeiro: descubra se o problema é o controle ou o sistema',
        content: (
          <div className="space-y-4">
            <p>Antes de qualquer verificação no controle, confirme duas coisas simples: se o portão tem energia (disjuntor ligado e LED da placa aceso) e se o motor não ficou destravado manualmente (com o motor destravado, nenhum comando move o portão). Depois, faça o teste de escopo: o problema afeta apenas um controle ou todos os controles do portão?</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Se apenas um controle não funciona</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O problema está no próprio controle (bateria, botão, codificação ou dano físico).</li>
              <li>Os demais controles funcionam normalmente, o que descarta falha no receptor ou na placa.</li>
              <li>A solução mais provável é troca de bateria ou reprogramação do controle específico.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Se todos os controles pararam de funcionar ao mesmo tempo</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O problema está no receptor, na antena ou na placa de comando, e não nos controles individuais.</li>
              <li>Trocar a bateria de um controle não vai resolver, porque o problema não está no transmissor.</li>
              <li>A verificação exige acesso ao receptor (que fica junto ao motor) e, possivelmente, diagnóstico técnico.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Se o controle funciona às vezes (intermitente)</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O problema pode ser bateria fraca (o controle ainda emite sinal, mas com potência reduzida), alcance no limite (funciona perto do portão, mas não de longe) ou interferência de outros dispositivos.</li>
              <li>Também pode ser botão com mau contato (o contato elétrico falha de forma intermitente).</li>
            </ul>
            <p>Esse teste de escopo é o atalho mais valioso da triagem. Ele evita que você compre um controle novo quando o problema é o receptor, ou que chame um técnico quando a solução é apenas trocar a bateria.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Bateria fraca ou mal contatada — a causa mais comum',
        content: (
          <div className="space-y-4">
            <p>A bateria fraca é, de longe, a causa número um de controle que para de funcionar. Os sintomas clássicos são: alcance muito reduzido (o portão só abre quando você está bem perto), necessidade de apertar o botão várias vezes para o portão reagir, ou abertura que funciona "uma vez sim, uma vez não". Muitos controles de portão usam bateria de 12 V (modelo 23A ou A23).</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar e resolver</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Verifique o LED do controle.</strong> Ao apertar o botão, o LED deve acender com brilho firme. Se não acender, ou se estiver fraco e oscilante, a bateria está descarregada.</li>
              <li><strong className="text-white">Substitua a bateria.</strong> Use uma bateria nova, de boa qualidade e com a especificação correta (geralmente 12 V, modelo 23A ou A23). Baterias de marcas desconhecidas podem ter vida útil curta e tensão instável.</li>
              <li><strong className="text-white">Verifique a polaridade.</strong> Confira se a bateria está instalada com o polo positivo (+) e o negativo (−) na posição correta. Uma bateria invertida não faz o controle funcionar e pode danificar o circuito.</li>
              <li><strong className="text-white">Verifique o contato do compartimento.</strong> Oxidação nos contatos (uma camada esverdeada ou escura) impede a passagem de corrente. Limpe com um pano seco ou um cotonete com álcool isopropílico, e evite lixar, porque isso pode remover o revestimento do contato.</li>
            </ul>
            <p>Se a bateria nova não resolver, o problema pode ser o botão do controle (contato interno desgastado) ou o cristal oscilador (componente que gera a frequência de transmissão). Nesse caso, o controle precisa ser substituído ou reparado por um técnico especializado.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Codificação dessincronizada — o controle "esqueceu" o código',
        content: (
          <div className="space-y-4">
            <p>Mesmo com bateria nova, o controle pode estar dessincronizado do receptor. Isso acontece quando o código gravado no controle não corresponde mais ao código memorizado no receptor, por queda de energia, choque, manipulação acidental ou simplesmente com o tempo. Em controles com rolling code (código rolante), a dessincronização é mais comum depois de muitos acionamentos fora do alcance do receptor, porque o contador do controle avança e o receptor perde a referência.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Código fixo x rolling code: por que isso importa</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Código fixo:</strong> o controle envia sempre o mesmo código a cada acionamento. É mais simples e mais barato, mas vulnerável à clonagem.</li>
              <li><strong className="text-white">Rolling code (código rolante):</strong> o controle gera um novo código a cada acionamento, calculado a partir de uma chave secreta compartilhada com o receptor e de um contador que avança. É o padrão das marcas atuais e muito mais seguro contra clonagem.</li>
            </ul>
            <p>Se o seu controle é rolling code, a reprogramação exige que o receptor aprenda o novo código do controle, geralmente pressionando um botão de "aprender" ou "memorizar" no receptor e, em seguida, acionando o controle. Se o seu controle é código fixo, a reprogramação pode envolver a configuração de jumpers ou dip switches no controle e no receptor, ou a memorização do código fixo no receptor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como reprogramar (procedimento geral)</h3>
            <p>O procedimento varia conforme a marca e o modelo, mas a lógica é comum:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Localize o receptor (geralmente junto ao motor do portão, dentro da caixa de comando). Em muitos modelos, o botão de memória fica acessível sem tocar em partes energizadas. Se for preciso abrir a caixa, desligue a energia antes e, em caso de dúvida sobre partes ligadas à rede elétrica (127/220 V), deixe com um técnico.</li>
              <li>Localize o botão de programação ou memória (pode estar identificado como "MEMO", "LEARN", "S1" ou similar).</li>
              <li>Pressione o botão até que o LED de memória acenda ou pisque (o tempo varia, de 1 a 3 segundos).</li>
              <li>Acione o controle que você quer cadastrar, pressionando o botão desejado.</li>
              <li>Aguarde a confirmação (o LED pisca ou emite um bipe).</li>
              <li>Teste o controle a uma distância curta do portão.</li>
            </ol>
            <p><strong className="text-white">Atenção:</strong> se o receptor estiver com a memória cheia (alguns modelos suportam um número limitado de controles), pode ser necessário apagar todos os controles e reprogramá-los do zero. Isso apaga também os controles antigos, e em condomínios desativa os controles de todos os moradores. Por isso, faça isso apenas se tiver todos os controles em mãos para reprogramar, ou deixe com um técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Alcance reduzido, antena ou interferência',
        content: (
          <div className="space-y-4">
            <p>Se o controle funciona apenas quando você está muito perto do portão, mas falha a distâncias maiores, o problema não é necessariamente a codificação nem a bateria: é o alcance do sinal de rádio. Vários fatores afetam esse alcance.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Antena do receptor</h3>
            <p>O receptor precisa de uma antena para captar o sinal do controle. Em muitos motores, a antena é um fio rígido (às vezes com cerca de 17 cm, sintonizado para 433,92 MHz) ou um fio solto que pode estar mal posicionado, dobrado ou desconectado. Se a antena estiver enrolada, cortada ou ausente, o alcance cai drasticamente.</p>
            <p><strong className="text-white">O que fazer:</strong> verifique se a antena está estendida, reta e conectada ao receptor. Se o receptor estiver dentro de uma caixa metálica (que funciona como "jaula de Faraday"), o sinal é bloqueado, e nesse caso uma antena externa conectada por cabo coaxial de 50 ohms pode resolver.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Interferência de outros dispositivos</h3>
            <p>Certos dispositivos emitem radiofrequência na mesma faixa do controle (geralmente 433 MHz) e podem "abafar" o sinal. As fontes mais comuns são lâmpadas LED e fluorescentes compactas (principalmente as de baixa qualidade), sistemas de segurança e comunicação que usam a mesma frequência e estações de rádio ou TV de alta potência nas proximidades.</p>
            <p><strong className="text-white">O que fazer:</strong> teste o controle com as lâmpadas próximas ao receptor desligadas. Se o alcance melhorar, o problema é interferência das lâmpadas. Para interferência de sistemas de segurança ou estações de rádio, pode ser necessário um receptor em frequência alternativa ou um retrofit no sistema de controle.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Posicionamento do receptor</h3>
            <p>O receptor deve estar o mais exposto possível ao sinal do controle. Se ele estiver atrás de paredes grossas, dentro de armários metálicos ou muito próximo ao solo, o alcance é reduzido. Reposicionar o receptor ou instalar uma antena externa melhora a recepção.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Receptor ou placa de comando com defeito',
        content: (
          <div className="space-y-4">
            <p>Se todos os controles pararam de funcionar, a bateria dos controles está boa e a antena está OK, o problema pode estar no receptor ou na placa de comando.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como saber se é o receptor ou a placa</h3>
            <p>O receptor é o módulo que capta o sinal de rádio e o traduz em um comando elétrico para a placa. A placa é o "cérebro" que processa esse comando e aciona o motor. Dois testes simples ajudam a separar os dois:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Teste com o botão interno (na placa ou na botoeira).</strong> Se o portão abre e fecha normalmente pelo botão interno, a placa e o motor estão funcionando, e o problema está no receptor ou na antena, ou seja, na recepção do sinal do controle. Se o portão também não responde ao botão interno, veja <Link to="/blog/portao-eletronico-nao-abre-ou-nao-fecha" className="text-white underline hover:text-slate-300">portão eletrônico não abre ou não fecha: causas e o que verificar</Link>.</li>
              <li><strong className="text-white">Observe o LED do receptor.</strong> Muitos receptores têm um LED que pisca quando recebem um sinal válido do controle. Se o LED não piscar quando você aperta o controle, o receptor não está recebendo o sinal (problema de antena, bateria do controle ou frequência). Se o LED piscar mas o portão não abrir, o problema está na comunicação entre o receptor e a placa ou na própria placa.</li>
            </ul>
            <p>Medições elétricas no receptor e na placa (tensão de alimentação, por exemplo) variam de modelo para modelo e devem ser feitas por um técnico.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Substituição do receptor</h3>
            <p>Em muitos modelos, o receptor é um módulo separado ou plugável, o que permite substituí-lo sem trocar a placa inteira. A compatibilidade e a necessidade de reprogramar os controles dependem do modelo. Quando possível, substituir o receptor pode ser uma solução mais barata do que trocar a placa de comando.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Cenário</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Apenas um controle não funciona</td><td className="p-3">LED do controle acende? Bateria nova?</td><td className="p-3">Bateria fraca ou controle com defeito</td><td className="p-3">Trocar bateria; testar outro controle</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Todos os controles pararam</td><td className="p-3">Portão tem energia? Botão interno funciona?</td><td className="p-3">Receptor, antena ou placa</td><td className="p-3">Testar botão interno; verificar antena</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Controle funciona só perto</td><td className="p-3">Antena do receptor estendida?</td><td className="p-3">Alcance reduzido ou interferência</td><td className="p-3">Estender antena; testar sem lâmpadas LED</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Controle funciona às vezes</td><td className="p-3">Bateria e botão do controle</td><td className="p-3">Bateria fraca ou contato intermitente</td><td className="p-3">Trocar bateria; limpar contatos</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Controle novo não funciona</td><td className="p-3">Receptor aprendeu o código?</td><td className="p-3">Codificação não realizada</td><td className="p-3">Reprogramar conforme o manual</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">LED do receptor não pisca</td><td className="p-3">Antena e bateria do controle</td><td className="p-3">Receptor sem recepção</td><td className="p-3">Verificar antena; testar outro controle</td></tr>
                <tr><td className="p-3 font-semibold text-white">LED do receptor pisca, mas o portão não abre</td><td className="p-3">Botão interno funciona?</td><td className="p-3">Comunicação receptor-placa</td><td className="p-3">Diagnóstico técnico da placa</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não force o portão manualmente sem destravar o motor</h3>
            <p>Se o controle não funciona e você precisa sair ou entrar, use o sistema de destravamento manual do motor (uma chave ou alavanca que libera o mecanismo). Forçar o portão com o motor engatado pode danificar a cremalheira, a correia ou o próprio motor. O procedimento de destravamento varia conforme o modelo: consulte o manual.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não compre um controle novo sem testar a bateria e a reprogramação</h3>
            <p>A maioria dos controles "defeituosos" só precisa de bateria nova ou reprogramação. Comprar um controle novo antes de esgotar essas duas verificações é gasto desnecessário. Além disso, um controle novo também precisa ser compatível (frequência e tipo de código) e programado no receptor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não altere a codificação sem ter todos os controles em mãos</h3>
            <p>Se você fizer o procedimento de apagar todos os controles do receptor para reprogramar do zero, os controles antigos que não forem reprogramados deixarão de funcionar. Em condomínios, isso significa deixar todos os moradores sem acesso. Só faça isso se tiver todos os controles que precisam de acesso ao portão.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a antena do receptor</h3>
            <p>A antena não é um "detalhe": sem ela, o alcance do controle cai drasticamente. Verifique se o fio da antena está estendido, reto e conectado, e não enrolado dentro da caixa do motor. Uma antena mal posicionada é uma causa comum de "controle que só funciona de perto".</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não descarte a interferência de lâmpadas LED</h3>
            <p>Lâmpadas LED e fluorescentes próximas ao receptor podem gerar interferência de radiofrequência e reduzir o alcance do controle. Se o controle funciona bem durante o dia e falha à noite (quando as luzes estão acesas), a interferência das lâmpadas é uma suspeita forte. Teste com as luzes desligadas.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A troca de bateria, a limpeza de contatos e a reprogramação do controle (com os cuidados descritos) são procedimentos que o usuário pode fazer. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Todos os controles pararam e o botão interno funciona — o problema está no receptor ou na antena, e a substituição do módulo exige conhecimento técnico.</li>
              <li>O receptor não responde mesmo com bateria nova, antena conectada e reprogramação — pode ser falha no receptor ou na placa de comando.</li>
              <li>O portão não responde a nenhum comando (controle, botão interno, botoeira) — pode ser problema na placa de comando, no motor ou na alimentação.</li>
              <li>O controle funciona, mas o portão não se move ou para no meio do caminho — o problema pode estar no motor, no capacitor ou no fim de curso, e não no controle. Veja <Link to="/blog/portao-eletronico-trava-no-meio-do-caminho-causas" className="text-white underline hover:text-slate-300">portão eletrônico trava no meio do caminho: causas além do barulho</Link>.</li>
              <li>Você não se sente seguro para acessar o receptor ou mexer na fiação — o receptor fica dentro da caixa do motor, que envolve risco elétrico.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">manutenção de portões automáticos</Link> em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica se o problema é bateria, codificação, alcance, receptor ou placa — e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Controle remoto do portão que não funciona tem, na grande maioria dos casos, uma causa identificável: bateria fraca (a mais comum), codificação dessincronizada (especialmente em rolling code), alcance reduzido por antena ou interferência, receptor com defeito ou placa de comando com falha.</p>
            <p>A triagem começa pelo teste de escopo (um controle ou todos?) e segue para a bateria, a antena e a reprogramação. E a regra que vale para todos os cenários: não force o portão manualmente sem destravar o motor, não compre controle novo sem testar bateria e reprogramação, e não apague todos os controles do receptor sem ter todos em mãos.</p>
            <p>Se a triagem não resolver, ou se o problema envolver receptor ou placa, a avaliação de um técnico especializado é o caminho mais seguro. Se o portão responde, mas faz esforço ou ruído, veja também <Link to="/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito" className="text-white underline hover:text-slate-300">portão eletrônico faz barulho: quando é ajuste e quando é defeito</Link>. Para substituição ou cópias com codificação compatível, consulte nosso serviço de <Link to="/servicos/controle-remoto-para-portao/" className="text-white underline hover:text-slate-300">controle remoto para portão</Link>. A Intelsecsul realiza diagnóstico e <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">manutenção de portões automáticos</Link> em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/portao-automatico/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de portão automático</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Controle do portão não funciona, mas o botão interno funciona. O que pode ser?',
        answer: 'Se o botão interno (na botoeira ou na placa) abre e fecha o portão normalmente, a placa e o motor estão funcionando. O problema está na recepção do sinal do controle: pode ser bateria fraca, antena do receptor desconectada ou mal posicionada, receptor com defeito ou codificação dessincronizada. Comece pela bateria e pela antena; se não resolver, teste a reprogramação.',
      },
      {
        question: 'Troquei a bateria do controle e ele continua não funcionando. O que fazer?',
        answer: 'Se a bateria nova não resolveu, verifique: (1) se a polaridade está correta; (2) se os contatos do compartimento estão limpos; (3) se o LED do controle acende ao apertar o botão; (4) se o controle precisa de reprogramação no receptor. Se o LED não acender nem com bateria nova, o controle pode estar com defeito interno (botão ou cristal) e precisar de substituição.',
      },
      {
        question: 'Como saber se o problema é o controle ou o receptor?',
        answer: 'Faça o teste de escopo: se apenas um controle não funciona e os outros funcionam, o problema é o controle. Se todos os controles pararam ao mesmo tempo, o problema é o receptor, a antena ou a placa (confirme antes que o portão tem energia e que o motor não está destravado). Outro teste útil: observe se o LED do receptor pisca quando você aperta o controle. Se não piscar, o receptor não está recebendo o sinal.',
      },
      {
        question: 'Controle funciona só quando estou perto do portão. Como melhorar o alcance?',
        answer: 'Verifique a antena do receptor: ela deve estar estendida, reta e conectada. Se o receptor estiver dentro de caixa metálica, uma antena externa com cabo coaxial de 50 ohms pode melhorar o alcance. Também teste se há interferência de lâmpadas LED próximas ao receptor: desligue-as e veja se o alcance melhora. Se o problema persistir, o receptor pode estar com sensibilidade reduzida e precisar de substituição.',
      },
      {
        question: 'Qual a diferença entre controle de código fixo e rolling code?',
        answer: 'O código fixo envia sempre o mesmo sinal a cada acionamento: é mais simples, mas pode ser clonado. O rolling code (código rolante) gera um novo código a cada acionamento, tornando a clonagem muito mais difícil. Controles rolling code, quando dessincronizados, geralmente precisam ser reprogramados no receptor para voltar a funcionar.',
      },
      {
        question: 'Posso usar um controle universal no meu portão?',
        answer: 'Depende da compatibilidade. O controle universal precisa operar na mesma frequência do receptor (geralmente 433,92 MHz) e ser compatível com o tipo de codificação (código fixo ou rolling code). Controles universais de código fixo podem funcionar em receptores de código fixo; para rolling code, é necessário um controle compatível com o protocolo específico do fabricante. Verifique a compatibilidade e prefira produtos de origem confiável antes de comprar.',
      },
    ],
    internalLink: {
      text: 'Seu controle não está funcionando? Precisa de ajuda para diagnosticar bateria, codificação ou receptor?',
      url: '/servicos/controle-remoto-para-portao/',
      linkText: 'Ver Controle Remoto para Portão',
    },
    whatsappMessage: 'Vim do blog e meu controle do portão não funciona',
    ctaFinal: {
      title: 'Seu controle não está funcionando? Precisa de ajuda para diagnosticar bateria, codificação ou receptor?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de portões automáticos em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'fechadura-eletromagnetica-nao-trava-porta-aberta-eletroima-perde-forca',
    slug: 'fechadura-eletromagnetica-nao-trava-porta-aberta-eletroima-perde-forca',
    title: 'Fechadura Eletromagnética Não Trava: Causas e Diagnóstico',
    metaTitle: 'Fechadura Eletromagnética Não Trava: Causas e Diagnóstico',
    metaDescription: 'Fechadura eletromagnética não trava? Veja as causas (armadura, tensão e fonte, borrachas, sujeira e desgaste) e como diagnosticar antes de comprometer a área.',
    h1: 'Fechadura eletromagnética não trava: porta fica aberta ou eletroímã perde força',
    category: 'Fechaduras Eletromagnéticas',
    readTime: '9 min de leitura',
    publishedDate: '2026-10-26',
    updatedDate: '2026-11-10',
    summary: 'Fechadura eletromagnética que não trava, ou que abre com um empurrão, deixa a área restrita vulnerável. As causas mais comuns são alinhamento e assentamento da armadura (anéis de borracha, parafuso central), tensão e fonte insuficientes, sujeira nas faces de contato, desgaste mecânico e instalação elétrica incorreta. Veja como diagnosticar com segurança.',
    intro: 'Uma fechadura eletromagnética (um tipo de fechadura eletrônica) que não trava, ou que trava mas cede com um simples empurrão, representa uma falha crítica de segurança: a área restrita fica vulnerável e o acesso que deveria ser controlado passa a ser livre. Com frequência, o problema não está no eletroímã em si, mas na instalação e na infraestrutura ao redor dele. As causas mais comuns se distribuem em cinco frentes: alinhamento e assentamento da armadura (contraplaca), com o erro pouco visível de apertar demais o parafuso central ou omitir os anéis de borracha; tensão e fonte de alimentação (queda de tensão por cabo fino ou fonte distante, fonte queimada ou sem backup); sujeira e oxidação nas faces de contato; desgaste mecânico da armadura ou do eletroímã; e instalação elétrica incorreta no acionamento e na proteção contra picos. Este guia separa cada causa, mostra o que você pode verificar com segurança e indica o momento em que a falha deixa de ser ajuste e passa a exigir assistência técnica.',
    sections: [
      {
        h2: 'Primeiro: entenda o que "não travar" significa na prática',
        content: (
          <div className="space-y-4">
            <p>Uma fechadura eletromagnética funciona por atração magnética: o eletroímã energizado atrai a armadura (contraplaca) fixada na porta, mantendo-a presa contra a face do eletroímã. Para que a força de retenção nominal (150 kgf, 300 kgf ou mais) seja entregue, três condições precisam ser atendidas ao mesmo tempo:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Contato pleno</strong> entre a face do eletroímã e a armadura, sem vão de ar, sem sujeira e sem desalinhamento.</li>
              <li><strong className="text-white">Corrente suficiente</strong> para saturar o campo magnético, ou seja, tensão correta nos terminais da fechadura.</li>
              <li><strong className="text-white">Mecânica livre:</strong> a armadura precisa de um leve jogo para se acomodar ao eletroímã quando a porta fecha.</li>
            </ul>
            <p>Quando qualquer uma dessas condições falha, o sintoma aparece: a porta não trava (a armadura nem chega a colar), trava mas abre com empurrão (a força de retenção está reduzida) ou trava de forma intermitente (contato instável). A triagem abaixo segue essa lógica.</p>
            <p>Enquanto a falha não é corrigida, a área está desprotegida. Use outra forma de trancar a porta (como uma tranca ou fechadura mecânica) e avise os responsáveis, sem nunca bloquear uma rota de saída.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Alinhamento e assentamento da armadura (o erro pouco visível)',
        content: (
          <div className="space-y-4">
            <p>Este é um dos problemas mais comuns e um dos mais mal interpretados. A armadura (contraplaca) precisa de contato plano com a face do eletroímã para gerar a força de atração prometida. Muitos instaladores, na intenção de deixar a instalação "firme", apertam excessivamente o parafuso central da armadura. Isso é um erro sério: a armadura fica rígida e perde a capacidade de se acomodar ao eletroímã quando a porta fecha. Qualquer milímetro de desalinhamento da porta cria um vão de ar (gap), e onde há ar, o magnetismo não é eficiente.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O papel dos anéis de borracha</h3>
            <p>Os anéis de borracha que acompanham a fechadura são instalados entre o suporte e a armadura. Eles funcionam como amortecedores, permitindo que a armadura tenha um leve jogo mecânico para se alinhar ao eletroímã. A ausência desses anéis, ou o aperto excessivo do parafuso central, elimina essa flexibilidade e reduz drasticamente a força de retenção.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar e resolver</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Verifique os anéis de borracha.</strong> Confira se estão instalados entre o suporte e a armadura. Se não estiverem, essa é a primeira correção.</li>
              <li><strong className="text-white">Folgue ligeiramente o parafuso central da armadura,</strong> conforme o manual do fabricante. A armadura deve ter uma leve folga, o suficiente para se acomodar ao eletroímã quando a porta fecha, sem ficar solta ou balançando.</li>
              <li><strong className="text-white">Verifique o alinhamento visual</strong> entre a armadura e o eletroímã. As duas faces devem coincidir; se houver desvio lateral ou vertical, a armadura precisa ser reposicionada.</li>
              <li><strong className="text-white">Teste o contato com uma folha de papel.</strong> Com a fechadura energizada, coloque uma folha entre a armadura e o eletroímã e feche a porta, mantendo os dedos longe da área de contato. Se a folha sair com facilidade, há vão de ar; se estiver presa, o contato é bom.</li>
              <li><strong className="text-white">Se a armadura estiver deformada ou empenada,</strong> ela não consegue assentar corretamente. Nesse caso, a substituição é necessária.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Tensão e fonte de alimentação insuficientes',
        content: (
          <div className="space-y-4">
            <p>Eletroímãs são dispositivos indutivos que exigem corrente constante para manter o campo magnético saturado. Se a tensão que chega à fechadura estiver abaixo do nominal (12 VDC ou 24 VDC), a força de atração cai drasticamente. O sintoma clássico é uma fechadura que "parece ligada" (o LED acende), mas não tem força para segurar a porta. Um zumbido audível, por outro lado, pode indicar fonte AC ou não filtrada.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Causas comuns de tensão baixa</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Cabo de alimentação fino ou muito longo.</strong> Cabos de bitola insuficiente (como cabos de rede UTP simples) em distâncias longas causam queda de tensão. Se chegam apenas 10 V ou 11 V em vez dos 12 V nominais, a força de atração cai.</li>
              <li><strong className="text-white">Fonte distante da fechadura.</strong> Quanto maior a distância entre a fonte e a fechadura, maior a queda de tensão no cabo. A recomendação é instalar a fonte o mais próximo possível da fechadura.</li>
              <li><strong className="text-white">Fonte subdimensionada ou queimada.</strong> A fonte precisa fornecer a corrente nominal da fechadura (em muitos modelos, algo entre 350 e 500 mA em 12 V). Se a fonte estiver no limite ou com defeito, a tensão cai sob carga.</li>
              <li><strong className="text-white">Fonte AC ou não filtrada em vez de DC.</strong> Fechaduras eletromagnéticas operam com corrente contínua (DC) filtrada, normalmente regulada. Usar fonte AC ou não filtrada pode causar mau funcionamento, zumbido e redução da força.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar e resolver</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Meça a tensão nos terminais da fechadura</strong> com um multímetro em corrente contínua (DC), com a fechadura energizada e a porta fechada, sempre no lado de baixa tensão. A tensão deve estar dentro da faixa nominal (12 VDC ou 24 VDC, conforme o modelo). Se estiver abaixo de 90% do valor nominal, há queda de tensão. Se não tiver experiência com multímetro, deixe essa medição com um técnico.</li>
              <li><strong className="text-white">Substitua o cabo de alimentação por um de bitola maior</strong> (por exemplo, 1,5 mm² ou 2,5 mm² para distâncias maiores) para reduzir a queda de tensão. A bitola ideal depende da distância e da corrente da fechadura.</li>
              <li><strong className="text-white">Instale a fonte mais próxima da fechadura,</strong> ou utilize uma fonte dedicada para ela, separada de outros dispositivos.</li>
              <li><strong className="text-white">Verifique a fonte.</strong> Se estiver queimada, subdimensionada ou não for DC adequada, substitua por uma fonte própria para fechaduras eletromagnéticas.</li>
            </ul>
            <p><strong className="text-white">Atenção:</strong> em sistemas com backup de bateria (nobreak ou fonte com bateria), verifique se a bateria está em bom estado. Uma bateria descarregada ou ausente faz a porta soltar durante uma queda de energia, uma das causas mais comuns de porta liberada de repente.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Sujeira, oxidação ou pintura nas faces de contato',
        content: (
          <div className="space-y-4">
            <p>As faces do eletroímã e da armadura precisam estar limpas e livres de qualquer material que impeça o contato metal com metal. Poeira, oxidação (ferrugem), tinta, graxa ou até uma fina camada de sujeira acumulada reduzem a área de contato efetiva e, consequentemente, a força de retenção.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar e resolver</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Inspecione visualmente as duas faces.</strong> Procure por ferrugem, manchas escuras, tinta ou resíduos.</li>
              <li><strong className="text-white">Limpe as superfícies</strong> com um pano macio e um produto não abrasivo e não corrosivo. Não use lixas grossas nem solventes fortes que possam danificar o revestimento.</li>
              <li><strong className="text-white">Não aplique graxa nem óleo nas faces de contato.</strong> Eles criam uma película que reduz o contato e acumulam sujeira. Se houver ferrugem que a limpeza não remove, a peça pode precisar de substituição.</li>
              <li><strong className="text-white">Evite pintar as faces de contato durante reformas.</strong> Se a armadura ou o eletroímã foram pintados, a tinta precisa ser removida das faces.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Desgaste mecânico ou armadura deformada',
        content: (
          <div className="space-y-4">
            <p>Com o uso prolongado, a armadura pode empenar, deformar ou desgastar a ponto de não assentar corretamente contra o eletroímã. O mesmo vale para o eletroímã: a face pode ficar irregular, reduzindo a área de contato.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Sinais de desgaste</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>A armadura não fica plana contra o eletroímã; há um vão visível em uma das extremidades.</li>
              <li>A porta desceu (desregulagem das dobradiças) e a armadura passou a encontrar o eletroímã em um ângulo diferente.</li>
              <li>O eletroímã ou a armadura apresentam sulcos, riscos profundos ou corrosão que impedem o contato pleno.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Ajuste as dobradiças da porta para realinhar a armadura ao eletroímã.</li>
              <li>Se a armadura estiver deformada, substitua-a por uma nova, de mesmo modelo e força de retenção.</li>
              <li>Se a face do eletroímã estiver desgastada além do aceitável, a substituição do conjunto pode ser necessária.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 5: Instalação elétrica incorreta (proteção contra picos e contato do acionador)',
        content: (
          <div className="space-y-4">
            <p>Além da tensão, a forma de ligação pode impedir o funcionamento correto. Dois pontos merecem atenção.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Proteção contra picos (diodo ou MOV) instalada de forma incorreta</h3>
            <p>Muitas fechaduras já vêm com proteção interna contra picos indutivos (como um MOV). Instalar um componente adicional em paralelo com a bobina sem seguir o manual pode causar problemas: um diodo ligado com a polaridade invertida provoca curto-circuito na fonte, e a fechadura deixa de receber energia e não trava. Mesmo corretamente ligado, um diodo adicional pode retardar a liberação da porta. O manual do fabricante indica se a proteção já é interna e qual componente, se for o caso, deve ser usado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Acionador ou contato subdimensionado</h3>
            <p>O acionador (botoeira normalmente fechada, relé do leitor) interrompe a alimentação da fechadura para liberar a porta, e por isso o contato dele precisa suportar a corrente e a carga indutiva da fechadura. Se a corrente da fechadura passa por um contato ou uma saída subdimensionada (como a saída de sinal de um leitor ou um relé fraco), a tensão cai ou o contato queima ou solda, e a fechadura não segura ou não solta. O correto é usar um relé auxiliar adequado ou um contato com capacidade compatível, definido por um técnico. Se a fechadura é comandada por biometria, cartão ou reconhecimento facial, veja também <Link to="/blog/biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher" className="text-white underline hover:text-slate-300">biometria, cartão RFID ou reconhecimento facial: qual escolher</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Verifique se há componente de proteção instalado em paralelo com a bobina</strong> e se ele está de acordo com o manual (inclusive a polaridade).</li>
              <li><strong className="text-white">Verifique o contato do acionador.</strong> Confira se o relé ou a botoeira por onde passa a corrente da fechadura suporta essa corrente e a carga indutiva.</li>
              <li><strong className="text-white">Meça a tensão nos terminais da fechadura</strong> com a porta fechada e o acionador em repouso. Se a tensão cai quando a fechadura é ligada, há perda no contato ou na fiação.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Porta não trava (armadura não cola)</td><td className="p-3">Tensão nos terminais da fechadura</td><td className="p-3">Falta de alimentação, fonte queimada ou tensão baixa</td><td className="p-3">Medir tensão; verificar fonte e cabo</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Trava, mas abre com empurrão</td><td className="p-3">Anéis de borracha e parafuso central</td><td className="p-3">Armadura rígida ou sem jogo mecânico</td><td className="p-3">Folgar o parafuso conforme o manual; instalar anéis</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Trava apenas de um lado (vão visível)</td><td className="p-3">Alinhamento armadura e eletroímã</td><td className="p-3">Desalinhamento ou armadura deformada</td><td className="p-3">Ajustar dobradiças e alinhamento; substituir armadura se deformada</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Força de retenção reduzida com o tempo</td><td className="p-3">Limpeza das faces</td><td className="p-3">Sujeira, oxidação ou pintura</td><td className="p-3">Limpar com pano macio, sem lubrificar</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Porta solta durante queda de energia</td><td className="p-3">Bateria ou nobreak</td><td className="p-3">Bateria descarregada ou ausente</td><td className="p-3">Verificar ou substituir a bateria</td></tr>
                <tr><td className="p-3 font-semibold text-white">Funciona com botoeira, mas não com o leitor</td><td className="p-3">Ligação e contato do acionador</td><td className="p-3">Saída do leitor subdimensionada ou relé com defeito</td><td className="p-3">Verificar relé e fiação (técnico)</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não aperte o parafuso central da armadura "até o fim"</h3>
            <p>Apertar demais a armadura elimina o jogo mecânico necessário para que ela se acomode ao eletroímã. O resultado é um vão de ar que reduz a força de retenção e faz a porta abrir com um empurrão. A armadura deve ter leve folga, conforme o manual, e os anéis de borracha devem estar presentes.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não instale diodo ou supressor adicional sem consultar o manual</h3>
            <p>A fechadura eletromagnética moderna costuma já vir com proteção contra picos. Adicionar um diodo externo sem seguir o manual pode causar curto-circuito (se a polaridade estiver invertida) ou retardar a liberação da porta. Siga a orientação do fabricante.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não use fonte AC ou não filtrada</h3>
            <p>Fechaduras eletromagnéticas exigem corrente contínua (DC) filtrada. Fonte AC ou não filtrada pode causar mau funcionamento, zumbido e redução da força de atração.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a queda de tensão no cabo</h3>
            <p>Se a fonte está longe e o cabo é fino, a tensão que chega à fechadura pode ser insuficiente. Meça a tensão nos terminais antes de concluir que a fechadura está defeituosa. Muitas fechaduras são substituídas desnecessariamente por causa de cabo inadequado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não force a porta, não improvise ligação e não prenda uma rota de saída</h3>
            <p>Forçar a porta ou fazer ligação improvisada pode danificar a placa, o relé ou a fonte, e fiação malfeita pode superaquecer. Além disso, em portas que fazem parte de uma rota de fuga, a fechadura precisa liberar em emergência. Verifique as exigências aplicáveis ao imóvel com um profissional habilitado, e nunca "resolva" o problema impedindo a saída.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A verificação visual do alinhamento, a limpeza das faces e a medição de tensão (para quem sabe usar o multímetro) são passos que você pode fazer. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>A tensão nos terminais está correta, mas a fechadura continua sem força — pode ser falha interna na bobina ou no circuito de proteção.</li>
              <li>A armadura está deformada e precisa ser substituída.</li>
              <li>A instalação elétrica está incorreta (proteção contra picos, contato do acionador, fonte inadequada) e precisa ser refeita.</li>
              <li>O acionador não libera ou não solta a porta corretamente — botoeira, leitor ou relé com defeito.</li>
              <li>A porta solta durante quedas de energia — o nobreak ou a bateria de backup precisam ser verificados ou substituídos.</li>
              <li>A área é de alto risco (sala cofre, farmácia, laboratório) e a falha de travamento expõe patrimônio ou pessoas — a correção deve ser imediata e segura.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e manutenção de fechaduras eletromagnéticas em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica se o problema é de alinhamento, tensão, fonte, sujeira ou desgaste — e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Fechadura eletromagnética que não trava, ou que abre com empurrão, tem, na grande maioria dos casos, uma causa identificável: alinhamento e assentamento da armadura (aperto excessivo do parafuso, ausência dos anéis de borracha), tensão e fonte insuficientes (queda de tensão no cabo, fonte distante ou queimada), sujeira e oxidação nas faces de contato, desgaste mecânico da armadura ou do eletroímã, e instalação elétrica incorreta (proteção contra picos, contato do acionador).</p>
            <p>A triagem começa pelo que é visual e não invasivo: verifique os anéis de borracha, folgue ligeiramente o parafuso central da armadura conforme o manual, limpe as faces e meça a tensão nos terminais. E a regra que vale para todos os cenários: não aperte a armadura até o fim, não instale diodo sem verificar o manual, não use fonte AC e não ignore a queda de tensão no cabo.</p>
            <p>Se a triagem não resolver, ou se a falha envolver substituição de armadura, correção de instalação elétrica ou suspeita de defeito interno na bobina, a avaliação de um técnico especializado é o caminho mais seguro. Para que alinhamento, fonte e bateria sejam revisados antes da falha, veja <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>. A Intelsecsul realiza diagnóstico e manutenção de <Link to="/servicos/fechaduras-eletronicas/" className="text-white underline hover:text-slate-300">fechaduras eletrônicas</Link> (inclusive eletromagnéticas) em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Fechadura eletromagnética não trava, mas o LED acende. O que pode ser?',
        answer: 'Se o LED acende (indicando que a fechadura está recebendo energia), mas a porta não trava ou abre com empurrão, as causas mais prováveis são: armadura rígida ou sem os anéis de borracha (falta de jogo mecânico), desalinhamento entre armadura e eletroímã, sujeira nas faces de contato ou tensão insuficiente (o LED acende, mas a corrente é baixa para saturar o campo magnético). Comece pela verificação dos anéis de borracha e do parafuso central da armadura.',
      },
      {
        question: 'Por que a porta abre com um simples empurrão?',
        answer: 'A porta que abre com empurrão indica que a força de retenção está reduzida. As causas mais comuns são: vão de ar entre armadura e eletroímã (por aperto excessivo do parafuso ou ausência dos anéis de borracha), tensão baixa na fechadura (queda de tensão no cabo ou fonte insuficiente), sujeira ou oxidação nas faces, ou armadura deformada.',
      },
      {
        question: 'Qual a tensão correta para uma fechadura eletromagnética?',
        answer: 'A maioria das fechaduras opera em 12 VDC ou 24 VDC, com corrente que, em muitos modelos, fica entre 350 e 500 mA em 12 V. A tensão deve ser contínua (DC) e filtrada. Meça nos terminais da fechadura, com ela energizada e usando o multímetro em DC: a leitura deve ficar dentro da faixa nominal (com tolerância de cerca de 10%). Se estiver abaixo, há queda de tensão no cabo ou problema na fonte. Confira sempre o manual do seu modelo.',
      },
      {
        question: 'Preciso instalar diodo na fechadura eletromagnética?',
        answer: 'Depende do modelo. Muitas fechaduras já vêm com proteção interna contra picos (como um MOV) e não precisam de componente adicional. Siga a orientação do manual do fabricante: um diodo ligado com a polaridade invertida provoca curto-circuito na fonte, e um diodo adicional, mesmo bem ligado, pode retardar a liberação da porta. Em caso de dúvida, peça a um técnico.',
      },
      {
        question: 'Fechadura magnética solta quando falta energia. Como resolver?',
        answer: 'A fechadura eletromagnética depende de energia para travar: quando a corrente é interrompida, o eletroímã perde a força e a porta solta. Para evitar que a área fique vulnerável durante quedas de energia, é necessário instalar um nobreak ou uma fonte com bateria de backup dedicada à fechadura. Verifique também se a bateria existente está em bom estado, porque bateria descarregada é uma das causas mais comuns de porta liberada de repente. Em portas que fazem parte de rota de fuga, a liberação em emergência deve ser garantida: confirme as exigências com um profissional habilitado.',
      },
      {
        question: 'Posso substituir a fechadura por uma de maior força de retenção?',
        answer: 'Aumentar a força de retenção (de 150 kgf para 300 kgf, por exemplo) não resolve se o problema for de instalação (alinhamento, tensão, sujeira). A fechadura de maior força só entrega o nominal se as condições de contato e alimentação forem atendidas. Antes de trocar a fechadura, corrija a causa raiz: alinhamento, anéis de borracha, tensão e limpeza.',
      },
    ],
    internalLink: {
      text: 'Sua fechadura eletromagnética não está travando? Precisa de diagnóstico técnico?',
      url: '/servicos/fechaduras-eletronicas/',
      linkText: 'Ver Fechaduras Eletrônicas',
    },
    whatsappMessage: 'Vim do blog e minha fechadura eletromagnética não trava',
    ctaFinal: {
      title: 'Sua fechadura eletromagnética não está travando? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de fechaduras eletromagnéticas em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'controle-de-acesso-nao-libera-porta-mesmo-com-biometria-aprovada',
    slug: 'controle-de-acesso-nao-libera-porta-mesmo-com-biometria-aprovada',
    title: 'Controle de Acesso Não Libera a Porta com Biometria Aprovada',
    metaTitle: 'Controle de Acesso Não Libera a Porta com Biometria Aprovada',
    metaDescription: 'Biometria aprovada e a porta não abre? Veja como diagnosticar a falha entre leitor, relé, fonte e fechadura e o que checar antes de trocar equipamentos.',
    h1: 'Controle de acesso não libera a porta mesmo com biometria aprovada',
    category: 'Controle de Acesso',
    readTime: '10 min de leitura',
    publishedDate: '2026-10-26',
    updatedDate: '2026-11-10',
    summary: 'Quando a biometria aprova e a porta não abre, a falha quase sempre está na cadeia de acionamento, e não no leitor: relé de saída, fonte de alimentação, fechadura (fail-secure ou fail-safe) ou configuração do software. Veja como diagnosticar cada elo, na ordem certa, antes de trocar equipamentos.',
    intro: 'Quando o leitor biométrico reconhece a digital, exibe a mensagem de "Acesso Permitido" ou acende o LED verde, mas a porta permanece travada, o problema não está na identificação da pessoa. A biometria já fez o seu papel. A falha está na cadeia de acionamento que conecta o controlador à fechadura. Essa cadeia tem quatro elos principais: o relé de saída do controlador (que precisa comutar para liberar a fechadura), a fonte de alimentação (que precisa fornecer tensão e corrente suficientes), a fechadura (que precisa estar funcional e ser do tipo certo para a ligação feita) e a configuração do software (que precisa estar parametrizada para acionar a saída correta após o acesso permitido). Na prática, a causa mais comum é uma falha de integração, e não um defeito isolado: o controlador "sabe" que o acesso foi permitido, mas não envia o comando elétrico para a fechadura, ou envia um comando que a fechadura não consegue executar. Este guia organiza o diagnóstico por elo da cadeia, começando pelo que é mais simples e seguro verificar e avançando para o que exige instrumentos de medição. Se você ainda está escolhendo o tipo de leitor, veja também o artigo sobre biometria, cartão RFID ou reconhecimento facial.',
    sections: [
      {
        h2: 'Primeiro: separe o problema de "acesso" do problema de "acionamento"',
        content: (
          <div className="space-y-4">
            <p><strong className="text-white">Se houver alguém preso do lado de dentro,</strong> use o botão de saída ou de emergência (botoeira, quebra-vidro) ou a chave mecânica de emergência, e não force a porta nem a fechadura. Depois, faça o diagnóstico abaixo.</p>
            <p>Antes de qualquer verificação elétrica, confirme uma distinção fundamental: o acesso foi autorizado (software) e o comando de acionamento saiu do controlador (hardware)?</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Se o relé do controlador aciona</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O leitor exibe "Acesso Permitido", LED verde ou som de confirmação, e o relé "clica" (ou o LED do relé muda) quando a biometria é aprovada.</li>
              <li>O comando saiu do controlador. O problema está depois dele: fonte, fiação ou fechadura.</li>
              <li>Alguns controladores usam relé de estado sólido, sem clique audível. Nesse caso, observe o LED indicador do relé.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Se o relé não aciona</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>O leitor autoriza, mas nenhum clique ou LED de relé é percebido e a porta não reage.</li>
              <li>O software de gestão não registra o evento de abertura, ou registra apenas "acesso autorizado" sem "porta aberta".</li>
              <li>O problema está na configuração da saída ou no próprio relé e na placa do controlador.</li>
            </ul>
            <p>Um teste útil é abrir a porta pela botoeira interna. Se a botoeira aciona o mesmo relé do controlador (como entrada de botão), e a porta abre, a fechadura, a fonte e a fiação estão funcionais, e o problema está no acesso, no relé ou na configuração. Se a botoeira corta a alimentação da fechadura diretamente, esse teste não prova que o relé funciona. E se a porta não abre por nenhum comando, o problema pode estar na fonte, na fechadura ou na porta (alinhamento, pressão contra o trinco).</p>
            <p>Se você ainda está escolhendo o tipo de leitor, veja <Link to="/blog/biometria-cartao-rfid-ou-reconhecimento-facial-qual-escolher" className="text-white underline hover:text-slate-300">biometria, cartão RFID ou reconhecimento facial: qual escolher</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Elo 1: Relé de saída do controlador — o comando está sendo enviado?',
        content: (
          <div className="space-y-4">
            <p>O relé é o componente que traduz o "acesso permitido" do software em um contato elétrico que libera a fechadura. Se ele não comuta, a fechadura nunca recebe o comando de abertura.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como verificar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Ouça o clique ou observe o LED do relé.</strong> Aproxime o ouvido do controlador (ou do módulo de relé) e acione a biometria. A maioria dos relés emite um clique seco quando muda de estado. Se não houver clique nem LED, o relé não está sendo acionado pelo software.</li>
              <li><strong className="text-white">Verifique a configuração da saída.</strong> No software de gestão, confirme se o acionamento de saída de acesso está devidamente configurado para o dispositivo. Em alguns sistemas, é necessário ativar um parâmetro de execução de acionamento para que o relé dispare após o acesso permitido. O nome do parâmetro varia conforme o sistema.</li>
              <li><strong className="text-white">Verifique a fiação NO, NC e COM.</strong> A fechadura precisa estar conectada ao contato correto. Em geral, fechaduras fail-secure (que travam sem energia e precisam de energia para destravar) usam o contato NO, e fechaduras fail-safe (que destravam sem energia, como as eletromagnéticas) usam o contato NC. Se a fiação estiver invertida, o relé comuta, mas a fechadura não recebe a liberação.</li>
              <li><strong className="text-white">Teste de continuidade do relé (técnico).</strong> A continuidade entre os terminais COM e NO (ou COM e NC) é medida pelo técnico com o circuito desligado e o relé acionado por teste, e não com tudo energizado.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Elo 2: Fonte de alimentação — a tensão chega corretamente à fechadura?',
        content: (
          <div className="space-y-4">
            <p>Mesmo que o relé comute, a fechadura precisa de tensão e corrente suficientes para operar. Este é um dos pontos mais negligenciados, e uma das causas mais comuns de "biometria aprovada, porta travada".</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como verificar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Meça a tensão nos terminais da fechadura</strong> com um multímetro em corrente contínua (DC), no momento em que a biometria é aprovada, sempre no lado de baixa tensão e nunca na entrada de rede da fonte (127/220 V). A tensão deve estar dentro da faixa nominal do equipamento (geralmente 12 VDC ou 24 VDC). Se não tiver experiência com multímetro, deixe essa medição com um técnico.</li>
              <li><strong className="text-white">Atenção à queda de tensão.</strong> Se a fonte estiver distante da fechadura e o cabo for fino, a tensão que chega pode ser insuficiente. Meça nos terminais da fechadura, e não apenas na saída da fonte.</li>
              <li><strong className="text-white">Verifique a capacidade da fonte.</strong> A fonte precisa fornecer a corrente de pico da fechadura (em muitos modelos de eletroímã, algo entre 350 e 500 mA em 12 V, ou mais). Se a fonte estiver alimentando vários dispositivos e no limite, a tensão cai sob carga.</li>
              <li><strong className="text-white">Verifique o fusível da fonte.</strong> Muitas fontes de controle de acesso têm fusíveis de proteção. Um fusível queimado pode cortar a alimentação da fechadura sem afetar o controlador, o que explica por que o leitor funciona, mas a porta não abre.</li>
            </ul>
            <p>Lembre que a tensão baixa afeta os dois tipos de fechadura de formas diferentes: em fechadura que precisa de energia para destravar (solenoide), ela impede a abertura; em eletroímã, ela enfraquece a retenção, e a porta pode abrir com um empurrão.</p>
          </div>
        ),
      },
      {
        h2: 'Elo 3: Fechadura — o diagnóstico depende do tipo (fail-secure ou fail-safe)',
        content: (
          <div className="space-y-4">
            <p>Se o relé comuta e a tensão chega corretamente, o problema pode estar na própria fechadura. O diagnóstico muda conforme o tipo: uma fechadura fail-secure precisa de energia para destravar, e uma fail-safe precisa que a energia seja cortada.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Fechadura fail-secure (solenoide, trinco elétrico): precisa de energia para destravar</h3>
            <p>Em fechaduras de solenoide (como as usadas em portas de vidro ou portas com trinco), o solenoide precisa ser energizado para recolher o trinco. Se a bobina estiver queimada, desalinhada ou sem alimentação, a fechadura "gira em falso": o usuário ouve o som de aceitação da biometria, mas a porta não destrava.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Tensão no solenoide.</strong> Meça a tensão nos terminais quando o acesso é autorizado. Se não houver tensão, o problema está no relé ou na fiação. Se houver tensão mas o solenoide não se move, a bobina pode estar queimada.</li>
              <li><strong className="text-white">Porta pressionada contra o trinco.</strong> Se a porta está sob pressão (alguém empurrando ou puxando, mola fechadora forte, porta desalinhada), o trinco não recolhe mesmo com o solenoide energizado. Tente aliviar a pressão na porta no momento do acionamento.</li>
              <li><strong className="text-white">Alinhamento do solenoide.</strong> O pino precisa estar alinhado com o mecanismo de travamento. Um desalinhamento pode impedir o destravamento mesmo com o solenoide energizado.</li>
              <li><strong className="text-white">Tempo de acionamento curto.</strong> Se o pulso do relé for curto demais, o solenoide não completa o movimento.</li>
              <li><strong className="text-white">Teste com alimentação externa.</strong> Em alguns casos, o técnico testa o solenoide com uma fonte externa de 12 V ou 24 V para confirmar se ele responde.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Fechadura fail-safe (eletroímã): precisa que a energia seja cortada para soltar</h3>
            <p>Em fechadura eletromagnética, a porta só solta quando a alimentação do eletroímã é interrompida. Se a porta continua presa depois do acesso autorizado, a pergunta principal é: a energia realmente foi cortada?</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">O relé não está cortando a energia.</strong> A fechadura pode estar ligada ao contato errado (NO em vez de NC), alimentada direto pela fonte sem passar pelo relé, ou o contato do relé pode estar travado ou soldado.</li>
              <li><strong className="text-white">Armadura "colada".</strong> Em alguns modelos, a armadura permanece presa mesmo sem energia (magnetismo residual), principalmente em caso de desalinhamento ou assentamento incorreto. Siga o manual do fabricante.</li>
              <li><strong className="text-white">Componente de proteção instalado de forma incorreta.</strong> Um diodo adicional em paralelo com a bobina pode retardar a liberação da porta.</li>
            </ul>
            <p>Para alinhamento da armadura, anéis de borracha, tensão e instalação do eletroímã, veja também <Link to="/blog/fechadura-eletromagnetica-nao-trava-porta-aberta-eletroima-perde-forca" className="text-white underline hover:text-slate-300">fechadura eletromagnética não trava: porta fica aberta ou eletroímã perde força</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Elo 4: Configuração do software — o acionamento está parametrizado?',
        content: (
          <div className="space-y-4">
            <p>Em sistemas de controle de acesso, o leitor pode autorizar o acesso e, ainda assim, não enviar o comando para a saída de relé se a configuração não estiver correta. Este é um problema de software, não de hardware, e é mais comum do que parece.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que verificar no software de gestão</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Acionamento de saída de acesso.</strong> A saída de relé correspondente à porta precisa estar habilitada e associada ao evento de "acesso permitido", e ao relé do leitor certo (em sistemas com várias portas).</li>
              <li><strong className="text-white">Modo de operação do relé.</strong> O relé pode estar configurado como pulso (fecha por alguns segundos e reabre) ou ligado e desligado. Para fechaduras, o modo pulso é o mais comum, mas a duração do pulso precisa ser suficiente para o solenoide ou o eletroímã responder.</li>
              <li><strong className="text-white">Tipo de fechadura (fail-safe ou fail-secure).</strong> O software precisa saber o tipo de fechadura para acionar o relé corretamente, e a fiação NO ou NC depende disso.</li>
              <li><strong className="text-white">Modo de disparo.</strong> Em alguns controladores, é necessário habilitar um modo de disparo para que o relé mude de estado a cada acesso bem-sucedido.</li>
            </ul>
            <p>Se o relé "clica" mas a porta não abre, a configuração de software pode estar correta, e o problema está na fiação, na fonte ou na fechadura. Se o relé não "clica", a configuração precisa ser revisada antes de qualquer troca de hardware.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Elo provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Biometria aprova, mas o relé não aciona (sem clique nem LED)</td><td className="p-3">Configuração de saída no software</td><td className="p-3">Software ou relé</td><td className="p-3">Verificar parâmetro de acionamento; relé e placa pelo técnico</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Relé aciona, mas a porta não abre</td><td className="p-3">Tensão nos terminais da fechadura</td><td className="p-3">Fonte ou fiação</td><td className="p-3">Medir tensão; verificar fusível e cabo</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Relé aciona e a tensão chega (solenoide), mas a fechadura não responde</td><td className="p-3">Porta pressionada? Solenoide e alinhamento</td><td className="p-3">Fechadura fail-secure</td><td className="p-3">Aliviar a pressão na porta; técnico verifica o solenoide</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Eletroímã continua preso depois do acesso</td><td className="p-3">O relé está cortando a energia?</td><td className="p-3">Relé, fiação NC ou magnetismo residual</td><td className="p-3">Verificar ligação NC e armadura (técnico)</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Porta abre pela botoeira, mas não pela biometria</td><td className="p-3">A botoeira usa o mesmo relé do controlador?</td><td className="p-3">Relé ou software</td><td className="p-3">Revisar parâmetro de acionamento; testar relé</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Fechadura de solenoide "gira em falso"</td><td className="p-3">Tensão no solenoide e alinhamento</td><td className="p-3">Fechadura ou fonte</td><td className="p-3">Medir tensão; verificar bobina e pino</td></tr>
                <tr><td className="p-3 font-semibold text-white">Funciona de forma intermitente</td><td className="p-3">Queda de tensão sob carga</td><td className="p-3">Fonte ou cabo</td><td className="p-3">Medir tensão com a fechadura acionada</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não troque o leitor biométrico antes de testar o relé e a fonte</h3>
            <p>O leitor está funcionando: ele reconhece a digital e autoriza o acesso. Trocar o leitor não resolve um problema de relé, fonte ou fechadura. A triagem deve começar pelo clique do relé e pela tensão na fechadura.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não force a porta nem a fechadura</h3>
            <p>Forçar a porta ou a fechadura pode danificar o solenoide, o trinco ou o mecanismo de travamento. Com a porta pressionada contra o trinco, ele pode simplesmente não recolher. Se a porta não abre, o problema é de acionamento (relé, fonte, configuração) ou de alinhamento, e não de força mecânica.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore a queda de tensão no cabo</h3>
            <p>Um cabo fino ou muito longo pode entregar 10 V ou 11 V em vez dos 12 V nominais: o suficiente para o leitor funcionar, mas insuficiente para a fechadura. Meça a tensão nos terminais da fechadura, e não apenas na saída da fonte.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não inverta a fiação NO e NC sem conhecer o tipo de fechadura</h3>
            <p>Fechaduras fail-safe e fail-secure usam contatos diferentes. Inverter a fiação pode fazer a fechadura travar quando deveria destravar, ou vice-versa. Consulte o manual da fechadura e do controlador antes de alterar a ligação.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não reinstale o software nem faça reset de fábrica sem antes verificar a parametrização</h3>
            <p>Muitos casos de "não aciona" são resolvidos com um ajuste simples no parâmetro de saída. O reset apaga configurações e pode criar novos problemas.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A verificação do clique do relé, a observação da porta abrindo pela botoeira e a leitura de configuração no software podem ser feitas por você. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>O relé não aciona e a configuração de software já foi revisada — pode ser falha na placa do controlador.</li>
              <li>A tensão não chega à fechadura mesmo com a fonte ligada — pode ser fusível queimado, cabo rompido ou saída com defeito.</li>
              <li>A fechadura de solenoide não responde mesmo com tensão correta e sem pressão na porta — pode ser bobina queimada ou mecanismo travado.</li>
              <li>O eletroímã continua preso depois do acesso — pode ser relé, fiação NC ou armadura.</li>
              <li>O sistema tem múltiplas portas e apenas uma apresenta o problema — o diagnóstico pontual evita mexer no que está funcionando.</li>
              <li>A porta é de rota de fuga e não libera — trate como urgente.</li>
              <li>Você não se sente seguro para medir tensões ou acessar a fiação — há risco de choque na parte da fonte e de danificar o controlador.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e <Link to="/servicos/controle-de-acesso/" className="text-white underline hover:text-slate-300">manutenção de controle de acesso</Link> em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica em qual elo da cadeia está a falha (relé, fonte, fechadura ou configuração) e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Controle de acesso que não libera a porta mesmo com biometria aprovada é, quase sempre, uma falha de integração, e não um defeito no leitor. A biometria já fez o seu papel; o problema está em um dos quatro elos da cadeia: relé de saída, fonte de alimentação, fechadura ou configuração do software.</p>
            <p>A triagem começa pelo que é mais simples e não invasivo: ouça o clique do relé (ou observe o LED), teste a porta pela botoeira e, se souber medir com segurança, meça a tensão nos terminais da fechadura. Se o relé aciona e a tensão chega, o problema está na fechadura (alinhamento, solenoide, porta pressionada, ou relé que não corta a energia do eletroímã). Se o relé não aciona, o problema está na configuração ou na placa do controlador.</p>
            <p>E a regra que vale para todos os cenários: não troque o leitor antes de testar o relé, não ignore a queda de tensão no cabo, não inverta NO e NC sem conhecer o tipo de fechadura e não faça reset de software sem antes revisar a parametrização.</p>
            <p>Se a triagem não resolver, ou se o problema envolver a placa do controlador, a substituição de fechadura ou a correção de fiação, a avaliação de um técnico especializado é o caminho mais seguro. Para que relé, fonte e fechadura sejam revisados antes da falha, veja <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>. A Intelsecsul realiza diagnóstico e <Link to="/servicos/controle-de-acesso/" className="text-white underline hover:text-slate-300">manutenção de controle de acesso</Link> em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Biometria aprova, o relé clica, mas a porta não abre. O que pode ser?',
        answer: 'Se o relé clica, o comando está sendo enviado. O problema está entre o relé e a fechadura: tensão insuficiente na fechadura (fonte fraca ou queda de tensão no cabo), fiação invertida (NO e NC trocados), fusível queimado na fonte, porta pressionada contra o trinco ou fechadura com defeito (solenoide queimado ou desalinhado). Em eletroímã, verifique também se o relé está realmente cortando a energia. Meça a tensão nos terminais da fechadura no momento em que o acesso é autorizado.',
      },
      {
        question: 'A porta abre pela botoeira, mas não pela biometria. O que isso indica?',
        answer: 'Se a botoeira aciona o mesmo relé do controlador, isso indica que a fechadura, a fonte e o alinhamento estão funcionais, e o problema está no relé de saída ou na configuração do software. Verifique se o relé aciona quando a biometria é aprovada e se a saída de acesso está parametrizada para acionar o relé após o acesso permitido. Se a botoeira corta a alimentação da fechadura diretamente, esse teste não prova que o relé funciona.',
      },
      {
        question: 'Fechadura de solenoide "gira em falso" com a biometria aprovada. O que fazer?',
        answer: 'O sintoma "gira em falso" (a fechadura aceita a biometria mas não destrava) indica que o solenoide não está acionando o mecanismo de travamento. As causas mais prováveis são: bobina do solenoide queimada, solenoide desalinhado, falta de tensão no solenoide ou porta pressionada contra o trinco. Meça a tensão nos terminais quando o acesso é autorizado e tente aliviar a pressão na porta. Se houver tensão e ele não se mover, a substituição do solenoide ou da fechadura é necessária.',
      },
      {
        question: 'Qual a tensão correta para a fechadura de controle de acesso?',
        answer: 'Depende do modelo. A maioria opera em 12 VDC ou 24 VDC. O importante é que a tensão nos terminais da fechadura esteja dentro da faixa nominal no momento em que ela é acionada. Consulte o manual do equipamento para o valor exato e meça em corrente contínua, no lado de baixa tensão.',
      },
      {
        question: 'Posso simplesmente trocar a fechadura para resolver?',
        answer: 'Só se o diagnóstico confirmar que a fechadura é o elo com falha. Se o problema for relé, fonte, configuração ou fiação, trocar a fechadura não resolve, e o novo equipamento vai apresentar o mesmo sintoma. A ordem correta é: verificar o relé, verificar a fonte, verificar a fechadura e verificar a configuração.',
      },
      {
        question: 'O que é "fail-safe" e "fail-secure" e por que isso importa?',
        answer: 'Fail-safe significa que a fechadura destrava quando falta energia (como as fechaduras eletromagnéticas), e fail-secure significa que ela trava quando falta energia (como muitas fechaduras de solenoide ou trinco elétrico). O tipo define a ligação: em geral, fail-secure usa o contato NO do relé e fail-safe usa o NC. O controlador precisa estar configurado para o tipo correto, e a escolha em portas de rota de fuga deve considerar a liberação em emergência, conforme as exigências aplicáveis ao imóvel e a orientação de um profissional habilitado.',
      },
    ],
    internalLink: {
      text: 'Sua biometria aprova, mas a porta não abre? Precisa de diagnóstico de integração?',
      url: '/servicos/controle-de-acesso/',
      linkText: 'Ver Controle de Acesso',
    },
    whatsappMessage: 'Vim do blog e minha biometria aprova mas a porta não abre',
    ctaFinal: {
      title: 'Sua biometria aprova, mas a porta não abre? Precisa de diagnóstico de integração?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de controle de acesso em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'interfone-funciona-para-falar-mas-nao-abre-o-portao',
    slug: 'interfone-funciona-para-falar-mas-nao-abre-o-portao',
    title: 'Interfone Fala, mas Não Abre o Portão: Causas e Testes',
    metaTitle: 'Interfone Fala, mas Não Abre o Portão: Causas e Testes',
    metaDescription: 'Interfone chama e você fala, mas o portão não abre? Veja como testar relé, botoeira, fechadura, fonte e fiação e quando chamar a assistência.',
    h1: 'Interfone funciona para falar, mas não abre o portão',
    category: 'Interfonia',
    readTime: '9 min de leitura',
    publishedDate: '2026-10-27',
    updatedDate: '2026-11-10',
    summary: 'Quando o interfone fala, mas não abre o portão, o problema não está no áudio: a comunicação e o acionamento são circuitos separados. A falha está no caminho de comando: botão de abertura, relé, fonte e fusível, fiação ou a própria fechadura. Veja o diagnóstico por ponto da cadeia e os testes que evitam trocar o interfone sem necessidade.',
    intro: 'Quando o interfone funciona perfeitamente para falar — você atende, ouve a pessoa do lado de fora e é ouvido — mas o botão de abertura não libera o portão, o problema não está no sistema de áudio. A comunicação e o acionamento são circuitos separados dentro do interfone. O áudio usa a linha de voz (fiação de áudio, alto-falante e microfone); a abertura usa um circuito de comando que passa pelo botão, pelo relé e pela fiação que vai até a fechadura. Essa separação é o ponto de partida do diagnóstico: se o áudio funciona, a alimentação do interfone e a fiação de comunicação estão em ordem. A falha está especificamente no caminho de acionamento, e esse caminho tem cinco pontos principais: o botão de abertura (no fone ou na botoeira), o relé de saída do interfone, a fonte de alimentação da fechadura (com o fusível), a fiação de comando entre o interfone e a fechadura e a própria fechadura. Na prática, a causa mais comum é uma falha de integração entre esses componentes, e não um defeito no interfone como um todo. E o erro mais frequente dos usuários é concluir que "o interfone queimou" e trocar o equipamento inteiro, quando o problema pode estar em um fusível, em um cabo com mau contato ou na configuração do tempo de acionamento. Este guia organiza o diagnóstico por ponto da cadeia, começando pelo que é mais simples e seguro verificar.',
    sections: [
      {
        h2: 'Primeiro: descubra onde o comando se perde',
        content: (
          <div className="space-y-4">
            <p>Antes de qualquer verificação elétrica, faça três testes simples que separam cenários muito diferentes:</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Os outros apartamentos conseguem abrir?</h3>
            <p>Em prédios e condomínios com central de interfonia, esse é o teste mais valioso. Se os outros apartamentos abrem o portão normalmente, a central, o relé, a fonte e a fechadura estão funcionando, e o problema está no fone ou na fiação daquele apartamento. Se nenhum apartamento abre, o problema está na central, na fonte, na fiação até a fechadura ou na própria fechadura.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. A botoeira abre o portão?</h3>
            <p>Se o seu sistema tem uma botoeira (botão de abertura instalado na parede, separado do fone), pressione-a. Se o portão abre pela botoeira, mas não pelo botão do fone, a fechadura, a fonte e a fiação até a fechadura estão funcionando. O problema está entre o fone e o relé: botão do fone, fiação do fone ou relé do interfone. Se a botoeira passa pelo mesmo relé do interfone, o relé também está bom, e o problema se restringe ao botão e à fiação do fone. Se a botoeira corta ou liga a fechadura diretamente, ela não prova que o relé funciona.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. O que acontece quando você pressiona o botão do fone?</h3>
            <p>Pressione o botão de abertura no fone e observe:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você ouve algum clique (do relé ou da fechadura)?</li>
              <li>O LED do interfone muda de estado?</li>
              <li>A fechadura faz algum som (zumbido, clique)?</li>
            </ul>
            <p>Se nada acontece (nenhum som, nenhum clique, nenhuma mudança no LED), o problema está no botão, na fiação do fone ou no relé. Alguns interfones usam relé de estado sólido, sem clique audível: nesse caso, observe o LED. Se você ouve um clique, mas a fechadura não abre, o comando saiu do interfone, e o problema está na fiação de comando, na fonte ou na fechadura.</p>
            <p>Esses testes de escopo evitam a troca desnecessária do interfone inteiro e direcionam a investigação para o ponto certo. Se o problema, na verdade, é a chamada ou o áudio, veja <Link to="/blog/interfone-nao-toca-no-apartamento-causas-testes" className="text-white underline hover:text-slate-300">interfone não toca no apartamento: causas e sequência de testes</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 1: Botão de abertura com defeito ou mau contato',
        content: (
          <div className="space-y-4">
            <p>O botão de abertura no fone (ou na botoeira) é um contato momentâneo que fecha o circuito de comando quando pressionado. Com o uso, esse contato pode se desgastar, oxidar ou simplesmente não fechar de forma confiável.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Pressione o botão várias vezes com firmeza.</strong> Se a abertura funcionar de forma intermitente (às vezes abre, às vezes não), o contato do botão está desgastado.</li>
              <li><strong className="text-white">Verifique se o botão "afunda" normalmente.</strong> Um botão que está travado para baixo ou que não retorna pode estar com o mecanismo quebrado.</li>
              <li><strong className="text-white">Em interfones com botoeira separada, teste a botoeira.</strong> Se a botoeira abre o portão e o botão do fone não, o problema está no botão do fone ou na fiação entre o fone e o interfone.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer</h3>
            <p>Se o botão estiver com mau contato, a substituição do fone (ou da botoeira) é a solução. Em alguns modelos, é possível reparar o contato com limpeza, mas a substituição é mais confiável a longo prazo.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 2: Relé de saída do interfone não comuta',
        content: (
          <div className="space-y-4">
            <p>O relé é o componente que traduz o pressionamento do botão em um contato elétrico que libera a fechadura. Se o botão funciona, mas o relé não comuta, a fechadura nunca recebe o comando.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Ouça o clique do relé.</strong> Aproxime o ouvido do interfone (ou do módulo interno) e pressione o botão de abertura. A maioria dos relés emite um "clique" audível quando muda de estado. Se não houver clique nem mudança no LED, o relé pode estar com defeito ou a placa do interfone pode não estar enviando o sinal.</li>
              <li><strong className="text-white">Verifique a configuração do tempo de acionamento.</strong> Em alguns interfones (especialmente videoporteiros inteligentes), o tempo de comando de abertura pode estar configurado como zero ou muito curto, fazendo com que o relé não permaneça acionado o suficiente para a fechadura responder. O valor costuma ser de poucos segundos (como 3 segundos), conforme o manual. Verifique no menu de configurações se o tempo de comando de abertura está adequado.</li>
              <li><strong className="text-white">Verifique a saída de acionamento utilizada.</strong> Muitos interfones têm mais de uma saída: uma que fornece alimentação direta (para fechaduras de baixa tensão) e outra de contato seco (sem tensão, usada para comandar um relé auxiliar ou uma fonte externa). Se a fechadura estiver conectada na saída errada, o comando não chega corretamente. As siglas variam por marca (como FA, FB ou AUX): confirme no manual do seu modelo.</li>
              <li><strong className="text-white">Teste do contato do relé (técnico).</strong> A continuidade entre os terminais COM e NO (ou COM e NC) é medida pelo técnico, com o circuito desligado e o relé acionado por teste.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 3: Fonte de alimentação insuficiente ou fusível queimado',
        content: (
          <div className="space-y-4">
            <p>Este é um dos pontos mais negligenciados, e uma das causas mais comuns de "fala, mas não abre". A fechadura exige tensão e corrente específicas (geralmente 12 V, de acordo com o modelo, e com consumo que em muitas fechaduras fica entre 350 e 500 mA ou mais). Se a fonte não fornece energia suficiente, a fechadura não libera, mesmo que o interfone esteja funcionando perfeitamente para o áudio.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Meça a tensão nos terminais da fechadura</strong> com um multímetro, no momento em que o botão de abertura é pressionado, sempre no lado de baixa tensão e nunca na entrada de rede da fonte (127/220 V). A tensão deve estar próxima do nominal. Se ela chegar muito abaixo (por exemplo, poucos volts), há queda de tensão na fiação ou problema na fonte. Se não tiver experiência com multímetro, deixe essa medição com um técnico.</li>
              <li><strong className="text-white">Atenção à queda de tensão.</strong> Em interfones que alimentam a fechadura a longas distâncias, a bitola do cabo pode ser insuficiente. A solução pode ser aumentar a bitola do cabo ou instalar uma fonte dedicada próxima à fechadura.</li>
              <li><strong className="text-white">Verifique o fusível da fonte.</strong> Muitas fontes de interfone têm fusíveis de proteção. Um fusível queimado corta a alimentação da fechadura sem afetar o áudio, o que explica por que o interfone fala, mas não abre. Antes de qualquer troca, desligue a energia e nunca abra a fonte energizada. Se o fusível não estiver em um porta-fusível acessível, deixe com o técnico. Substitua sempre por um fusível de mesma especificação, nunca por um de valor maior e nunca por uma ligação direta.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Causa 4: Fechadura ou solenoide com defeito',
        content: (
          <div className="space-y-4">
            <p>Se o relé comuta e a tensão chega corretamente à fechadura, o problema pode estar na própria fechadura. O diagnóstico muda conforme o tipo: a fechadura elétrica (de solenoide) precisa de energia para abrir, e a fechadura eletromagnética (eletroímã) precisa que a energia seja cortada para soltar.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Fechadura elétrica ou de solenoide (a mais comum em portões)</h3>
            <p>O solenoide precisa ser energizado para recolher o trinco. A tensão de trabalho (12 V, em corrente alternada ou contínua) depende do modelo: confira no manual. Se a bobina estiver queimada, desalinhada ou sem alimentação, a fechadura "gira em falso": você ouve o clique do relé, mas o portão não destrava.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Tensão no solenoide.</strong> Meça a tensão nos terminais quando o botão é pressionado. Se houver tensão e ele não se mover, a bobina pode estar queimada.</li>
              <li><strong className="text-white">Portão pressionado contra o trinco.</strong> Se o portão está sob pressão (empurrado, mola forte, folha desalinhada), o trinco não recolhe mesmo com o solenoide energizado. Peça para alguém aliviar a pressão no portão enquanto você aciona.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Fechadura eletromagnética (eletroímã)</h3>
            <p>No eletroímã, a energia mantém a porta presa, e o relé precisa interromper a alimentação para liberá-la. Se a porta continua presa depois do comando, verifique se o relé realmente corta a energia (a fechadura pode estar ligada ao contato errado, NO em vez de NC) e se a armadura não está "colada" por desalinhamento ou assentamento incorreto. Para alinhamento, anéis de borracha, parafuso central e tensão, veja <Link to="/blog/fechadura-eletromagnetica-nao-trava-porta-aberta-eletroima-perde-forca" className="text-white underline hover:text-slate-300">fechadura eletromagnética não trava: porta fica aberta ou eletroímã perde força</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Teste direto da fechadura</h3>
            <p>Para isolar a fechadura do restante do sistema, um técnico pode conectá-la diretamente a uma fonte adequada e verificar se ela libera. Se a fechadura funcionar com alimentação direta, o problema está no interfone, no relé ou na fiação. Se não funcionar, a fechadura está defeituosa.</p>
          </div>
        ),
      },
      {
        h2: 'Causa 5: Fiação de comando com problema (rompida, em curto ou com mau contato)',
        content: (
          <div className="space-y-4">
            <p>A fiação que conecta o interfone à fechadura é um dos pontos mais vulneráveis, especialmente em instalações antigas ou em prédios onde o cabo passa por tubulações longas.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Problemas comuns de fiação</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Cabo rompido.</strong> Especialmente em trechos curtos ou em curvas apertadas. O cabo pode estar partido internamente, sem que o isolamento esteja visivelmente danificado.</li>
              <li><strong className="text-white">Conector mal crimpado.</strong> O fio pode estar preso no isolamento em vez de no cobre, resultando em mau contato.</li>
              <li><strong className="text-white">Curto-circuito.</strong> Dois condutores se tocando podem fazer o fusível queimar ou impedir o acionamento.</li>
              <li><strong className="text-white">Fiação invertida.</strong> Em instalações novas, é comum ligar os pares na ordem errada, o que impede o comando de abertura.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Como diagnosticar</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Teste a continuidade da fiação.</strong> Com o interfone, a fonte e a fechadura desconectados e desligados, meça a continuidade entre os terminais do interfone e os terminais da fechadura. Se não houver continuidade, o cabo está rompido.</li>
              <li><strong className="text-white">Verifique os conectores.</strong> Reconecte os fios nos bornes (com a energia desligada) e certifique-se de que estão presos no cobre, não no isolamento.</li>
              <li><strong className="text-white">Teste com um cabo temporário.</strong> Se possível, conecte a fechadura ao interfone com um cabo curto e novo. Se a abertura funcionar com o cabo temporário, o problema está na fiação original.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Tabela de diagnóstico rápido',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Sintoma</th>
                  <th className="text-left p-3 text-white font-bold">Verificação prioritária</th>
                  <th className="text-left p-3 text-white font-bold">Causa provável</th>
                  <th className="text-left p-3 text-white font-bold">Ação segura</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Botão do fone não faz clique nem muda o LED</td><td className="p-3">A botoeira abre? Os outros apartamentos abrem?</td><td className="p-3">Botão do fone, fiação do fone ou relé</td><td className="p-3">Testar a botoeira; relé pelo técnico</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Relé clica, mas a fechadura não abre</td><td className="p-3">Tensão nos terminais da fechadura</td><td className="p-3">Fonte insuficiente, fusível ou queda de tensão</td><td className="p-3">Medir tensão; verificar fusível e cabo</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Fechadura zumbe ou clica, mas não libera</td><td className="p-3">Portão pressionado? Alinhamento</td><td className="p-3">Pressão no trinco, solenoide ou desalinhamento</td><td className="p-3">Aliviar a pressão; técnico verifica o solenoide</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Abre pela botoeira, mas não pelo fone</td><td className="p-3">Botão do fone e fiação até o interfone</td><td className="p-3">Botão do fone com defeito ou fiação rompida</td><td className="p-3">Testar ou substituir o botão; verificar fiação</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Só um apartamento não abre; os outros abrem</td><td className="p-3">Fone e ramal daquele apartamento</td><td className="p-3">Botão ou fiação do apartamento</td><td className="p-3">Verificar o botão e a fiação do ramal</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Funciona de forma intermitente</td><td className="p-3">Conexões e tensão sob carga</td><td className="p-3">Mau contato ou queda de tensão</td><td className="p-3">Reapertar conexões (energia desligada); medir tensão com carga</td></tr>
                <tr><td className="p-3 font-semibold text-white">Fusível queima ao acionar</td><td className="p-3">Fiação de comando e fechadura</td><td className="p-3">Curto-circuito na fiação ou na fechadura</td><td className="p-3">Isolar o curto; testar a fechadura separadamente (técnico)</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não troque o interfone antes de testar a botoeira e a tensão</h3>
            <p>O interfone está funcionando para o áudio, e a probabilidade de ele estar "totalmente queimado" é baixa. O problema está no circuito de comando. Teste a botoeira, os outros apartamentos, a tensão na fechadura e o relé antes de considerar a troca do equipamento.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não aumente a tensão da fonte "no chute"</h3>
            <p>A fechadura tem tensão nominal específica. Aumentar a tensão para "forçar" a abertura pode queimar a bobina ou danificar o interfone. Meça a tensão e corrija a causa da queda (cabo fino, fonte distante, fusível) em vez de aumentar a tensão.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não ignore o fusível, e nunca o substitua por um maior ou por uma ponte</h3>
            <p>Um fusível queimado é uma das causas mais simples e baratas de "fala, mas não abre". Verifique o fusível da fonte do interfone antes de qualquer diagnóstico mais complexo, com a energia desligada. Trocar por fusível maior ou fazer uma ponte tira a proteção do sistema e pode causar superaquecimento.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não force a fechadura nem improvise ligação direta</h3>
            <p>Forçar a fechadura ou fazer ligação direta na fiação pode danificar o solenoide, o relé ou a fonte, e fiação malfeita pode superaquecer. A correção deve ser feita com segurança.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não descarte a configuração do tempo de abertura</h3>
            <p>Em interfones com menu de configuração, o tempo de comando de abertura pode estar ajustado para um valor muito curto. Ajustar o tempo conforme o manual resolve casos em que o relé "pisca", mas a fechadura não tem tempo de responder.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico especializado',
        content: (
          <div className="space-y-4">
            <p>A verificação do botão, o teste da botoeira e a conferência dos outros apartamentos são passos que você pode fazer com segurança. Mas alguns cenários exigem diagnóstico profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>O relé não aciona e o botão já foi testado — pode ser falha na placa do interfone.</li>
              <li>A tensão não chega à fechadura mesmo com fonte ligada e fusível OK — pode ser cabo rompido ou saída do interfone com defeito.</li>
              <li>A fechadura não responde mesmo com tensão correta e sem pressão no portão — pode ser bobina queimada, solenoide desalinhado ou armadura rígida.</li>
              <li>O sistema tem vários apartamentos e apenas um apresenta o problema — o diagnóstico pontual evita mexer no que está funcionando.</li>
              <li>O fusível queima repetidamente — indica curto-circuito na fiação ou na fechadura.</li>
              <li>Você não se sente seguro para medir tensões ou acessar a fonte e a fiação — há risco de choque na parte de rede elétrica da fonte e de danificar o interfone.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e <Link to="/servicos/interfonia/" className="text-white underline hover:text-slate-300">manutenção de interfonia</Link> em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita identifica em qual ponto da cadeia está a falha (botão, relé, fonte, fiação ou fechadura) e apresenta a solução com clareza.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Interfone que funciona para falar, mas não abre o portão, tem uma falha específica no circuito de comando, e não no sistema de áudio. As causas mais comuns são: botão de abertura com defeito ou mau contato, relé que não comuta (ou tempo de abertura mal configurado), fonte insuficiente ou fusível queimado, fechadura com problema (solenoide queimado, portão pressionado contra o trinco, eletroímã com a energia não cortada) e fiação de comando rompida, em curto ou com mau contato.</p>
            <p>A triagem começa pelos testes de escopo: os outros apartamentos abrem? A botoeira abre? O botão faz clique? Em seguida, meça a tensão nos terminais da fechadura (se souber fazer com segurança) e verifique o fusível antes de considerar a troca de qualquer equipamento.</p>
            <p>E a regra que vale para todos os cenários: não troque o interfone antes de testar a botoeira e a tensão, não aumente a tensão "no chute", não ignore o fusível e não force a fechadura. Essas atitudes podem transformar um problema simples em um prejuízo maior.</p>
            <p>Se a triagem não resolver, ou se a falha envolver o relé, a placa do interfone ou a substituição da fechadura, a avaliação de um técnico especializado é o caminho mais seguro. Para que fonte, fusível, fiação e fechadura sejam revisados antes da falha, veja <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>. A Intelsecsul realiza diagnóstico e <Link to="/servicos/interfonia/" className="text-white underline hover:text-slate-300">manutenção de interfonia</Link> em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O interfone fala, mas não abre o portão. O interfone está queimado?',
        answer: 'Provavelmente não. O fato de o áudio funcionar indica que a alimentação do interfone e a fiação de comunicação estão em ordem. O problema está no circuito de comando: botão, relé, fiação de abertura, fonte da fechadura ou a própria fechadura. A substituição do interfone inteiro raramente é necessária antes de testar esses pontos.',
      },
      {
        question: 'A botoeira interna abre o portão, mas o botão do fone não. O que pode ser?',
        answer: 'Se a botoeira (botão na parede) abre o portão e o botão do fone não, a fechadura, a fonte e a fiação até a fechadura estão funcionando. O problema está entre o fone e o relé: botão do fone, fiação entre o fone e o interfone ou o relé (se a botoeira não passa por ele). Verifique o botão do fone e a conexão dele com o interfone.',
      },
      {
        question: 'Ouço o clique do relé, mas a fechadura não abre. O que verificar?',
        answer: 'Se o relé clica, o comando está sendo enviado. O problema está entre o relé e a fechadura: tensão insuficiente (fonte fraca, fusível queimado ou queda de tensão no cabo), fiação rompida ou em curto, portão pressionado contra o trinco ou fechadura com defeito. Meça a tensão nos terminais da fechadura no momento em que o botão é pressionado.',
      },
      {
        question: 'Qual a tensão correta para a fechadura do interfone?',
        answer: 'A maioria das fechaduras de interfone opera em 12 V, que pode ser em corrente alternada ou contínua, conforme o modelo: confira no manual da fechadura. A tensão deve ser medida nos terminais da fechadura, com o botão de abertura pressionado. Se a leitura estiver muito abaixo do nominal, há queda de tensão na fiação ou problema na fonte. O tempo de abertura também pode influenciar: um tempo muito curto faz a fechadura receber apenas um pulso insuficiente.',
      },
      {
        question: 'O que são as saídas de acionamento (como FA e FB) no interfone?',
        answer: 'Muitos interfones têm mais de uma saída de acionamento: uma que fornece alimentação direta para fechaduras de baixa tensão e outra de contato seco (sem tensão), usada para comandar um relé auxiliar ou uma fonte externa. Se a fechadura estiver conectada na saída errada, o comando pode não funcionar corretamente. As siglas variam por marca (FA, FB, AUX): confirme no manual do seu modelo e respeite os limites de corrente de cada saída.',
      },
      {
        question: 'Posso simplesmente trocar a fechadura para resolver?',
        answer: 'Só se o diagnóstico confirmar que a fechadura é o ponto com falha. Se o problema for relé, fonte, fiação ou botão, trocar a fechadura não resolve, e a nova fechadura vai apresentar o mesmo sintoma. A ordem correta é: testar os outros apartamentos e a botoeira, verificar o relé, medir a tensão e, por último, testar a fechadura.',
      },
    ],
    internalLink: {
      text: 'Seu interfone fala, mas não abre o portão? Precisa de diagnóstico técnico?',
      url: '/servicos/interfonia/',
      linkText: 'Ver Interfonia',
    },
    whatsappMessage: 'Vim do blog e meu interfone fala mas não abre o portão',
    ctaFinal: {
      title: 'Seu interfone fala, mas não abre o portão? Precisa de diagnóstico técnico?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de interfonia em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'portao-eletronico-ficou-aberto-apos-queda-de-energia-como-operar-com-seguranca',
    slug: 'portao-eletronico-ficou-aberto-apos-queda-de-energia-como-operar-com-seguranca',
    title: 'Portão Eletrônico Aberto Após Queda de Energia: O Que Fazer',
    metaTitle: 'Portão Eletrônico Aberto Após Queda de Energia: O Que Fazer',
    metaDescription: 'Portão eletrônico ficou aberto sem energia? Veja como usar o destravamento manual com segurança, o que evitar para não forçar o motor e quando chamar o técnico.',
    h1: 'Portão eletrônico ficou aberto após queda de energia: como operar com segurança',
    category: 'Portão Eletrônico',
    readTime: '9 min de leitura',
    publishedDate: '2026-10-28',
    updatedDate: '2026-11-10',
    summary: 'Quando a energia cai, o portão eletrônico para onde está: aberto, o imóvel fica exposto; fechado, você pode ficar preso. A solução imediata é o destravamento manual, que exige cuidado com molas, desbalanceamento, declives e reacoplamento. Veja como avaliar o risco, o passo a passo seguro, o que não fazer e como evitar o problema com nobreak e manutenção.',
    intro: 'Quando a energia elétrica cai, o motor do portão perde a alimentação e para onde está: se estava aberto, permanece aberto; se estava fechado, permanece fechado. O portão eletrônico não foi projetado para continuar operando automaticamente durante um blecaute, a menos que haja nobreak ou bateria de backup. Isso cria uma situação de urgência dupla: se o portão ficou aberto, o imóvel está exposto; se ficou fechado, você pode ficar preso do lado de fora ou de dentro. Em ambos os casos, a solução imediata é o destravamento manual, um sistema mecânico que desacopla o motor da cremalheira ou do braço e permite mover o portão com a mão. O problema é que esse procedimento, se feito de forma incorreta, pode danificar o motor, a cremalheira ou a transmissão, e pode causar acidentes se o portão estiver desbalanceado ou com as molas comprometidas. Este guia explica como identificar o sistema de destravamento do seu motor, como avaliar se é seguro destravar, o passo a passo para liberar o portão, os riscos que você precisa conhecer e as medidas preventivas para que a próxima queda de energia não pegue você desprevenido.',
    sections: [
      {
        h2: 'Primeiro: identifique o tipo de destravamento do seu motor',
        content: (
          <div className="space-y-4">
            <p>Nem todo portão eletrônico tem o mesmo sistema de destravamento. O procedimento varia conforme a marca, o modelo e o tipo de portão (deslizante, basculante ou pivotante). Antes de qualquer ação, localize o kit de destravamento no motor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Onde encontrar o destravamento</h3>
            <p>O sistema de liberação manual geralmente fica protegido por uma tampa plástica, uma cobertura metálica ou uma pequena fechadura com chave na lateral ou na parte inferior do corpo do motor. Nos modelos mais modernos, uma etiqueta na carcaça indica o ponto exato de acionamento. Se você não encontrar, consulte o manual do fabricante ou pesquise pelo modelo do automatizador, e não force nada até ter certeza do ponto correto.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Tipos mais comuns</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Chave e alavanca:</strong> uma chave abre uma tampa ou fechadura, e uma alavanca é girada ou puxada até desacoplar a engrenagem.</li>
              <li><strong className="text-white">Chave especial no pino de destravamento:</strong> a chave é encaixada em um pino e girada no sentido indicado pelo manual.</li>
              <li><strong className="text-white">Alavanca, manivela ou puxador:</strong> o dispositivo é puxado ou girado até o fim do curso, até sentir que a engrenagem interna desacoplou.</li>
            </ul>
            <p>O sentido de giro, o curso da alavanca e o jeito de reacoplar variam conforme o modelo, e fazer diferente do manual pode danificar o motor. Em caso de dúvida, consulte o manual ou um técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Antes de destravar: avalie se é seguro',
        content: (
          <div className="space-y-4">
            <p>Ao desacoplar o motor, o portão passa a ser sustentado só pelo seu próprio equilíbrio. Antes de puxar a alavanca, faça esta avaliação:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Inspecione visualmente, sem tocar em partes móveis.</strong> Olhe molas, contrapesos, cabos e roldanas. Molas rompidas, frouxas ou enferrujadas, folha caída ou um portão que já apresentou esforço, ruído ou queda são sinais de risco: nesses casos, não destrave e chame um técnico.</li>
              <li><strong className="text-white">Portão basculante:</strong> a folha pode cair quando o motor é desacoplado, principalmente se estiver levantada. Só destrave com uma segunda pessoa e com as duas mãos na folha.</li>
              <li><strong className="text-white">Portão deslizante em terreno inclinado:</strong> a folha pode correr sozinha quando destravada. Segure-a e peça ajuda.</li>
              <li><strong className="text-white">Afaste crianças, animais e veículos</strong> da trajetória do portão, e nunca coloque as mãos entre a folha, o trilho, os batentes ou a cremalheira.</li>
              <li><strong className="text-white">Sinta o peso ao destravar.</strong> Se a folha tender a descer ou a subir sozinha quando você alivia a força, ela está desbalanceada: mantenha-a sustentada, não a solte e peça ajuda para apoiá-la. Depois, chame um técnico para ajustar molas ou contrapesos.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Passo a passo seguro para abrir o portão manualmente',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">1. Desligue a energia antes de mexer no mecanismo</h3>
            <p>Desligue o disjuntor do portão ou, se o motor for ligado em tomada, retire-o da tomada. Isso evita que a energia volte de repente enquanto você está com a mão no mecanismo, o que poderia causar movimento inesperado do portão.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">2. Localize e acesse o kit de destravamento</h3>
            <p>Remova a tampa protetora (plástico, metal ou fechadura) e localize o ponto de acionamento. Tenha a chave original em mãos e não improvise com outras ferramentas, que podem danificar o mecanismo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">3. Acione o destravamento até o fim do curso</h3>
            <p>Gire a chave ou mova a alavanca até o fim do curso, conforme o manual, sem parar na metade. O objetivo é desacoplar completamente a engrenagem interna. Se houver resistência anormal ou barulho estranho, pare imediatamente: pode haver sujeira, ferrugem ou obstrução no mecanismo. Veja também <Link to="/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito" className="text-white underline hover:text-slate-300">portão eletrônico faz barulho: quando é ajuste e quando é defeito</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">4. Movimente o portão com cuidado</h3>
            <p>Após o destravamento, mova a folha do portão suavemente, respeitando o tipo de portão:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Deslizante:</strong> deslize a folha para o lado, sem forçar, e segure-a se o terreno for inclinado.</li>
              <li><strong className="text-white">Basculante:</strong> levante ou abaixe a folha com as duas mãos, pelo centro da estrutura, com a ajuda de uma segunda pessoa.</li>
              <li><strong className="text-white">Pivotante:</strong> empurre cada lado para fora ou para dentro com firmeza, mas sem aplicar força excessiva nos braços articulados.</li>
            </ul>
            <p>Nunca force se sentir resistência fora do normal. Se o portão não se mover com facilidade, o problema pode ser mecânico (roldanas travadas, trilho desalinhado) e não apenas a falta de energia. Veja <Link to="/blog/portao-eletronico-trava-no-meio-do-caminho-causas" className="text-white underline hover:text-slate-300">portão eletrônico trava no meio do caminho: causas além do barulho</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">5. Reacople o motor e restabeleça o funcionamento elétrico</h3>
            <p>Quando a energia retornar, não ligue o motor com o portão ainda na posição manual. Mova o portão manualmente até sentir o engate mecânico com o mecanismo de transmissão e só então gire a chave no sentido inverso (ou feche a alavanca) para reacoplar o motor, conforme o manual. Em alguns modelos, o sistema exige que o portão esteja na posição correta para que o engate aconteça. Só depois de reacoplar, ligue o disjuntor e teste o portão com o caminho livre.</p>
          </div>
        ),
      },
      {
        h2: 'Riscos do destravamento manual: o que você precisa saber antes de puxar a alavanca',
        content: (
          <div className="space-y-4">
            <p>O destravamento manual é seguro se o portão estiver em bom estado mecânico e o procedimento for seguido corretamente. Mas há riscos reais que os fabricantes costumam destacar:</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Risco 1: Movimento descontrolado do portão</h3>
            <p>O desbloqueio manual pode causar movimentos incontroláveis da folha na presença de falhas mecânicas, desequilíbrio ou declive. Se o portão estiver com molas fracas ou rompidas, ele pode cair ou correr rapidamente quando o motor é desacoplado.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Risco 2: Queda do portão por falha nas molas</h3>
            <p>Em portões basculantes, as molas (ou contrapesos) são responsáveis por equilibrar o peso da folha. Se elas estiverem frouxas ou partidas, o portão pode despencar no momento em que o motor for desacoplado, o que pode causar acidentes graves. Na dúvida, não destrave.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Risco 3: Acionamento inesperado quando a energia volta</h3>
            <p>Se você destravou o portão e a energia retornar antes de você reacoplar o motor, pode haver acionamento inesperado ou esforço sobre a transmissão. Por isso, desligue o disjuntor antes de destravar e só religue depois de reacoplar.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Risco 4: Danos ao motor por reacoplamento incorreto</h3>
            <p>Reacoplar o motor com o portão fora da posição de engate pode forçar a engrenagem e danificar o sistema. Siga o manual do modelo: mova o portão manualmente até sentir o engate mecânico e só então feche a alavanca ou gire a chave.</p>
          </div>
        ),
      },
      {
        h2: 'Resumo rápido: situação e primeira ação',
        content: (
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-white font-bold">Situação</th>
                  <th className="text-left p-3 text-white font-bold">Primeira ação</th>
                  <th className="text-left p-3 text-white font-bold">Quando chamar o técnico</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão aberto, em bom estado mecânico, destravamento acessível</td><td className="p-3">Desligar o disjuntor, destravar conforme o manual e fechar com cuidado</td><td className="p-3">Se o portão não se mover com facilidade</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão basculante com molas ou contrapesos suspeitos</td><td className="p-3">Não destravar; afastar pessoas da trajetória</td><td className="p-3">Imediatamente</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão deslizante em terreno inclinado</td><td className="p-3">Destravar com duas pessoas, segurando a folha</td><td className="p-3">Se a folha correr sozinha ou não for possível segurá-la</td></tr>
                <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Destravamento não gira ou a alavanca não solta</td><td className="p-3">Não forçar nem improvisar ferramentas</td><td className="p-3">Sempre</td></tr>
                <tr><td className="p-3 font-semibold text-white">Energia voltou, mas o motor não responde</td><td className="p-3">Conferir o disjuntor e se o motor foi reacoplado</td><td className="p-3">Se o problema persistir</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      {
        h2: 'O que NÃO fazer (e por quê)',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">❌ Não force o portão com o motor engatado</h3>
            <p>Se o portão não se move manualmente após o destravamento, não force. O motor pode não ter desacoplado completamente, ou pode haver obstrução mecânica. Forçar danifica a cremalheira, a correia e o motor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não improvise ferramentas</h3>
            <p>Usar chaves de fenda, alicates ou outras ferramentas no lugar da chave original pode danificar o tambor da fechadura ou a alavanca e anular a garantia.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não destrave sem avaliar molas e balanceamento</h3>
            <p>Se houver sinais de molas rompidas, folha caída ou tendência de o portão cair ou subir sozinho, não destrave. O risco de queda é real. Chame um técnico para ajustar as molas ou os contrapesos antes de usar o modo manual.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não mexa no mecanismo sem desligar o disjuntor</h3>
            <p>A energia pode voltar a qualquer momento, e o motor pode se movimentar enquanto você está com a mão no portão. Desligar o disjuntor antes de mexer no mecanismo não é opcional: é uma medida de segurança essencial.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">❌ Não deixe o portão aberto sem necessidade</h3>
            <p>Se o portão ficou aberto após a queda de energia e você não consegue fechá-lo manualmente com segurança, não force. Se for inevitável deixá-lo aberto, reforce a segurança com outros meios (iluminação, alarme, vigilância, aviso à portaria ou aos vizinhos) até que o problema seja resolvido.</p>
          </div>
        ),
      },
      {
        h2: 'Como evitar que isso aconteça de novo: nobreak e manutenção',
        content: (
          <div className="space-y-4">
            <p>A forma mais eficaz de evitar o transtorno do portão aberto (ou travado) na falta de energia é instalar um nobreak dedicado para o portão eletrônico. Esses equipamentos permitem acionar o portão durante a falta de energia por meio de uma bateria externa, com autonomia que depende da capacidade da bateria e do número de ciclos que você precisa. Em geral, nobreaks de computador não são adequados, porque podem não suportar a corrente de partida do motor.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que verificar antes de instalar um nobreak</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>A potência do motor, para que o nobreak seja compatível.</li>
              <li>A tensão da rede (127 V ou 220 V) e o tipo de automatizador.</li>
              <li>A necessidade de bateria externa e a autonomia desejada, em número de ciclos.</li>
              <li>Se o equipamento reinicia automaticamente quando a energia volta, conforme o modelo.</li>
            </ul>
            <p>Além do nobreak, vale testar o destravamento uma vez, com o portão em bom estado e com ajuda de um técnico, e guardar a chave em um local conhecido por todos os moradores. A manutenção preventiva do portão (lubrificação dos pontos indicados pelo fabricante, alinhamento do trilho, verificação de molas e roldanas) reduz o risco de o portão ficar desbalanceado ou travar, o que torna o destravamento manual mais seguro quando necessário. Para manter essas revisões em dia, veja <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra" className="text-white underline hover:text-slate-300">vale mais ter contrato de manutenção ou chamar quando quebra</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar uma assistência técnica',
        content: (
          <div className="space-y-4">
            <p>O destravamento manual é uma operação de emergência que você pode fazer se o portão estiver em bom estado mecânico e você seguir o procedimento correto. Mas alguns cenários exigem um profissional:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>O portão não se move mesmo após o destravamento — pode ser roldana travada, trilho desalinhado ou cremalheira com problema.</li>
              <li>O portão está desbalanceado ou há sinais de molas comprometidas — as molas ou os contrapesos precisam de ajuste antes de qualquer operação manual segura.</li>
              <li>O destravamento não engata ou não desengata — a fechadura ou a alavanca podem estar danificadas.</li>
              <li>O motor não volta a funcionar após a energia retornar — confira o disjuntor; se persistir, pode ser problema na placa (oscilações na volta da energia podem danificá-la), no capacitor ou no fim de curso.</li>
              <li>O motor volta, mas o controle não responde — veja <Link to="/blog/controle-remoto-portao-nao-funciona-bateria-codificacao-receptor" className="text-white underline hover:text-slate-300">controle remoto do portão não funciona: bateria, codificação ou receptor</Link>.</li>
              <li>Você não se sente seguro para realizar o procedimento — o risco de queda do portão ou de dano ao motor é real.</li>
            </ul>
            <p>A Intelsecsul atende chamados de diagnóstico e <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">manutenção de portões automáticos</Link> em Curitiba e Região Metropolitana, com avaliação técnica no local antes de qualquer orçamento. A visita verifica o estado do destravamento, o balanceamento do portão e a necessidade de nobreak ou bateria de backup.</p>
          </div>
        ),
      },
      {
        h2: 'Conclusão',
        content: (
          <div className="space-y-4">
            <p>Portão eletrônico que fica aberto (ou travado) após uma queda de energia é uma situação que exige ação rápida, mas segura. O caminho é o destravamento manual, um sistema mecânico que desacopla o motor e permite mover o portão com a mão. O procedimento varia conforme o modelo, mas a lógica é comum: avaliar o risco, desligar o disjuntor, localizar o kit de destravamento, acionar a chave ou alavanca até o fim do curso, mover o portão com cuidado e reacoplar o motor antes de religar a energia.</p>
            <p>O que você não deve fazer é igualmente importante: não force o portão com o motor engatado, não improvise ferramentas, não destrave sem avaliar molas e balanceamento e não mexa no mecanismo sem desligar o disjuntor. Essas ações podem danificar o motor ou causar acidentes graves.</p>
            <p>Para evitar que o problema se repita, o nobreak dedicado e a manutenção preventiva são as melhores medidas. E se o portão não se mover, estiver desbalanceado ou o destravamento não funcionar, a avaliação de um técnico especializado é o caminho mais seguro. A Intelsecsul realiza diagnóstico e <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">manutenção de portões automáticos</Link> em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.</p>
            <p>Se o problema continuar, veja nossa página de <Link to="/servicos/portao-automatico/manutencao/" className="text-[#00C5FF] hover:underline">manutenção e conserto de portão automático</Link> e faça um diagnóstico gratuito pelo WhatsApp.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O portão eletrônico abre manualmente na falta de energia?',
        answer: 'Sim, desde que você acione o destravamento manual (chave ou alavanca) no motor. Sem o destravamento, o portão fica engatado e não se move com a mão, e forçar danifica o mecanismo. O procedimento varia conforme o modelo: consulte o manual ou a etiqueta na carcaça do motor, e desligue o disjuntor antes de mexer.',
      },
      {
        question: 'Como destravar o meu portão eletrônico na falta de energia?',
        answer: 'O procedimento varia conforme a marca, o modelo e o tipo de portão. De forma geral: desligue o disjuntor, localize o kit de destravamento (tampa, fechadura ou etiqueta na carcaça), use a chave original, acione a chave ou alavanca até o fim do curso, conforme o manual, e mova a folha com cuidado. Se não encontrar o ponto de destravamento ou não tiver o manual, não force: chame um técnico.',
      },
      {
        question: 'Posso abrir o portão manualmente se ele estiver desbalanceado?',
        answer: 'Não é recomendado. Se houver sinais de desbalanceamento ou de molas comprometidas, o destravamento pode causar movimento descontrolado e queda, especialmente em portões basculantes. Corrija o balanceamento com um técnico antes de usar o modo manual. Se você já destravou e a folha tende a cair ou subir sozinha, mantenha-a sustentada, não a solte e peça ajuda.',
      },
      {
        question: 'O que fazer se o portão ficar aberto e não conseguir fechar?',
        answer: 'Se você não conseguir fechar o portão manualmente com segurança, não force. Reforce a segurança do imóvel com outros meios (iluminação, alarme, vigilância, aviso à portaria ou aos vizinhos) e chame um técnico. Se o problema for apenas a falta de energia, um nobreak dedicado permite fechar o portão mesmo sem rede elétrica.',
      },
      {
        question: 'Nobreak resolve o problema do portão na falta de energia?',
        answer: 'Sim, se for dimensionado corretamente. Um nobreak próprio para portão, com bateria externa, permite abrir e fechar o portão em caso de queda de energia, com autonomia que depende da bateria e do número de ciclos. Verifique a potência do motor, a tensão da rede e o tipo de automatizador antes de instalar, e evite nobreaks de computador, que em geral não suportam a corrente de partida do motor.',
      },
      {
        question: 'Como reacoplar o motor depois de usar o destravamento manual?',
        answer: 'Quando a energia voltar, mova o portão manualmente até a posição de engate com o mecanismo de transmissão e só então gire a chave no sentido inverso (ou feche a alavanca) para reacoplar, conforme o manual. Só depois de reacoplar, ligue o disjuntor. Não ligue o motor com o portão fora da posição de engate, pois isso pode danificar a cremalheira ou a transmissão.',
      },
    ],
    internalLink: {
      text: 'Seu portão ficou aberto ou travado após uma queda de energia? Precisa de ajuda para liberar com segurança?',
      url: '/servicos/portao-automatico/',
      linkText: 'Ver Portão Automático',
    },
    whatsappMessage: 'Vim do blog e meu portão ficou aberto após queda de energia',
    ctaFinal: {
      title: 'Seu portão ficou aberto ou travado após uma queda de energia? Precisa de ajuda para liberar com segurança?',
      text: 'A Intelsecsul realiza diagnóstico e manutenção de portões automáticos em Curitiba e Região Metropolitana, com avaliação no local e orçamento claro antes de qualquer intervenção.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'manutencao-de-portao-eletronico-frequencia-e-o-que-inclui',
    slug: 'manutencao-de-portao-eletronico-frequencia-e-o-que-inclui',
    title: 'Manutenção de Portão Eletrônico: Frequência e o Que Inclui',
    metaTitle: 'Manutenção de Portão Eletrônico: Frequência e o Que Inclui',
    metaDescription: 'De quanto em quanto tempo fazer a manutenção do portão eletrônico? Veja o que inclui a revisão preventiva e os sinais de que já passou da hora.',
    h1: 'Com que frequência fazer a manutenção do portão eletrônico?',
    category: 'Portão Eletrônico',
    readTime: '9 min de leitura',
    publishedDate: '2026-11-14',
    summary: 'O portão eletrônico precisa de revisão preventiva periódica: como regra prática, a cada 3 a 6 meses, conforme o uso. Veja a tabela de frequência, o que a revisão inclui em cada parte do portão, o que você pode conferir sozinho e os sinais de que já passou da hora.',
    keywords: [
      'manutenção de portão eletrônico',
      'manutenção preventiva de portão',
      'revisão de portão eletrônico',
      'quando fazer manutenção no portão',
      'lubrificação de portão eletrônico',
    ],
    intro: 'O ideal é fazer a manutenção preventiva do portão eletrônico a cada 3 a 6 meses, conforme o uso. Portões muito usados, como os de condomínios, comércios e empresas, pedem revisões mais frequentes; portões de casas com pouco uso podem ser revisados a cada seis meses. A revisão inclui lubrificação, ajuste do fim de curso, teste da fotocélula, conferência da placa e dos controles e verificação do alinhamento e das fixações. Em Curitiba e região, a umidade e a chuva aceleram a oxidação de conectores e placas, o que torna a revisão periódica ainda mais importante. Neste guia você vê a frequência ideal por tipo de uso, o que é conferido em cada parte do portão, o que dá para observar sozinho e quando não esperar o prazo.',
    sections: [
      {
        h2: 'Qual a frequência ideal de manutenção do portão eletrônico?',
        content: (
          <div className="space-y-4">
            <p>Não existe um prazo único, porque o desgaste depende de quantas vezes o portão abre e fecha por dia, do peso da folha, do estado da estrutura e do ambiente. Use a tabela como referência prática:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil de uso</th>
                    <th className="text-left p-3 text-white font-bold">Exemplos</th>
                    <th className="text-left p-3 text-white font-bold">Frequência sugerida</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Uso leve</td><td className="p-3">Casa com poucas aberturas por dia</td><td className="p-3">A cada 6 meses</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Uso moderado</td><td className="p-3">Garagem muito usada, pequeno comércio</td><td className="p-3">A cada 3 a 6 meses</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Uso intenso</td><td className="p-3">Condomínio, empresa, estacionamento</td><td className="p-3">A cada 3 meses ou menos</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Portão antigo ou com histórico de falhas</td><td className="p-3">Qualquer um dos casos acima</td><td className="p-3">A cada 3 meses e revisão ao primeiro sinal de problema</td></tr>
                </tbody>
              </table>
            </div>
            <p>Esses prazos são uma referência prática. O técnico pode indicar um intervalo diferente depois de avaliar o seu portão.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que antecipa a necessidade de revisão</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Muitas aberturas por dia:</strong> quanto mais ciclos, mais desgaste em roldanas, engrenagens e motor.</li>
              <li><strong className="text-white">Folha pesada ou grande:</strong> exige mais do motor e das partes mecânicas.</li>
              <li><strong className="text-white">Quedas de energia e descargas elétricas:</strong> danificam placas, receptores e fontes.</li>
              <li><strong className="text-white">Umidade e chuva:</strong> favorecem oxidação em conectores, trilhos e contatos.</li>
              <li><strong className="text-white">Poeira, terra e folhas:</strong> acumulam no trilho e na cremalheira e aumentam o atrito.</li>
              <li><strong className="text-white">Instalação sem aterramento adequado:</strong> deixa a eletrônica mais vulnerável a surtos.</li>
            </ul>
            <p>O contrato de manutenção da Intelsecsul segue essa lógica, com visitas preventivas trimestrais. Se o portão já deu sinais de problema, não espere o prazo.</p>
          </div>
        ),
      },
      {
        h2: 'O que inclui a manutenção preventiva de um portão eletrônico?',
        content: (
          <div className="space-y-4">
            <p>Uma revisão completa passa por três frentes: mecânica, elétrica e segurança. Cada item é conferido e testado, e o técnico indica o que precisa de ajuste ou troca.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Parte mecânica</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Lubrificação de roldanas, dobradiças, rolamentos e demais partes móveis, com o produto adequado a cada peça. Graxa em excesso ou o produto errado atraem poeira e pioram o atrito.</li>
              <li>Conferência de trilhos, cremalheira, engrenagens, correntes ou correias, e do alinhamento da folha.</li>
              <li>Verificação de roldanas e guias, para ver se há desgaste, folga ou ruído.</li>
              <li>Aperto de parafusos e fixações do motor, dos suportes e das hastes.</li>
              <li>Verificação de molas e contrapesos em portões basculantes, sem ajustes improvisados.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Parte elétrica e eletrônica</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Teste da placa (central) e dos comandos.</li>
              <li>Verificação do fim de curso e do percurso memorizado.</li>
              <li>Conferência de fiação, emendas e conectores, com atenção a sinais de umidade e oxidação.</li>
              <li>Teste do receptor e dos controles remotos, incluindo pilhas e cadastro.</li>
              <li>Verificação da bateria ou do nobreak, quando houver.</li>
              <li>Conferência do aterramento e da proteção contra surtos, quando existirem.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Segurança</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Teste da fotocélula (alinhamento e limpeza).</li>
              <li>Teste da reversão do portão ao encontrar um obstáculo.</li>
              <li>Teste do destravamento manual, que será necessário numa queda de energia.</li>
              <li>Conferência da sinaleira (luz de aviso), quando houver.</li>
            </ul>
            <p>Dependendo do que a revisão encontrar, o técnico indica as peças que precisam ser trocadas. Nada deve ser trocado sem avisar você antes.</p>
          </div>
        ),
      },
      {
        h2: 'Como é uma visita de manutenção, passo a passo?',
        content: (
          <div className="space-y-4">
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Conversa inicial:</strong> o técnico pergunta sobre o histórico do portão, ruídos, falhas e mudanças recentes.</li>
              <li><strong className="text-white">Inspeção visual:</strong> com o portão desenergizado, confere estrutura, trilhos, fixações, fiação e sinais de oxidação.</li>
              <li><strong className="text-white">Testes de funcionamento:</strong> energiza e observa abertura, fechamento, velocidade, paradas e ruídos.</li>
              <li><strong className="text-white">Ajustes e lubrificação:</strong> corrige folgas, regula o fim de curso e a sensibilidade, lubrifica e limpa o que for necessário.</li>
              <li><strong className="text-white">Testes de segurança:</strong> valida fotocélula, reversão e destravamento manual.</li>
              <li><strong className="text-white">Relatório:</strong> informa o que foi feito, o que está desgastado e o que recomenda trocar.</li>
            </ol>
            <p>Peça sempre o relatório do que foi verificado. Ele ajuda a acompanhar o estado do portão ao longo do tempo.</p>
          </div>
        ),
      },
      {
        h2: 'Por que a manutenção importa em Curitiba e região?',
        content: (
          <div className="space-y-4">
            <p>Umidade, chuva frequente e variações de temperatura favorecem a oxidação em conectores, placas e trilhos. Quedas de energia e descargas elétricas também danificam centrais e receptores. Em condomínios e empresas, soma-se o uso intenso, com portões que abrem dezenas de vezes por dia. Uma revisão periódica encontra esses problemas no começo, antes que o portão pare de vez.</p>
          </div>
        ),
      },
      {
        h2: 'O que você pode conferir entre uma revisão e outra?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Ruídos novos</strong>, como rangido, batida ou zumbido.</li>
              <li><strong className="text-white">Velocidade:</strong> portão que abre mais devagar ou para antes do fim.</li>
              <li><strong className="text-white">Fotocélula:</strong> um obstáculo deve fazer o portão parar ou reverter.</li>
              <li><strong className="text-white">Trilho e área de giro:</strong> mantenha-os livres de pedras, folhas e sujeira.</li>
              <li><strong className="text-white">Controle remoto:</strong> alcance menor costuma indicar pilha fraca.</li>
              <li><strong className="text-white">Disjuntor:</strong> se desarma ao acionar o portão, pare e chame um técnico.</li>
            </ul>
            <p>Faça essa conferência uma vez por mês. Leva poucos minutos e permite avisar o técnico cedo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">O que não fazer</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Não mexa em molas, na placa nem no motor aberto: há risco de acidente e de choque elétrico.</li>
              <li>Não force o portão com o motor engatado.</li>
              <li>Não use produtos improvisados na lubrificação. Prefira o indicado pelo fabricante ou pelo técnico.</li>
              <li>Não ignore ruídos novos, achando que vão passar.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais sinais mostram que a manutenção já passou da hora?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Barulho metálico ao abrir ou fechar. Veja <Link to="/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito/" className="text-white underline hover:text-slate-300">portão eletrônico faz barulho: ajuste ou defeito</Link>.</li>
              <li>Portão que para no meio do caminho. Veja <Link to="/blog/portao-eletronico-trava-no-meio-do-caminho-causas/" className="text-white underline hover:text-slate-300">portão eletrônico trava no meio do caminho</Link>.</li>
              <li>Motor que esquenta ou desliga sozinho.</li>
              <li>Controle que falha com frequência. Veja <Link to="/blog/controle-remoto-portao-nao-funciona-bateria-codificacao-receptor/" className="text-white underline hover:text-slate-300">controle remoto do portão não funciona</Link>.</li>
              <li>Portão que reverte sem motivo aparente.</li>
              <li>Portão que abre ou fecha de forma irregular, torto ou arrastando.</li>
            </ul>
            <p>Se o portão já parou por completo, siga o <Link to="/blog/portao-eletronico-nao-funciona-roteiro-antes-de-chamar-o-tecnico/" className="text-white underline hover:text-slate-300">roteiro antes de chamar o técnico</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como a manutenção varia por tipo de portão?',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Portão deslizante</h3>
            <p>Dá atenção especial a trilho, roldanas, cremalheira e alinhamento. Sujeira no trilho e roldanas gastas são as causas mais comuns de travamento e barulho.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Portão basculante</h3>
            <p>Depende do equilíbrio por molas e contrapesos. Qualquer ajuste de mola deve ser feito por técnico, pelo risco de acidente. A revisão confere também braços, articulações e fixações.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Portão pivotante</h3>
            <p>Exige atenção às dobradiças, ao pistão ou braço do motor e ao alinhamento das folhas. A folga nas dobradiças aparece como portão caído ou que arrasta.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Portão seccionado</h3>
            <p>Pede revisão de painéis, roldanas, trilhos do teto e molas, com cuidado redobrado com a tensão das molas.</p>
          </div>
        ),
      },
      {
        h2: 'Manutenção preventiva ou corretiva: qual a diferença?',
        content: (
          <div className="space-y-4">
            <p>A preventiva é feita antes do defeito, em datas programadas, e inclui revisão e ajustes. A corretiva conserta um defeito que já parou ou prejudicou o portão. A preventiva costuma evitar paradas inesperadas e prolongar a vida do motor, e a corretiva atende ao que já aconteceu. Veja também <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra/" className="text-white underline hover:text-slate-300">contrato de manutenção ou chamar quando quebra</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quanto custa a manutenção de portão eletrônico?',
        content: (
          <div className="space-y-4">
            <p>O valor varia conforme o tipo de portão, o estado do equipamento, as peças necessárias e a distância até o local. Em contrato, o custo depende da frequência das visitas e do número de portões. Envie fotos e a descrição do problema pelo WhatsApp para um diagnóstico gratuito; se for preciso ir até o local, consulte a taxa de visita. Depois do diagnóstico, você pode solicitar um orçamento.</p>
          </div>
        ),
      },
      {
        h2: 'Como escolher quem faz a manutenção do portão?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Prefira quem faz o diagnóstico antes de trocar peças.</li>
              <li>Peça o relatório do que foi verificado.</li>
              <li>Confirme se há garantia por escrito sobre o serviço e as peças.</li>
              <li>Pergunte se atende a marca e o modelo do seu motor.</li>
              <li>Combine o intervalo das visitas preventivas.</li>
            </ul>
            <p>Veja o serviço de <Link to="/servicos/portao-automatico/manutencao/" className="text-white underline hover:text-slate-300">manutenção de portão eletrônico</Link> da Intelsecsul e a página sobre <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">instalação e automação de portão eletrônico</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'De quanto em quanto tempo devo fazer a manutenção do portão eletrônico?',
        answer: 'Como regra prática, a cada 3 a 6 meses, conforme o uso. Portões de condomínios e empresas pedem revisões mais frequentes, e portões antigos ou com falhas pedem atenção maior.',
      },
      {
        question: 'A manutenção preventiva evita que o portão quebre?',
        answer: 'Ela reduz bastante o risco de paradas inesperadas, porque encontra desgaste, folgas e oxidação antes da falha. Não elimina todos os defeitos, mas evita muitos.',
      },
      {
        question: 'Posso lubrificar o portão sozinho?',
        answer: 'A limpeza e a lubrificação simples de roldanas e trilhos podem ser feitas com o motor desligado no disjuntor e o portão parado, usando o produto indicado pelo fabricante. Na dúvida, deixe para o técnico.',
      },
      {
        question: 'A manutenção preventiva inclui a troca de peças?',
        answer: 'A revisão em si é de verificação, limpeza, lubrificação e ajustes. Se for preciso trocar uma peça, o técnico avisa antes e você decide.',
      },
      {
        question: 'Quanto tempo dura uma visita de manutenção?',
        answer: 'Depende do tipo de portão e do estado dele. Uma revisão preventiva costuma ser rápida, e o técnico informa a duração antes de começar.',
      },
      {
        question: 'Vocês fazem manutenção de portão de qualquer marca?',
        answer: 'Fazemos a manutenção de produtos de diversas marcas, como Intelbras, PPA, Garen e Positivo. Informe a marca e o modelo pelo WhatsApp.',
      },
    ],
    internalLink: {
      text: 'Seu portão está fazendo barulho, lento ou parando? Peça um diagnóstico gratuito pelo WhatsApp.',
      url: '/servicos/portao-automatico/manutencao/',
      linkText: 'Ver manutenção de portão eletrônico',
    },
    whatsappMessage: 'Vim do blog e quero agendar a manutenção do meu portão eletrônico',
    ctaFinal: {
      title: 'Quer agendar a manutenção do seu portão eletrônico?',
      text: 'Descreva o portão e o problema pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'portao-eletronico-nao-funciona-roteiro-antes-de-chamar-o-tecnico',
    slug: 'portao-eletronico-nao-funciona-roteiro-antes-de-chamar-o-tecnico',
    title: 'Portão Eletrônico Não Funciona? Roteiro Antes do Técnico',
    metaTitle: 'Portão Eletrônico Não Funciona? Roteiro Antes do Técnico',
    metaDescription: 'Portão eletrônico parou? Siga este roteiro de verificação segura antes de chamar o técnico e veja o que dá para arrumar sem risco.',
    h1: 'Portão eletrônico parou: o que verificar antes de chamar o técnico',
    category: 'Portão Eletrônico',
    readTime: '10 min de leitura',
    publishedDate: '2026-11-14',
    summary: 'Antes de chamar o técnico, faça cinco verificações seguras: energia, controle remoto, fotocélula, destravamento e obstáculos. Veja o roteiro passo a passo, a tabela de sintomas e causas, os sinais de perigo e o que informar ao técnico para agilizar o atendimento.',
    keywords: [
      'portão eletrônico não funciona',
      'portão eletrônico parou',
      'arrumar portão elétrico',
      'técnico de portão eletrônico',
      'portão eletrônico não abre',
      'portão eletrônico não fecha',
      'conserto de portão eletrônico',
    ],
    intro: 'Antes de chamar o técnico, faça cinco verificações seguras, nesta ordem: energia, controle remoto, fotocélula, destravamento do motor e obstáculos no caminho do portão. Em muitos casos o problema é simples, como disjuntor desligado, pilha fraca no controle, sensor sujo ou motor destravado, e se resolve em poucos minutos. Se nada funcionar, ou se houver barulho metálico forte, cheiro de queimado, disjuntor desarmando ou portão torto, pare e chame um técnico de portão eletrônico. Este roteiro vale para portões deslizantes, basculantes e pivotantes, de qualquer marca. Ele reúne o passo a passo, uma tabela de sintomas e causas, os sinais de perigo e a lista do que informar ao técnico para agilizar o atendimento em Curitiba e região. Lembre-se: nunca mexa em molas, na placa ou no motor aberto.',
    sections: [
      {
        h2: 'Resumo rápido: o roteiro em 1 minuto',
        content: (
          <div className="space-y-4">
            <p>Se você está com o portão parado agora, faça nesta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Energia:</strong> confira o disjuntor, a tomada, as luzes da central e o nobreak.</li>
              <li><strong className="text-white">Controle:</strong> teste a botoeira ou outro controle; se só o controle falha, troque a pilha.</li>
              <li><strong className="text-white">Fotocélula:</strong> limpe as duas lentes e retire qualquer coisa do feixe.</li>
              <li><strong className="text-white">Destravamento:</strong> veja se o motor não ficou destravado pela liberação manual.</li>
              <li><strong className="text-white">Caminho:</strong> retire pedras, folhas e objetos do trilho e da área de giro.</li>
            </ol>
            <p>Se o portão voltou a funcionar, observe nos próximos dias. Se nada resolveu, vá direto para a seção &ldquo;Quais problemas pedem um técnico na hora?&rdquo; e para o checklist do que informar ao técnico, mais abaixo.</p>
          </div>
        ),
      },
      {
        h2: 'Quais cuidados de segurança tomar antes de mexer no portão?',
        content: (
          <div className="space-y-4">
            <p>O portão eletrônico combina peso, movimento e eletricidade. Antes de qualquer verificação, siga este checklist:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Mantenha crianças e animais longe da área do portão.</li>
              <li>Nunca coloque a mão entre a folha, o trilho e o batente.</li>
              <li>Desligue o disjuntor do portão antes de mexer na fotocélula, no motor ou em qualquer fiação.</li>
              <li>Não abra a tampa da placa (central) nem toque em fios.</li>
              <li>Não force o portão enquanto o motor estiver engatado.</li>
              <li>Não mexa em molas ou contrapesos de portão basculante: elas guardam muita energia.</li>
              <li>Se o portão estiver pesado, torto ou fora do trilho, não tente levantá-lo sozinho.</li>
            </ul>
            <p>Em caso de dúvida em qualquer etapa, pare e peça ajuda. O custo de um acidente é muito maior que o de uma visita técnica.</p>
          </div>
        ),
      },
      {
        h2: 'Passo 1: o portão está recebendo energia?',
        content: (
          <div className="space-y-4">
            <p>A causa mais comum de portão parado é a falta de energia. Antes de suspeitar do motor, confira:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Disjuntor:</strong> o disjuntor do portão está ligado? Se estiver desarmado, ligue uma vez. Se desarmar de novo ao acionar o portão, pare.</li>
              <li><strong className="text-white">Tomada e plugue:</strong> quando o motor liga numa tomada, veja se o plugue está firme.</li>
              <li><strong className="text-white">Luzes da central e da sinaleira:</strong> estando apagadas, falta energia. Ligadas, mas sem funcionamento, o problema é outro.</li>
              <li><strong className="text-white">Queda de energia na casa:</strong> veja se a falta de luz atinge só o portão ou toda a casa.</li>
              <li><strong className="text-white">Nobreak ou bateria:</strong> se o portão tem nobreak, veja se está ligado, carregado e sem alarme sonoro.</li>
            </ul>
            <p>Em Curitiba e região, quedas de energia e descargas elétricas em dias de tempestade são uma causa frequente de problemas. Depois da volta da energia, alguns portões precisam de alguns segundos antes de voltar a responder. Veja <Link to="/blog/portao-eletronico-ficou-aberto-apos-queda-de-energia-como-operar-com-seguranca/" className="text-white underline hover:text-slate-300">portão eletrônico aberto após queda de energia</Link>.</p>
            <p><strong className="text-white">Atenção:</strong> se o disjuntor desarma toda vez que o portão é acionado, ou se há cheiro de queimado, isso indica problema elétrico. Deixe desligado e chame um técnico.</p>
          </div>
        ),
      },
      {
        h2: 'Passo 2: o problema é o controle remoto?',
        content: (
          <div className="space-y-4">
            <p>Muitas vezes o portão está bom e o defeito está só no controle. Faça este teste simples:</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Teste de diagnóstico</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Aperte o botão da <strong className="text-white">botoeira de parede</strong> (se houver) ou use <strong className="text-white">outro controle</strong>.</li>
              <li>Se a botoeira ou o outro controle aciona o portão, o motor e a central estão funcionando.</li>
              <li>Se só um controle falha, o problema está nele (pilha ou cadastro).</li>
              <li>Se nenhum controle funciona, mas a botoeira sim, suspeite do receptor.</li>
            </ul>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">O que fazer em cada caso</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Pilha fraca:</strong> troque por pilha nova e teste perto do portão. É a causa mais comum de alcance reduzido.</li>
              <li><strong className="text-white">Contatos sujos ou botão desgastado:</strong> limpe com cuidado e teste de novo.</li>
              <li><strong className="text-white">Controle descadastrado:</strong> pode ser preciso recadastrar na central. O procedimento varia conforme o modelo.</li>
              <li><strong className="text-white">Receptor com defeito ou interferência:</strong> costuma exigir um técnico.</li>
            </ul>
            <p>Veja o guia completo em <Link to="/blog/controle-remoto-portao-nao-funciona-bateria-codificacao-receptor/" className="text-white underline hover:text-slate-300">controle remoto do portão não funciona</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Passo 3: a fotocélula está impedindo o portão de fechar?',
        content: (
          <div className="space-y-4">
            <p>A fotocélula é o sensor de segurança que impede o portão de fechar sobre pessoas, animais ou veículos. Quando está suja, desalinhada ou com algo no caminho do feixe, o portão <strong className="text-white">não fecha</strong>, <strong className="text-white">fecha e volta</strong> ou <strong className="text-white">abre e não deixa fechar</strong>. A central entende que há um obstáculo.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white">Checklist da fotocélula</h3>
            <ul className="space-y-2 list-disc list-inside">
              <li>Desligue o disjuntor antes de mexer no aparelho.</li>
              <li>Limpe as duas lentes com pano macio e seco. Evite produtos químicos.</li>
              <li>Retire folhas, teias de aranha, plantas ou objetos que estejam no feixe.</li>
              <li>Confira se as duas peças continuam apontadas uma para a outra.</li>
              <li>Veja se não há fio solto, cano de água ou vegetação balançando na frente.</li>
              <li>Religue o disjuntor e teste o fechamento.</li>
            </ul>
            <p>Sol baixo, chuva forte e neblina também podem interferir em alguns modelos. Se o problema acontece só em certos horários, anote e informe ao técnico. Veja também <Link to="/blog/portao-eletronico-nao-abre-ou-nao-fecha/" className="text-white underline hover:text-slate-300">portão eletrônico não abre ou não fecha</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Passo 4: o motor está destravado?',
        content: (
          <div className="space-y-4">
            <p>Todo portão eletrônico tem um sistema de <strong className="text-white">liberação manual</strong>, para abrir o portão na falta de energia. Se o motor está destravado, você ouve o zumbido, mas o portão não se move, ou o portão se move livremente na mão.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Confira se a chave ou a alavanca de liberação ficou na posição &ldquo;manual&rdquo;.</li>
              <li>Reacople <strong className="text-white">somente conforme o manual do seu modelo</strong>, com o disjuntor desligado.</li>
              <li>Nunca force a alavanca nem use ferramentas improvisadas.</li>
              <li>Depois de reacoplar, mova o portão com cuidado até o ponto de engate e religue a energia.</li>
            </ul>
            <p>Se o portão não volta a engatar, ou se a alavanca não gira, não force: chame um técnico. Veja <Link to="/blog/portao-eletronico-ficou-aberto-apos-queda-de-energia-como-operar-com-seguranca/" className="text-white underline hover:text-slate-300">portão eletrônico aberto após queda de energia</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Passo 5: há algo no caminho do portão?',
        content: (
          <div className="space-y-4">
            <p>Confira o trilho, a cremalheira e a área de giro. Os bloqueios mais comuns são:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Pedras, terra, folhas e lixo no trilho.</li>
              <li>Objetos ou veículo parado no caminho.</li>
              <li>Raiz, vegetação ou grama invadindo a área.</li>
              <li>Portão torto, caído ou fora do trilho.</li>
              <li>Roldana travada, que impede o deslizamento.</li>
            </ul>
            <p>Retire o que estiver à vista, sem colocar a mão entre a folha e o batente. Se o portão estiver torto, fora do trilho ou travando no mesmo ponto, <strong className="text-white">não force</strong>: isso pode quebrar roldanas, engrenagem ou o próprio motor. Veja <Link to="/blog/portao-eletronico-trava-no-meio-do-caminho-causas/" className="text-white underline hover:text-slate-300">portão que trava no meio do caminho</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Tabela de sintomas: causa provável e o que fazer',
        content: (
          <div className="space-y-4">
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Sintoma</th>
                    <th className="text-left p-3 text-white font-bold">Causas prováveis</th>
                    <th className="text-left p-3 text-white font-bold">O que verificar</th>
                    <th className="text-left p-3 text-white font-bold">Resolve sozinho?</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Nada acontece ao apertar o controle</td><td className="p-3">Falta de energia, disjuntor desligado, central sem alimentação</td><td className="p-3">Disjuntor, tomada, luzes da central, nobreak</td><td className="p-3">Sim, se for só o disjuntor</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Só o controle falha</td><td className="p-3">Pilha fraca, controle descadastrado</td><td className="p-3">Trocar pilha, testar outro controle ou a botoeira</td><td className="p-3">Sim</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Motor zumbe e o portão não se move</td><td className="p-3">Motor destravado, engrenagem danificada</td><td className="p-3">Liberação manual, folga na cremalheira</td><td className="p-3">Só o reacoplamento</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão fecha e volta</td><td className="p-3">Fotocélula suja, desalinhada ou bloqueada</td><td className="p-3">Limpar lentes, retirar obstáculos, alinhar</td><td className="p-3">Sim, na limpeza e na retirada</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão para no meio do caminho</td><td className="p-3">Obstáculo, trilho sujo, roldana travada, ajuste do fim de curso</td><td className="p-3">Trilho, roldanas, ajuste de curso</td><td className="p-3">Só a limpeza do trilho</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Barulho metálico ou rangido</td><td className="p-3">Falta de lubrificação, roldana ou engrenagem gasta</td><td className="p-3">Peças móveis e fixações</td><td className="p-3">Não, avalie com técnico</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Disjuntor desarma ao acionar</td><td className="p-3">Curto, motor ou placa com defeito</td><td className="p-3">Nada: mantenha desligado</td><td className="p-3">Não</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Portão abre ou fecha sozinho</td><td className="p-3">Falha na placa, controle com botão preso, interferência</td><td className="p-3">Controles, receptor</td><td className="p-3">Não, chame técnico</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: 'Quais problemas pedem um técnico na hora?',
        content: (
          <div className="space-y-4">
            <p>Alguns sinais indicam risco de acidente ou de dano maior. Nesses casos, <strong className="text-white">não tente consertar</strong> e deixe o portão desligado até o atendimento.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Sinal</th>
                    <th className="text-left p-3 text-white font-bold">Por que é um alerta</th>
                    <th className="text-left p-3 text-white font-bold">O que fazer agora</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Cheiro de queimado, fumaça ou motor muito quente</td><td className="p-3">Risco de curto-circuito ou incêndio</td><td className="p-3">Desligue o disjuntor e chame um técnico</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Disjuntor que desarma ao acionar o portão</td><td className="p-3">Problema elétrico no motor, na placa ou na fiação</td><td className="p-3">Mantenha desligado e chame um técnico</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Barulho metálico forte, batidas ou rangido contínuo</td><td className="p-3">Peça quebrada ou desgaste avançado</td><td className="p-3">Pare de usar o portão automático e chame um técnico</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão torto, caído ou fora do trilho</td><td className="p-3">Risco de queda da folha</td><td className="p-3">Afaste pessoas e chame um técnico</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Molas ou contrapesos soltos ou rompidos (basculante)</td><td className="p-3">Risco de acidente grave</td><td className="p-3">Não toque, isole a área e chame um técnico</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portão que abre ou fecha sozinho</td><td className="p-3">Falha na central ou no receptor</td><td className="p-3">Desligue o disjuntor e chame um técnico</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Placa (central) queimada ou que não liga</td><td className="p-3">Dano eletrônico</td><td className="p-3">Não troque sozinho e chame um técnico</td></tr>
                </tbody>
              </table>
            </div>
            <p>Veja também <Link to="/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito/" className="text-white underline hover:text-slate-300">portão eletrônico faz barulho: ajuste ou defeito</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Dá para arrumar portão elétrico sozinho?',
        content: (
          <div className="space-y-4">
            <p>Algumas verificações simples são seguras. Outras envolvem risco de choque e de acidente. Use a tabela como guia:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Você pode fazer</th>
                    <th className="text-left p-3 text-white font-bold">Deixe com o técnico</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3">Ligar o disjuntor uma vez e conferir as luzes da central</td><td className="p-3">Abrir a placa, trocar fusíveis ou mexer em fios</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3">Trocar a pilha do controle remoto</td><td className="p-3">Cadastrar controles na central, se o manual não for claro</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3">Limpar as lentes da fotocélula</td><td className="p-3">Realinhar ou trocar a fotocélula e regular a sensibilidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3">Retirar objetos e sujeira do trilho</td><td className="p-3">Ajustar o fim de curso, a cremalheira e a engrenagem</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3">Reacoplar o motor conforme o manual</td><td className="p-3">Mexer em molas, contrapesos e dobradiças pesadas</td></tr>
                  <tr><td className="p-3">Observar e anotar os sintomas</td><td className="p-3">Trocar motor, placa ou receptor</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em resumo: limpeza, pilha e conferência visual são seguras; qualquer coisa que envolva a parte elétrica interna, molas ou o motor aberto pede um <Link to="/servicos/portao-automatico/manutencao/" className="text-white underline hover:text-slate-300">técnico de portão eletrônico</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que informar ao técnico para agilizar o atendimento?',
        content: (
          <div className="space-y-4">
            <p>Quanto mais claro for o relato, mais rápido sai o diagnóstico, e muitas vezes ele pode ser feito antes da visita, pelo WhatsApp. Reúna estas informações:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Tipo do portão:</strong> deslizante, basculante, pivotante ou seccionado.</li>
              <li><strong className="text-white">Marca e modelo do motor ou da central</strong>, se estiverem visíveis na etiqueta.</li>
              <li><strong className="text-white">O sintoma exato:</strong> não liga, zumbe, fecha e volta, para no meio, faz barulho.</li>
              <li><strong className="text-white">Desde quando:</strong> começou hoje, depois de chuva, de queda de energia ou de um impacto.</li>
              <li><strong className="text-white">O que você já testou:</strong> disjuntor, pilha, fotocélula, destravamento.</li>
              <li><strong className="text-white">Fotos e vídeo curto</strong> do portão, da central e do problema.</li>
              <li><strong className="text-white">Bairro ou cidade</strong> do atendimento.</li>
            </ul>
            <p>Se for preciso ir até o local, consulte a taxa de visita antes. A Intelsecsul faz o diagnóstico gratuito pelo WhatsApp e, depois dele, você pode solicitar um orçamento.</p>
          </div>
        ),
      },
      {
        h2: 'Como a manutenção evita que o portão pare de novo?',
        content: (
          <div className="space-y-4">
            <p>Portão que para por falta de lubrificação, trilho sujo, fotocélula desalinhada ou umidade na central costuma dar sinais antes de parar. Uma revisão preventiva encontra esses problemas no começo. Veja <Link to="/blog/manutencao-de-portao-eletronico-frequencia-e-o-que-inclui/" className="text-white underline hover:text-slate-300">com que frequência fazer a manutenção do portão eletrônico</Link> e <Link to="/blog/contrato-manutencao-ou-chamar-quando-quebra/" className="text-white underline hover:text-slate-300">contrato de manutenção ou chamar quando quebra</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como escolher um técnico de portão eletrônico?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Prefira quem faz o diagnóstico antes de trocar peças.</li>
              <li>Peça para saber o valor ou a taxa de visita antes da ida.</li>
              <li>Pergunte se há garantia por escrito sobre o serviço e as peças.</li>
              <li>Confirme se atende a marca e o modelo do seu motor.</li>
              <li>Peça um relatório do que foi verificado ou trocado.</li>
              <li>Desconfie de quem indica a troca da placa ou do motor sem testar antes.</li>
            </ul>
            <p>Fazemos a instalação e a manutenção de produtos de diversas marcas, como Intelbras, PPA, Garen e Positivo. Veja o <Link to="/servicos/portao-automatico/manutencao/" className="text-white underline hover:text-slate-300">conserto de portão eletrônico</Link> e a página de <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">portão eletrônico</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quanto custa o conserto de um portão eletrônico?',
        content: (
          <div className="space-y-4">
            <p>O valor varia conforme o defeito, o tipo e o estado do portão, as peças necessárias e a distância até o local. Defeitos simples, como ajuste, limpeza e troca de pilha, custam menos que trocas de placa, motor ou ferragens. Por isso o diagnóstico vem antes do orçamento. Envie as fotos e o relato pelo WhatsApp e, depois do diagnóstico, solicite um orçamento.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O que faço primeiro quando o portão eletrônico para de funcionar?',
        answer: 'Confira a energia (disjuntor e luzes da central), teste a botoeira ou outro controle, limpe a fotocélula, veja se o motor não está destravado e retire obstáculos do trilho. Se nada resolver, chame um técnico.',
      },
      {
        question: 'Por que o portão eletrônico fecha e volta?',
        answer: 'Em geral, o sensor de segurança (fotocélula) está sujo, desalinhado ou bloqueado, ou há um obstáculo no caminho. Limpe as lentes, confira o alinhamento e retire o que estiver no feixe.',
      },
      {
        question: 'O motor liga, mas o portão não se move. O que pode ser?',
        answer: 'O motor pode estar destravado pelo sistema manual, ou a engrenagem ou a cremalheira podem estar danificadas. Reacople conforme o manual, com a energia desligada. Se persistir, chame um técnico.',
      },
      {
        question: 'O disjuntor desarma quando aciono o portão. O que fazer?',
        answer: 'Deixe o disjuntor desligado e chame um técnico. Isso indica problema elétrico no motor, na placa ou na fiação, e religar repetidamente pode piorar o dano.',
      },
      {
        question: 'Posso trocar a placa do portão sozinho?',
        answer: 'Não recomendamos. A placa trabalha com tensão elétrica e precisa ser compatível com o motor e configurada corretamente.',
      },
      {
        question: 'Vocês atendem em toda a Região Metropolitana?',
        answer: 'Sim. Atendemos Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul.',
      },
    ],
    internalLink: {
      text: 'Fez as verificações e o portão continua parado? Descreva o problema pelo WhatsApp.',
      url: '/servicos/portao-automatico/manutencao/',
      linkText: 'Ver conserto de portão eletrônico',
    },
    whatsappMessage: 'Vim do blog e meu portão eletrônico parou de funcionar',
    ctaFinal: {
      title: 'O portão continua parado?',
      text: 'Descreva o que acontece pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'motor-para-portao-eletronico-como-escolher',
    slug: 'motor-para-portao-eletronico-como-escolher',
    title: 'Motor para Portão Eletrônico: Como Escolher o Ideal',
    metaTitle: 'Motor para Portão Eletrônico: Como Escolher o Ideal',
    metaDescription: 'Como escolher o motor para portão eletrônico: tipo de portão, peso, uso, central, segurança e marcas como Rossi, Garen, PPA e Peccinin.',
    h1: 'Qual motor escolher para o seu portão eletrônico?',
    category: 'Portão Eletrônico',
    readTime: '11 min de leitura',
    publishedDate: '2026-11-15',
    summary: 'Para escolher o motor do portão eletrônico, defina o tipo de portão, o peso, o tamanho e a frequência de uso; depois avalie central, segurança e disponibilidade de peças. Veja tabelas por tipo de portão, o checklist do que informar ao instalador e como pensar na escolha entre marcas.',
    keywords: [
      'motor para portão eletrônico',
      'motores para portão eletrônico',
      'motor de portão',
      'escolher motor de portão',
      'motor para portão deslizante',
      'motor para portão basculante',
      'motor portão Rossi',
      'motor portão Garen',
      'motor portão PPA',
      'motor portão Peccinin',
    ],
    intro: 'Para escolher o motor de um portão eletrônico, defina primeiro o tipo de portão (deslizante, basculante, pivotante ou seccionado), o peso e o tamanho da folha e quantas vezes por dia ele será usado. Só depois compare capacidade do motor, central, recursos de segurança e disponibilidade de peças e assistência. A marca importa menos do que o dimensionamento: um motor fraco para o peso do portão esquenta e desgasta cedo, e um motor de tipo errado nem funciona direito. Este guia mostra qual motor serve para cada tipo de portão, o que avaliar antes de decidir, quais recursos de segurança exigir, como pensar na escolha entre marcas como Rossi, Garen, PPA e Peccinin e quais perguntas fazer ao instalador. Em Curitiba e região, vale ainda considerar a proteção do motor e da central contra umidade e quedas de energia.',
    sections: [
      {
        h2: 'Resumo rápido: os 6 dados que definem o motor certo',
        content: (
          <div className="space-y-4">
            <p>Antes de pedir indicação ou comparar modelos, reúna estas informações:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li><strong className="text-white">Tipo de portão:</strong> deslizante, basculante, pivotante ou seccionado.</li>
              <li><strong className="text-white">Peso da folha</strong> e <strong className="text-white">dimensões</strong> (largura e altura).</li>
              <li><strong className="text-white">Frequência de uso:</strong> quantas vezes por dia o portão abre e fecha.</li>
              <li><strong className="text-white">Estado da estrutura:</strong> trilho, roldanas, dobradiças, molas.</li>
              <li><strong className="text-white">Local da instalação:</strong> exposição à chuva, poeira, espaço lateral disponível.</li>
              <li><strong className="text-white">Recursos desejados:</strong> fotocélula, bateria ou nobreak, acionamento pelo celular, integração com interfone.</li>
            </ol>
            <p>Com esses seis dados, o instalador consegue indicar o motor com segurança. Sem eles, qualquer indicação é palpite.</p>
          </div>
        ),
      },
      {
        h2: 'Qual motor serve para cada tipo de portão?',
        content: (
          <div className="space-y-4">
            <p>Cada tipo de portão pede um tipo de motor, e a escolha errada é a causa mais comum de problemas depois da instalação.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tipo de portão</th>
                    <th className="text-left p-3 text-white font-bold">Como se move</th>
                    <th className="text-left p-3 text-white font-bold">Motor mais usado</th>
                    <th className="text-left p-3 text-white font-bold">Pontos de atenção</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Deslizante</td><td className="p-3">Corre sobre trilho, para o lado</td><td className="p-3">Motor com cremalheira, ao lado da folha</td><td className="p-3">Trilho limpo e alinhado, espaço lateral livre, roldanas em bom estado</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Basculante</td><td className="p-3">Sobe em bloco, de uma vez</td><td className="p-3">Motor próprio para basculante, com braço ou trilho</td><td className="p-3">Equilíbrio das molas ou contrapesos, estado das articulações</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Pivotante</td><td className="p-3">Abre como porta, de uma ou duas folhas</td><td className="p-3">Braço articulado, pistão ou motor de eixo</td><td className="p-3">Dobradiças firmes, espaço de giro, folhas bem alinhadas</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Seccionado</td><td className="p-3">Sobe em painéis pelos trilhos do teto</td><td className="p-3">Motor de teto, próprio para portão seccionado</td><td className="p-3">Molas de torção, painéis e trilhos do teto</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">Portão deslizante</h3>
            <p>É o mais usado em entradas largas e de uso frequente. O motor fica ao lado do portão e puxa a folha por uma cremalheira. Funciona bem quando o trilho está limpo e as roldanas giram livres. Em Curitiba, a chuva leva terra e folhas para o trilho, e isso pesa no desgaste do conjunto.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Portão basculante</h3>
            <p>Sobe em bloco e depende do bom equilíbrio por molas ou contrapesos. O motor ajuda o movimento, mas não corrige um portão desequilibrado. Se o equilíbrio estiver ruim, o motor sofre e o risco de acidente aumenta. Ajuste de molas deve ficar sempre com o técnico.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Portão pivotante</h3>
            <p>Abre como uma porta, com uma ou duas folhas. A escolha entre braço articulado, pistão ou motor de eixo depende do espaço disponível, do peso das folhas e do tipo de pilar. Folhas grandes e pesadas pedem avaliação cuidadosa das dobradiças antes de automatizar.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Portão seccionado</h3>
            <p>Sobe em painéis, pelos trilhos do teto. O motor é próprio para esse movimento e trabalha junto com as molas de torção. É comum em garagens de condomínios e de residências mais modernas.</p>
          </div>
        ),
      },
      {
        h2: 'O que avaliar antes de escolher o motor?',
        content: (
          <div className="space-y-4">
            <p>Use esta lista como checklist de decisão:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Peso e tamanho da folha:</strong> informe sempre ao instalador. É o dado mais importante para o dimensionamento, e cada motor suporta um limite de peso e de tamanho.</li>
              <li><strong className="text-white">Frequência de uso:</strong> motores de uso residencial não são feitos para o fluxo de um condomínio ou de uma empresa. Informe quantas vezes o portão abre por dia e em quais horários há mais movimento.</li>
              <li><strong className="text-white">Estado da estrutura:</strong> motor não corrige portão torto, trilho desalinhado ou roldana travada. Se o portão já está pesado de abrir à mão, resolva isso antes de automatizar.</li>
              <li><strong className="text-white">Local da instalação:</strong> umidade, poeira e exposição à chuva pedem atenção à proteção do motor e da central.</li>
              <li><strong className="text-white">Energia elétrica:</strong> tomada ou ponto elétrico adequado, com aterramento, reduz o risco de queima por surtos.</li>
              <li><strong className="text-white">Velocidade:</strong> portões mais rápidos pedem mais cuidado com segurança onde passam pessoas e crianças.</li>
              <li><strong className="text-white">Espaço disponível:</strong> o motor precisa de espaço lateral, de teto ou de giro, conforme o tipo.</li>
              <li><strong className="text-white">Quem vai usar:</strong> idosos, crianças e visitantes pedem recursos de segurança mais conservadores.</li>
            </ul>
            <p>Veja como o uso errado afeta o motor em <Link to="/blog/portao-eletronico-faz-barulho-ajuste-ou-defeito/" className="text-white underline hover:text-slate-300">portão eletrônico faz barulho: ajuste ou defeito</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Uso residencial ou intenso: qual a diferença para o motor?',
        content: (
          <div className="space-y-4">
            <p>Dois portões do mesmo tamanho podem exigir motores diferentes, porque o desgaste depende do número de ciclos (abrir e fechar) por dia.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil de uso</th>
                    <th className="text-left p-3 text-white font-bold">Exemplos</th>
                    <th className="text-left p-3 text-white font-bold">O que priorizar na escolha</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Residencial leve</td><td className="p-3">Casa com poucas aberturas por dia</td><td className="p-3">Motor residencial bem dimensionado, central confiável, fotocélula</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Residencial intenso</td><td className="p-3">Garagem muito usada, família numerosa</td><td className="p-3">Motor com folga de capacidade e boa dissipação de calor</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Comercial</td><td className="p-3">Comércio, estacionamento pequeno, clínica</td><td className="p-3">Motor de uso mais frequente, proteção contra umidade e poeira</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Condomínio ou empresa</td><td className="p-3">Portaria, fábrica, estacionamento</td><td className="p-3">Motor para uso intenso, nobreak, integração com controle de acesso</td></tr>
                </tbody>
              </table>
            </div>
            <p>Informe sempre o número aproximado de aberturas por dia e os horários de pico. Um motor residencial em uso de condomínio costuma esquentar, perder desempenho e falhar cedo.</p>
          </div>
        ),
      },
      {
        h2: 'Que recursos de segurança o motor e a central devem ter?',
        content: (
          <div className="space-y-4">
            <p>O portão pesa e se move, e a segurança precisa estar no projeto desde o início. Exija estes recursos:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Fotocélula:</strong> impede que o portão feche sobre pessoas, animais ou veículos.</li>
              <li><strong className="text-white">Reversão ao encontrar obstáculo:</strong> o portão para ou volta quando algo o impede de se mover, com sensibilidade ajustável.</li>
              <li><strong className="text-white">Fim de curso:</strong> faz o portão parar no ponto certo, na abertura e no fechamento.</li>
              <li><strong className="text-white">Destravamento manual:</strong> permite abrir o portão na falta de energia.</li>
              <li><strong className="text-white">Sinaleira (luz de aviso):</strong> avisa que o portão está se movendo, útil em garagens com circulação de pessoas.</li>
              <li><strong className="text-white">Botoeira de parede:</strong> acionamento interno prático e independente do controle remoto.</li>
              <li><strong className="text-white">Nobreak ou bateria:</strong> se for importante operar o portão sem energia, como em condomínios e empresas.</li>
            </ul>
            <p>Depois da instalação, todos esses recursos devem ser <strong className="text-white">testados</strong> pelo instalador na sua frente, especialmente a reversão e o destravamento. Veja como usar o destravamento com segurança em <Link to="/blog/portao-eletronico-ficou-aberto-apos-queda-de-energia-como-operar-com-seguranca/" className="text-white underline hover:text-slate-300">portão eletrônico aberto após queda de energia</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Rossi, Garen, PPA ou Peccinin: qual marca escolher?',
        content: (
          <div className="space-y-4">
            <p>Rossi, Garen, PPA e Peccinin são marcas conhecidas no mercado brasileiro de automação de portões. Qualquer uma pode funcionar bem quando o motor é bem dimensionado e bem instalado, e qualquer uma pode dar problema quando é mal indicada para o portão. A pergunta mais útil é qual linha serve para o seu caso. Pesam na decisão:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">A linha certa para o seu tipo de portão e o seu peso</strong>, e não só o nome da marca.</li>
              <li><strong className="text-white">A disponibilidade de peças, controles e placas</strong> na sua região.</li>
              <li><strong className="text-white">Quem vai fazer a instalação e a manutenção</strong> depois.</li>
              <li><strong className="text-white">O histórico do modelo:</strong> há quanto tempo está no mercado e como se comporta no uso real.</li>
              <li><strong className="text-white">A garantia oferecida</strong> e como ela funciona.</li>
              <li><strong className="text-white">A compatibilidade da central</strong> com os controles, o interfone e os acessórios que você já tem.</li>
            </ul>
            <p>A Intelsecsul faz a instalação e a manutenção de produtos de diversas marcas. Não somos revendedora nem assistência autorizada de nenhuma delas, e por isso indicamos o motor pelo que serve ao seu portão.</p>
          </div>
        ),
      },
      {
        h2: 'Kit completo ou só o motor?',
        content: (
          <div className="space-y-4">
            <p>Comparar apenas o motor leva a conclusões erradas, porque cada kit traz itens diferentes. Confira o que está incluso:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Motor e central (placa de comando).</li>
              <li>Receptor e controles remotos (quantos vêm no kit).</li>
              <li>Fotocélula.</li>
              <li>Cremalheira ou trilho, quando aplicável ao tipo de portão.</li>
              <li>Suportes e acessórios de fixação.</li>
              <li>Sinaleira e botoeira, se estiverem previstos.</li>
              <li>Instalação elétrica e aterramento, quando necessários.</li>
            </ul>
            <p>Peça sempre a <strong className="text-white">lista completa do que será instalado</strong>, com marca, modelo e quantidade de cada item. Assim você compara propostas de forma justa.</p>
          </div>
        ),
      },
      {
        h2: 'Acionamento pelo celular e integração com o interfone: dá para ter?',
        content: (
          <div className="space-y-4">
            <p>Depende do modelo da central. Alguns sistemas permitem acionamento pelo celular com um módulo próprio, que se conecta à internet do local. Também é possível integrar o portão ao interfone ou ao videoporteiro, para abrir pelo aparelho interno. Se esses recursos forem importantes, informe ao instalador <strong className="text-white">antes</strong> da escolha, porque nem toda central aceita os mesmos acessórios. Veja interfone com câmera ou videoporteiro.</p>
          </div>
        ),
      },
      {
        h2: 'O que muda em Curitiba e região?',
        content: (
          <div className="space-y-4">
            <p>O clima local tem efeito direto sobre o motor e a central. Chuva frequente, umidade alta e variação de temperatura favorecem a oxidação em conectores e placas. Quedas de energia e descargas elétricas em tempestades danificam a eletrônica. Por isso, vale:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Escolher instalação com bom <strong className="text-white">aterramento</strong> e proteção contra surtos.</li>
              <li>Cuidar da <strong className="text-white">vedação</strong> da caixa da central e das emendas.</li>
              <li>Considerar <strong className="text-white">nobreak ou bateria</strong> para não ficar sem o portão na falta de energia.</li>
              <li>Planejar <strong className="text-white">revisões periódicas</strong>, a cada 3 a 6 meses. Veja <Link to="/blog/manutencao-de-portao-eletronico-frequencia-e-o-que-inclui/" className="text-white underline hover:text-slate-300">manutenção de portão eletrônico: frequência e o que inclui</Link>.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Vale trocar o motor ou consertar o atual?',
        content: (
          <div className="space-y-4">
            <p>Se o motor já existe e está com defeito, o conserto às vezes compensa e outras vezes a troca é mais vantajosa. O diagnóstico indica o caminho.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Situação</th>
                    <th className="text-left p-3 text-white font-bold">Em geral compensa</th>
                    <th className="text-left p-3 text-white font-bold">Pontos a considerar</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Defeito simples (ajuste, fim de curso, controle)</td><td className="p-3">Consertar</td><td className="p-3">Resolve rápido, preserva o motor</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Placa ou receptor queimado por surto</td><td className="p-3">Consertar ou trocar a peça</td><td className="p-3">Verifique se a peça existe para o modelo</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Motor antigo, esquentando com frequência</td><td className="p-3">Avaliar a troca</td><td className="p-3">Desgaste interno e perda de eficiência</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Peças difíceis de encontrar</td><td className="p-3">Avaliar a troca</td><td className="p-3">Risco de ficar sem reposição</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Motor fraco para o peso do portão</td><td className="p-3">Trocar por um mais adequado</td><td className="p-3">Consertar não resolve o dimensionamento</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Portão com estrutura ruim</td><td className="p-3">Corrigir a estrutura antes</td><td className="p-3">Motor novo não conserta portão torto</td></tr>
                </tbody>
              </table>
            </div>
            <p>Veja a página de <Link to="/servicos/portao-automatico/manutencao/" className="text-white underline hover:text-slate-300">conserto de portão eletrônico</Link> e o roteiro <Link to="/blog/portao-eletronico-nao-funciona-roteiro-antes-de-chamar-o-tecnico/" className="text-white underline hover:text-slate-300">portão eletrônico não funciona? O que verificar antes do técnico</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar na escolha do motor?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Escolher pelo <strong className="text-white">menor valor</strong> sem conferir o que o kit inclui.</li>
              <li><strong className="text-white">Não informar o peso</strong> e o tamanho reais do portão.</li>
              <li>Automatizar um portão <strong className="text-white">torto, pesado ou com trilho ruim</strong>.</li>
              <li>Usar motor <strong className="text-white">residencial</strong> em uso de condomínio ou empresa.</li>
              <li>Ignorar a <strong className="text-white">fotocélula</strong> e o <strong className="text-white">destravamento manual</strong>.</li>
              <li><strong className="text-white">Não prever</strong> aterramento e proteção contra surtos.</li>
              <li>Não combinar <strong className="text-white">quem faz a manutenção</strong> depois da instalação.</li>
              <li>Aceitar instalação <strong className="text-white">sem teste</strong> dos recursos de segurança.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais perguntas fazer ao instalador?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Para qual peso de portão esse motor está dimensionado, e com que folga?</li>
              <li>O kit inclui fotocélula, destravamento manual e quantos controles?</li>
              <li>O motor foi pensado para o fluxo de uso do meu portão?</li>
              <li>Há peças de reposição, placas e controles disponíveis na região?</li>
              <li>Existe garantia por escrito, e quem faz a manutenção depois?</li>
              <li>A central aceita acionamento pelo celular e integração com o interfone?</li>
              <li>Os recursos de segurança serão testados na minha frente?</li>
            </ul>
            <p>Para escolher com apoio técnico, veja o serviço de <Link to="/servicos/portao-automatico/motor/" className="text-white underline hover:text-slate-300">motor para portão eletrônico</Link> e a página de <Link to="/servicos/portao-automatico/" className="text-white underline hover:text-slate-300">portão eletrônico</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quanto custa o motor para portão eletrônico?',
        content: (
          <div className="space-y-4">
            <p>O valor varia conforme o tipo de motor, a capacidade, a marca, o que o kit inclui, o estado do portão e a complexidade da instalação. Por isso é importante informar peso, tamanho e uso antes. Envie fotos e medidas pelo WhatsApp e receba um diagnóstico gratuito. Se for preciso ir até o local, consulte a taxa de visita. Depois do diagnóstico, você pode solicitar um orçamento.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Qual motor é o melhor para portão eletrônico?',
        answer: 'Não existe um melhor para todos os casos. O melhor motor é o dimensionado para o tipo, o peso e o uso do seu portão, com central e recursos de segurança adequados.',
      },
      {
        question: 'Posso usar o mesmo motor em portão deslizante e basculante?',
        answer: 'Em geral não. Cada tipo de portão tem motor próprio para o seu movimento, com mecânica e fixação diferentes.',
      },
      {
        question: 'Motor mais potente é sempre melhor?',
        answer: 'Não. Capacidade demais ou de menos causa problemas. O que importa é o dimensionamento correto, com folga para o peso e o uso do portão.',
      },
      {
        question: 'Preciso trocar o motor para ter acionamento pelo celular?',
        answer: 'Depende do modelo da central. Alguns sistemas permitem acionamento pelo celular com um módulo próprio. Informe sua necessidade pelo WhatsApp.',
      },
      {
        question: 'Quanto tempo dura um motor de portão eletrônico?',
        answer: 'Depende da qualidade, do dimensionamento, do uso e da manutenção. Motores bem dimensionados e revisados periodicamente duram muito mais do que os usados no limite e sem cuidado.',
      },
      {
        question: 'Vocês instalam motor de qual marca?',
        answer: 'Fazemos a instalação e a manutenção de produtos de diversas marcas, como Rossi, Garen, PPA e Peccinin. Informe a marca ou peça uma indicação pelo WhatsApp.',
      },
    ],
    internalLink: {
      text: 'Quer ajuda para escolher o motor do seu portão? Envie fotos e medidas pelo WhatsApp.',
      url: '/servicos/portao-automatico/motor/',
      linkText: 'Ver motor para portão eletrônico',
    },
    whatsappMessage: 'Vim do blog e preciso escolher um motor para o meu portão eletrônico',
    ctaFinal: {
      title: 'Precisa de motor para o seu portão?',
      text: 'Envie fotos e medidas pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'alarme-residencial-guia-completo-para-escolher',
    slug: 'alarme-residencial-guia-completo-para-escolher',
    title: 'Alarme Residencial: Guia Completo para Escolher o Seu',
    metaTitle: 'Alarme Residencial: Guia Completo para Escolher o Seu',
    metaDescription: 'Alarme residencial: veja como funciona, os tipos de sensor, com ou sem fio e o que avaliar antes de instalar para proteger sua casa em Curitiba.',
    h1: 'Como escolher um alarme residencial adequado à sua casa',
    category: 'Alarmes',
    readTime: '10 min de leitura',
    publishedDate: '2026-11-15',
    summary: 'Entenda como funciona um alarme residencial, compare sensores, central e instalação com ou sem fio, veja o que influencia o valor e quando chamar um técnico.',
    keywords: [
      'alarme residencial',
      'sistema de alarme para casa',
      'alarme para apartamento',
      'sensor de presença',
      'sensores para alarme',
      'central de alarme',
      'alarme sem fio',
      'alarme com fio',
      'instalação de alarmes residenciais',
    ],
    intro: 'Um alarme residencial adequado combina uma central compatível com o imóvel, sensores posicionados conforme os acessos, uma sirene e uma forma de armar e desarmar que os moradores usem todos os dias. Para escolher, avalie os pontos de entrada, a rotina da casa, a presença de animais, a infraestrutura disponível e se prefere sensores com fio ou sem fio. Um projeto bem pensado reduz áreas sem cobertura e disparos indesejados. Este guia explica como o sistema funciona, quais são os tipos de sensor, o que influencia o valor da instalação e quais sinais justificam chamar um técnico. A Intelsecsul instala e mantém sistemas de alarme em Curitiba e região, e o diagnóstico inicial pode ser solicitado pelo WhatsApp. O acompanhamento por central de monitoramento é um serviço de terceiros, que a empresa não oferece.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Liste portas, janelas e áreas de passagem que precisam de proteção.</li>
              <li>Considere rotina, animais, usuários e facilidade de armar e desarmar o sistema.</li>
              <li>Compare sensores, central, comunicação e bateria de reserva.</li>
              <li>Não escolha apenas pelo número de sensores: posição e compatibilidade importam.</li>
              <li>Se houver falha, não abra a central: registre o sintoma e chame um técnico.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como funciona um alarme residencial?',
        content: (
          <div className="space-y-4">
            <p>O sistema tem uma central, que recebe os sinais dos sensores e decide o que fazer. Com o alarme armado, quando um sensor detecta abertura ou movimento, a central aciona a sirene e, nos modelos conectados, pode enviar um aviso ao aplicativo. Os componentes principais são:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Central:</strong> o &ldquo;cérebro&rdquo; do sistema, que recebe os sinais, processa e comanda a sirene.</li>
              <li><strong className="text-white">Sensores:</strong> detectam a abertura de portas e janelas ou o movimento nos ambientes.</li>
              <li><strong className="text-white">Sirene:</strong> emite o alerta sonoro, interna e/ou externa, para avisar quem está no local e dissuadir.</li>
              <li><strong className="text-white">Teclado, controle remoto ou aplicativo:</strong> servem para armar e desarmar, conforme o modelo.</li>
              <li><strong className="text-white">Bateria de reserva:</strong> mantém o sistema funcionando durante quedas de energia, por um tempo que varia conforme o modelo e o estado da bateria.</li>
            </ul>
            <p>Os recursos variam por fabricante e modelo, por isso confirme a compatibilidade entre central e sensores antes de definir a compra.</p>
          </div>
        ),
      },
      {
        h2: 'O que avaliar antes de escolher um alarme residencial?',
        content: (
          <div className="space-y-4">
            <p>O primeiro passo é pensar no uso real do imóvel. Uma casa térrea com acessos laterais, um sobrado e um apartamento têm pontos de entrada e circulação diferentes. Observe as portas externas, as janelas acessíveis, o acesso à garagem e as passagens entre ambientes. Nem todo espaço precisa do mesmo tipo de sensor.</p>
            <p>Faça um levantamento simples, sem desmontar nada:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Desenhe os cômodos e marque portas e janelas externas.</li>
              <li>Identifique os acessos usados diariamente, como garagem e porta dos fundos.</li>
              <li>Anote os horários em que a casa fica vazia e quem precisa operar o alarme.</li>
              <li>Registre a presença de animais e de correntes de ar ou sol direto nos ambientes.</li>
            </ul>
            <p>Pense também nos moradores: se armar o sistema for confuso, ele tende a ser usado de forma irregular. Para comparar com outros recursos, veja o <Link to="/blog/como-escolher-sistema-de-seguranca/" className="text-white underline hover:text-slate-300">guia para escolher um sistema de segurança</Link>, sem tratar o alarme como substituto de fechaduras, iluminação ou bons hábitos.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério</th>
                    <th className="text-left p-3 text-white font-bold">O que observar</th>
                    <th className="text-left p-3 text-white font-bold">Por que importa</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acessos</td><td className="p-3">Portas, janelas e garagem</td><td className="p-3">Orienta onde a detecção é necessária</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Rotina</td><td className="p-3">Horários e circulação dos moradores</td><td className="p-3">Ajuda a escolher os modos de ativação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Animais</td><td className="p-3">Porte e locais de passagem</td><td className="p-3">Influencia o tipo e a posição dos sensores</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Infraestrutura</td><td className="p-3">Paredes, conduítes e energia</td><td className="p-3">Afeta a escolha entre solução com fio ou sem fio</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: 'Quais sensores um alarme residencial pode ter?',
        content: (
          <div className="space-y-4">
            <p>O sensor deve corresponder ao evento que o sistema precisa identificar. Um não substitui automaticamente o outro: em muitos projetos, a combinação é definida pelo desenho do imóvel e pela rotina da casa.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tipo de sensor</th>
                    <th className="text-left p-3 text-white font-bold">O que detecta</th>
                    <th className="text-left p-3 text-white font-bold">Onde costuma ser usado</th>
                    <th className="text-left p-3 text-white font-bold">Ponto de atenção</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Abertura (magnético)</td><td className="p-3">Abertura de porta ou janela</td><td className="p-3">Portas e janelas externas</td><td className="p-3">Alinhamento das duas partes e fixação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Presença (infravermelho)</td><td className="p-3">Movimento no ambiente, pela variação de calor</td><td className="p-3">Sala, corredor e áreas de circulação</td><td className="p-3">Posição, sol direto e ventilação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Presença com imunidade a animais</td><td className="p-3">Movimento, ignorando animais de pequeno e médio porte, conforme o modelo</td><td className="p-3">Casas com pets</td><td className="p-3">Não é infalível: depende de porte, altura e posição</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Externo</td><td className="p-3">Movimento em áreas abertas</td><td className="p-3">Varanda, garagem e jardim</td><td className="p-3">Proteção contra chuva e posicionamento</td></tr>
                </tbody>
              </table>
            </div>
            <p>A posição é tão importante quanto o tipo. Um sensor mal direcionado, obstruído por móveis ou instalado em local inadequado pode deixar uma área descoberta ou provocar disparos indesejados. Não reposicione componentes nem altere configurações internas sem orientação.</p>
            <p>Um alarme disparando sem motivo aparente pode estar ligado a sensor, posicionamento, ambiente, alimentação ou configuração. Anote quando ocorre e quais zonas são indicadas. Veja as orientações gerais sobre <Link to="/blog/alarme-disparando-sozinho-causas-reduzir-falsos-alarmes/" className="text-white underline hover:text-slate-300">causas de disparos falsos de alarme</Link>, mas deixe os ajustes técnicos para um profissional.</p>
          </div>
        ),
      },
      {
        h2: 'Alarme com fio ou sem fio: qual faz sentido?',
        content: (
          <div className="space-y-4">
            <p>A escolha depende da obra, da infraestrutura e das características do imóvel. Soluções com fio fazem sentido quando há caminhos adequados para o cabeamento ou durante uma reforma. Sistemas sem fio evitam parte da passagem de cabos, mas dependem da compatibilidade dos componentes, da comunicação entre eles e do acompanhamento das baterias. Não existe uma opção universalmente superior.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Aspecto</th>
                    <th className="text-left p-3 text-white font-bold">Com fio</th>
                    <th className="text-left p-3 text-white font-bold">Sem fio</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Exige planejar caminhos para cabos</td><td className="p-3">Reduz a necessidade de cabeamento entre sensores</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Imóvel pronto</td><td className="p-3">Pode exigir intervenções para passar fios</td><td className="p-3">Pode ser conveniente quando não há infraestrutura</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Verificar conexões e estado do sistema</td><td className="p-3">Considerar também a condição das baterias</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em Curitiba e região, chuva e umidade frequentes e oscilações ou quedas de energia são pontos práticos a discutir no projeto, especialmente em áreas expostas e na alimentação dos equipamentos. Pergunte como o sistema sinaliza falhas de energia ou bateria e qual manutenção o fabricante recomenda.</p>
            <p>A <Link to="/servicos/instalacao-de-alarmes/" className="text-white underline hover:text-slate-300">instalação de alarmes</Link> é a página geral do serviço, e para uma residência você encontra os detalhes de <Link to="/servicos/instalacao-de-alarmes/residencial/" className="text-white underline hover:text-slate-300">instalação de alarmes residenciais</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Casa ou apartamento: o que muda na escolha?',
        content: (
          <div className="space-y-4">
            <p>Em casas, o projeto costuma considerar portas, janelas, garagem e áreas externas, combinando sensores de abertura e de presença. Em apartamentos, o foco costuma ser a porta de entrada, a varanda e os ambientes de maior circulação, respeitando as regras do condomínio. Em sobrados, vale decidir se o andar de cima ficará protegido à noite, o que depende de a central permitir armar por setores.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li><strong className="text-white">Armar por setores (modo parcial):</strong> protege uma parte do imóvel enquanto os moradores circulam em outra.</li>
              <li><strong className="text-white">Perímetro externo:</strong> a <Link to="/servicos/cerca-eletrica/residencial/" className="text-white underline hover:text-slate-300">cerca elétrica residencial</Link> pode complementar o alarme nos muros.</li>
              <li><strong className="text-white">Imagens:</strong> muitos imóveis combinam alarme e <Link to="/servicos/cameras-de-seguranca/" className="text-white underline hover:text-slate-300">câmeras de segurança</Link>, pois o alarme avisa e a câmera registra.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'O alarme avisa no celular? E quem responde ao aviso?',
        content: (
          <div className="space-y-4">
            <p>Nos modelos conectados, o aplicativo pode mostrar o estado do sistema e enviar avisos, conforme o equipamento e a conexão com a internet. O aviso chega para você ou para a pessoa que você indicar, e quem decide o que fazer é o próprio cliente. Isso não equivale a monitoramento profissional por central, serviço contratado de terceiros. A Intelsecsul instala e mantém o equipamento, sem oferecer monitoramento.</p>
          </div>
        ),
      },
      {
        h2: 'O que influencia o valor da instalação de um alarme residencial?',
        content: (
          <div className="space-y-4">
            <p>O valor varia conforme o projeto. Os principais fatores são:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Quantidade de sensores e de ambientes a proteger.</li>
              <li>Tipo de solução, com fio ou sem fio.</li>
              <li>Recursos da central, como aplicativo e armação por setores.</li>
              <li>Marca e modelo dos equipamentos.</li>
              <li>Infraestrutura existente e complexidade do acesso para instalar.</li>
            </ul>
            <p>Para comparar propostas, use esta lista:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>O escopo indica áreas e acessos considerados?</li>
              <li>Os equipamentos são compatíveis entre si?</li>
              <li>A proposta explica alimentação, comunicação e avisos de falha?</li>
              <li>A orientação de uso e manutenção está prevista?</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como planejar a instalação passo a passo?',
        content: (
          <div className="space-y-4">
            <p>Este percurso ajuda a organizar a conversa com o profissional:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Faça um croqui simples e marque os acessos externos e os ambientes de circulação.</li>
              <li>Explique quem mora no local, os horários de uso e a presença de animais.</li>
              <li>Defina quais áreas devem ser protegidas com a casa vazia e quais com alguém dentro.</li>
              <li>Peça a avaliação de posicionamento, compatibilidade da central e infraestrutura de energia e comunicação.</li>
              <li>Confirme como serão demonstrados os modos de armar, desarmar e identificar avisos.</li>
              <li>Guarde as orientações de uso e combine como solicitar manutenção se surgir uma falha.</li>
            </ol>
          </div>
        ),
      },
      {
        h2: 'O que fazer quando o alarme não arma ou apresenta falha?',
        content: (
          <div className="space-y-4">
            <p>Primeiro, observe o aviso exibido no teclado ou no aplicativo e identifique quando começou. Confira apenas o que está ao alcance do usuário, como uma porta protegida que ficou aberta.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Sintoma observado</th>
                    <th className="text-left p-3 text-white font-bold">Possível aspecto a verificar</th>
                    <th className="text-left p-3 text-white font-bold">Próximo passo seguro</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Sistema não arma</td><td className="p-3">Acesso aberto ou aviso ativo</td><td className="p-3">Leia o aviso e confira as portas visíveis</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Disparo recorrente</td><td className="p-3">Sensor, ambiente ou configuração</td><td className="p-3">Anote horário e zona e solicite avaliação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Aviso de bateria</td><td className="p-3">Alimentação do sensor ou da central</td><td className="p-3">Consulte o manual e peça manutenção</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Falha após queda de energia</td><td className="p-3">Alimentação ou comunicação</td><td className="p-3">Aguarde estabilizar e acione um técnico se persistir</td></tr>
                </tbody>
              </table>
            </div>
            <p>Se o sistema não arma, a causa pode ser uma zona aberta, bateria fraca ou falha de comunicação. O artigo sobre <Link to="/blog/alarme-nao-arma-causas-zona-aberta-bateria-falha-comunicacao/" className="text-white underline hover:text-slate-300">alarme que não arma e suas causas</Link> ajuda a descrever o sintoma ao profissional.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Registre a mensagem, o sinal luminoso ou o aviso mostrado.</li>
              <li>Anote o horário e o que acontecia imediatamente antes.</li>
              <li>Informe se houve falta de energia, reforma ou mudança no ambiente.</li>
              <li>Não abra placas, não mexa na fiação e não force componentes.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais erros comuns devem ser evitados?',
        content: (
          <div className="space-y-4">
            <p>Um erro frequente é comprar equipamentos antes de mapear os acessos, o que gera sensores redundantes em um ponto e áreas importantes sem cobertura. Outro é escolher só pela quantidade de componentes, sem verificar compatibilidade, posição e rotina de uso.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Não tratar o alarme como substituto de portas e fechaduras em boas condições.</li>
              <li>Não cobrir ou deslocar sensores para interromper um disparo.</li>
              <li>Não deixar avisos de bateria ou de falha sem avaliação.</li>
              <li>Não compartilhar códigos sem critério.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico ou solicitar orçamento?',
        content: (
          <div className="space-y-4">
            <p>Solicite avaliação quando o sistema não arma repetidamente, apresenta disparos recorrentes, acusa falha persistente ou deixa de comunicar, e antes de ampliar o sistema ou trocar a central. A <Link to="/servicos/instalacao-de-alarmes/manutencao/" className="text-white underline hover:text-slate-300">manutenção de alarmes</Link> deve ser feita por técnico, sobretudo quando envolve central, fiação ou alimentação elétrica.</p>
            <p>Prepare estas informações para facilitar o diagnóstico:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Marca e modelo, se estiverem visíveis sem abrir o equipamento.</li>
              <li>Mensagem ou indicador exibido pela central.</li>
              <li>Quando o problema começou e com que frequência ocorre.</li>
              <li>Mudanças recentes, como reforma, queda de energia ou alteração de móveis.</li>
            </ul>
            <p>A Intelsecsul atende Curitiba, Pinhais, São José dos Pinhais, Araucária, Almirante Tamandaré, Colombo, Campo Largo, Fazenda Rio Grande, Campo Magro, Quatro Barras e Campina Grande do Sul. É possível pedir diagnóstico gratuito pelo WhatsApp; para visita técnica, consulte a taxa de visita. Depois, descreva o imóvel, os acessos e os sintomas e solicite um orçamento.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Qual alarme é indicado para uma casa?',
        answer: 'O indicado é o sistema compatível com os acessos, a rotina dos moradores e a infraestrutura do imóvel, com sensores e central definidos em conjunto.',
      },
      {
        question: 'Alarme com fio é melhor que alarme sem fio?',
        answer: 'Não necessariamente. A escolha depende da infraestrutura, da compatibilidade dos dispositivos e da disposição para acompanhar as baterias nos modelos sem fio.',
      },
      {
        question: 'Sensor de movimento detecta animais?',
        answer: 'Depende do tipo de sensor, da configuração e do posicionamento. Existem modelos com imunidade a animais; informe ao instalador quais animais circulam pela casa.',
      },
      {
        question: 'Por que o alarme residencial dispara sozinho?',
        answer: 'Disparos recorrentes podem estar ligados a posicionamento, ambiente, sensor, alimentação ou configuração. Registre horários e avisos e peça avaliação técnica em vez de abrir a central.',
      },
      {
        question: 'O alarme funciona quando falta energia?',
        answer: 'Em geral, a central conta com bateria de reserva, que mantém o sistema por um tempo variável conforme o modelo e o estado da bateria.',
      },
      {
        question: 'Posso acompanhar o alarme pelo celular?',
        answer: 'Alguns equipamentos oferecem consulta ou controle pelo celular, conforme modelo e configuração. Isso não é monitoramento profissional: o acompanhamento é do cliente, e monitoramento, se desejado, é contratado de terceiros.',
      },
    ],
    internalLink: {
      text: 'Conheça a instalação de alarmes residenciais para planejar a proteção da sua casa.',
      url: '/servicos/instalacao-de-alarmes/residencial/',
      linkText: 'Solicitar avaliação',
    },
    whatsappMessage: 'Vim do blog e quero avaliar um alarme residencial para minha casa',
    ctaFinal: {
      title: 'Planeje o alarme da sua residência',
      text: 'Converse com a Intelsecsul sobre os acessos, a rotina e os recursos adequados ao imóvel e receba um diagnóstico gratuito pelo WhatsApp. Para visita técnica, consulte a taxa de visita. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'monitoramento-de-cameras-pelo-celular-como-configurar-e-evitar-falhas',
    slug: 'monitoramento-de-cameras-pelo-celular-como-configurar-e-evitar-falhas',
    title: 'Monitoramento de Câmeras pelo Celular: Como Configurar',
    metaTitle: 'Monitoramento de Câmeras pelo Celular: Como Configurar',
    metaDescription: 'Veja como configurar o monitoramento de câmeras pelo celular, o que é preciso, por que a câmera fica offline e como manter o acesso seguro em casa.',
    h1: 'Como monitorar câmeras de segurança pelo celular sem falhas',
    category: 'Câmeras de Segurança',
    readTime: '9 min de leitura',
    publishedDate: '2026-11-15',
    summary: 'Guia completo para configurar o monitoramento de câmeras pelo celular, entender acesso local e remoto, resolver falhas comuns e proteger o acesso ao sistema.',
    keywords: [
      'monitoramento de câmeras',
      'monitoramento de câmeras pelo celular',
      'ver câmeras no celular',
      'acesso remoto câmeras',
      'aplicativo de câmeras',
      'câmera offline no celular',
      'configurar câmera no celular',
    ],
    intro: 'O monitoramento de câmeras pelo celular permite ver imagens ao vivo, gravações e notificações no smartphone, desde que o equipamento esteja conectado à internet e cadastrado no aplicativo do fabricante. Na prática, você adiciona o gravador ou a câmera por QR Code, número de série ou endereço IP e, para acessar de fora de casa, usa a nuvem do fabricante, com a configuração de rede feita por quem entende do assunto. Este guia reúne o passo a passo, as falhas mais comuns e os cuidados de segurança. Em Curitiba e região, a Intelsecsul instala e mantém sistemas de CFTV; o acompanhamento das imagens é feito pelo próprio cliente, e a empresa não oferece central de monitoramento, serviço de terceiros.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>O acesso local funciona na mesma rede Wi-Fi do gravador ou da câmera IP; o acesso remoto depende de internet e de configuração de rede.</li>
              <li>A maioria das falhas tem causa simples: senha incorreta, Wi-Fi fraco, internet fora do ar ou aplicativo desatualizado.</li>
              <li>Segurança exige trocar a senha padrão, atualizar aplicativo e equipamento e evitar Wi-Fi público.</li>
              <li>A qualidade da imagem no celular depende de resolução, taxa de bits, codec e estabilidade da conexão.</li>
              <li>Cabeamento, roteador e gravador com defeito pedem um técnico.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como funciona o monitoramento de câmeras pelo celular?',
        content: (
          <div className="space-y-4">
            <p>Na maioria dos sistemas, o celular não se conecta direto à câmera. Ele acessa um servidor de vídeo, que pode ser o próprio gravador (DVR ou NVR) ou a nuvem do fabricante. No acesso local, o aplicativo encontra o equipamento pelo endereço IP, dentro da mesma rede Wi-Fi. No acesso remoto, o aplicativo usa o serviço de nuvem do fabricante para localizar o gravador pela internet.</p>
            <p>Em sistemas com câmeras Wi-Fi independentes, cada câmera pode ser cadastrada por QR Code. Em sistemas com gravador, o cadastro é feito uma vez e todas as câmeras aparecem no mesmo aplicativo. Entender essa diferença evita confundir problema de câmera com problema de gravador ou de rede. É no aplicativo que você cria a conta, adiciona o dispositivo, ajusta notificações e escolhe a qualidade da transmissão.</p>
          </div>
        ),
      },
      {
        h2: 'Qual a diferença entre acesso local e acesso remoto?',
        content: (
          <div className="space-y-4">
            <p>A diferença está no caminho do vídeo. No acesso local, celular e gravador estão na mesma rede e o vídeo não passa pela internet. No acesso remoto, o vídeo sai da rede local, passa pelo roteador e chega ao celular por 4G, 5G ou outra rede Wi-Fi.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério</th>
                    <th className="text-left p-3 text-white font-bold">Acesso local</th>
                    <th className="text-left p-3 text-white font-bold">Acesso remoto</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Rede necessária</td><td className="p-3">Mesma rede Wi-Fi do equipamento</td><td className="p-3">Internet no local e no celular</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Configuração típica</td><td className="p-3">Endereço IP local e senha do dispositivo</td><td className="p-3">Nuvem do fabricante (P2P) ou configuração avançada de rede</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dependência de internet</td><td className="p-3">Não</td><td className="p-3">Sim</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Segurança</td><td className="p-3">Restrita à rede interna</td><td className="p-3">Exige senha forte e firmware atualizado</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Uso típico</td><td className="p-3">Teste inicial e visualização no local</td><td className="p-3">Acompanhamento à distância, viagens e rotina fora de casa</td></tr>
                </tbody>
              </table>
            </div>
            <p>Ao investigar uma falha, o primeiro teste é verificar se o problema ocorre só no 4G ou também no Wi-Fi de casa. Em Curitiba e região, chuvas e oscilações de energia derrubam o roteador com frequência e afetam o acesso remoto antes do local.</p>
          </div>
        ),
      },
      {
        h2: 'Como configurar o monitoramento no celular passo a passo?',
        content: (
          <div className="space-y-4">
            <p>A lógica é comum à maioria dos fabricantes, com pequenas variações de nome de menu. Siga o manual do seu modelo e use este roteiro como referência:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Baixe o aplicativo oficial do fabricante e confira se é o indicado para o modelo do equipamento.</li>
              <li>Crie uma conta com e-mail válido e senha forte, diferente da senha padrão do equipamento.</li>
              <li>Conecte o celular à mesma rede Wi-Fi do gravador ou da câmera.</li>
              <li>No aplicativo, escolha adicionar dispositivo e selecione o método disponível: QR Code, número de série, busca na rede ou endereço IP.</li>
              <li>Informe as credenciais do equipamento e conclua o cadastro.</li>
              <li>Teste a imagem ao vivo ainda na rede local para confirmar o cadastro.</li>
              <li>Para acesso remoto, ative a nuvem do fabricante. DDNS e redirecionamento de portas no roteador devem ficar com um técnico.</li>
              <li>Desligue o Wi-Fi do celular e teste a visualização pelo 4G ou 5G.</li>
              <li>Ajuste notificações de movimento e a qualidade de transmissão para a sua conexão.</li>
            </ol>
            <p>Se o teste local funciona e o remoto não, o problema está na internet ou na configuração de rede. Se nenhum dos dois funciona, comece pela senha, pelo cabeamento e pelo estado do gravador.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Aplicativo oficial instalado e atualizado.</li>
              <li>Conta criada com senha forte e e-mail válido.</li>
              <li>Visualização ao vivo confirmada na rede local.</li>
              <li>Acesso remoto testado fora do Wi-Fi.</li>
              <li>Notificações ajustadas conforme a necessidade.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais são as falhas mais comuns ao ver câmeras no celular?',
        content: (
          <div className="space-y-4">
            <p>As falhas mais frequentes não são defeitos de câmera, e sim de credenciais, rede ou configuração. Separar sintoma de causa evita trocar equipamento sem necessidade.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Sintoma</th>
                    <th className="text-left p-3 text-white font-bold">Causa provável</th>
                    <th className="text-left p-3 text-white font-bold">Ação recomendada</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Aplicativo não encontra o dispositivo</td><td className="p-3">Celular em outra rede ou IP alterado</td><td className="p-3">Conectar o celular à mesma rede e cadastrar pelo IP ou QR Code</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Login não é aceito</td><td className="p-3">Senha incorreta ou usuário digitado errado</td><td className="p-3">Conferir maiúsculas e minúsculas e redefinir a senha, se necessário</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Funciona no Wi-Fi, mas não no 4G</td><td className="p-3">Nuvem desativada ou acesso remoto não configurado</td><td className="p-3">Ativar a nuvem do fabricante e conferir a internet do local</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Vídeo trava ou fica pixelado</td><td className="p-3">Sinal Wi-Fi fraco ou conexão lenta</td><td className="p-3">Aproximar o roteador, reduzir a qualidade ou usar o stream secundário</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Notificações não chegam</td><td className="p-3">Permissão bloqueada no celular ou detecção desativada</td><td className="p-3">Liberar notificações e revisar a detecção de movimento</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Perde a conexão com frequência</td><td className="p-3">Firmware desatualizado ou roteador instável</td><td className="p-3">Atualizar o firmware e reiniciar roteador e gravador</td></tr>
                </tbody>
              </table>
            </div>
            <p>Se a internet do local usa CGNAT (compartilhamento de endereço pela provedora), o redirecionamento de portas deixa de funcionar. Nesse caso, a nuvem do fabricante costuma ser a alternativa mais estável. Se a câmera sumiu depois de trocar o roteador, veja <Link to="/blog/nvr-nao-reconhece-camera-ip-depois-de-trocar-roteador/" className="text-white underline hover:text-slate-300">NVR não reconhece câmera IP depois de trocar o roteador</Link>. Para outras causas, leia <Link to="/blog/camera-fora-do-ar-causas-solucoes/" className="text-white underline hover:text-slate-300">câmera fora do ar: causas e soluções</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'A câmera continua gravando se a internet cair?',
        content: (
          <div className="space-y-4">
            <p>Depende de onde a gravação é feita. Com gravador (DVR ou NVR) ou cartão de memória na câmera, a gravação continua mesmo sem internet. O que depende da internet é o acesso pelo celular, que volta quando a conexão é restabelecida. Câmeras Wi-Fi sem gravador nem cartão não guardam imagens. Para entender as diferenças, veja <Link to="/blog/camera-com-fio-ou-wifi-qual-escolher/" className="text-white underline hover:text-slate-300">câmera com fio ou Wi-Fi</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como manter o acesso seguro no celular?',
        content: (
          <div className="space-y-4">
            <p>Quando o sistema permite ver a casa ou a empresa de qualquer lugar, a segurança do acesso é parte do projeto. Senhas padrão, aplicativos desatualizados e Wi-Fi público são as portas de entrada mais comuns para acessos indevidos.</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Trocar a senha padrão do equipamento e do aplicativo por senhas longas e exclusivas.</li>
              <li>Ativar a autenticação em dois fatores, quando o aplicativo oferecer.</li>
              <li>Manter aplicativo e firmware atualizados.</li>
              <li>Evitar acessar as câmeras por Wi-Fi público sem VPN.</li>
              <li>Não compartilhar o acesso com pessoas desnecessárias.</li>
              <li>Revisar periodicamente os usuários cadastrados.</li>
              <li>Usar rede separada para dispositivos de segurança, quando possível.</li>
            </ul>
            <p>Se o sistema for compartilhado com funcionários ou familiares, crie usuários individuais com permissões limitadas, em vez de uma conta única.</p>
          </div>
        ),
      },
      {
        h2: 'O que influencia a qualidade do vídeo no celular?',
        content: (
          <div className="space-y-4">
            <p>A imagem que chega ao celular é uma versão do vídeo original, adaptada à conexão. Uma câmera de alta resolução pode parecer ruim no celular se a rede não acompanhar.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Fator</th>
                    <th className="text-left p-3 text-white font-bold">Impacto no celular</th>
                    <th className="text-left p-3 text-white font-bold">Recomendação prática</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Resolução da câmera</td><td className="p-3">Quanto maior, mais detalhe e mais banda necessária</td><td className="p-3">Equilibrar resolução e capacidade da rede</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Taxa de bits</td><td className="p-3">Taxa alta melhora a nitidez e aumenta o consumo de dados</td><td className="p-3">Stream principal no Wi-Fi e stream secundário no 4G</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Codec de compressão</td><td className="p-3">Codecs eficientes reduzem a banda sem perder qualidade</td><td className="p-3">Usar o codec eficiente que o equipamento e o app suportam</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Sinal Wi-Fi</td><td className="p-3">Sinal fraco causa travamentos e quedas</td><td className="p-3">Posicionar bem o roteador e os pontos de acesso</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Processamento do celular</td><td className="p-3">Aparelhos antigos podem não acompanhar a decodificação</td><td className="p-3">Testar em outro aparelho antes de concluir que há defeito</td></tr>
                </tbody>
              </table>
            </div>
            <p>Na prática, o ajuste mais eficaz é escolher a transmissão secundária quando estiver no 4G: ela consome menos dados e carrega mais rápido, e a principal fica para a rede local e a gravação.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros comuns comprometem o monitoramento?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Manter a senha padrão de fábrica no gravador ou na câmera.</li>
              <li>Ignorar atualizações de firmware e do aplicativo.</li>
              <li>Cadastrar o dispositivo em uma rede Wi-Fi diferente da do equipamento.</li>
              <li>Abrir portas no roteador sem necessidade e sem proteção.</li>
              <li>Usar o mesmo usuário e a mesma senha para todos os acessos.</li>
              <li>Não testar o acesso remoto depois da configuração.</li>
              <li>Achar que o problema é sempre da câmera quando a falha está na rede.</li>
            </ul>
            <p>Outro erro é cadastrar o dispositivo sem confirmar o funcionamento local. Sem esse teste, não dá para saber se a falha está no equipamento, na rede ou no acesso remoto. Comece pelo teste mais simples e avance para o mais complexo. Quedas de energia e descargas elétricas também causam defeitos: veja <Link to="/blog/cameras-queimaram-depois-de-um-raio-como-evitar-nova-perda/" className="text-white underline hover:text-slate-300">câmeras queimaram depois de um raio</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quando chamar um técnico ou solicitar orçamento?',
        content: (
          <div className="space-y-4">
            <p>Se o acesso local funciona, mas o remoto falha de forma persistente, ou se o gravador reinicia, esquenta ou apresenta erro de disco, o problema pode exigir diagnóstico com equipamento de teste e conhecimento de rede. Continuar tentando configurações aleatórias pode piorar o quadro. Chame um técnico quando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>A câmera não aparece no aplicativo nem na rede local.</li>
              <li>O gravador não é encontrado por IP nem por busca automática.</li>
              <li>Há suspeita de defeito no cabeamento, no conector ou na fonte.</li>
              <li>O acesso remoto exige configuração avançada de roteador, DDNS ou VPN.</li>
              <li>O sistema falha com frequência depois de quedas de energia ou chuvas fortes.</li>
              <li>É preciso instalar novos pontos, trocar equipamento ou fazer manutenção.</li>
            </ul>
            <p>A Intelsecsul faz diagnóstico gratuito pelo WhatsApp e, quando necessário, agenda visita técnica; consulte a taxa de visita. Veja a <Link to="/servicos/cameras-de-seguranca/monitoramento/" className="text-white underline hover:text-slate-300">instalação de câmeras com acesso pelo celular</Link>, a <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-white underline hover:text-slate-300">manutenção de câmeras</Link> e a página de <Link to="/servicos/cameras-de-seguranca/" className="text-white underline hover:text-slate-300">câmeras de segurança</Link>. Se prefere começar sem investimento inicial, conheça o <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras</Link>. Depois do diagnóstico, solicite um orçamento.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'É possível monitorar câmeras pelo celular fora de casa?',
        answer: 'Sim, desde que o sistema esteja configurado para acesso remoto, em geral pela nuvem do fabricante. O teste fora do Wi-Fi confirma se a configuração está correta.',
      },
      {
        question: 'Por que a câmera aparece no Wi-Fi, mas não no 4G?',
        answer: 'Normalmente, o acesso remoto não foi configurado ou a nuvem do fabricante está desativada. Também pode haver CGNAT na internet do local, que impede o redirecionamento de portas.',
      },
      {
        question: 'O aplicativo pode ser acessado por várias pessoas?',
        answer: 'Sim, desde que cada pessoa tenha usuário e senha próprios. Compartilhar a mesma conta reduz o controle sobre quem acessa e dificulta identificar acessos indevidos.',
      },
      {
        question: 'A Intelsecsul faz monitoramento das imagens?',
        answer: 'Não. A empresa instala e mantém o equipamento. A central de monitoramento é serviço de terceiros, e o acompanhamento pelo celular é feito pelo próprio cliente.',
      },
      {
        question: 'Com que frequência devo atualizar o aplicativo e o firmware?',
        answer: 'Sempre que houver atualização disponível, seguindo o manual do fabricante. Elas corrigem falhas de segurança e melhoram a compatibilidade.',
      },
      {
        question: 'A qualidade da imagem no celular depende da internet ou da câmera?',
        answer: 'Das duas. A câmera define a resolução e a taxa de bits máximas, mas a internet e o processamento do celular determinam quanto disso chega até você.',
      },
    ],
    internalLink: {
      text: 'Quer ver as suas câmeras pelo celular? Descreva o local pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/cameras-de-seguranca/monitoramento/',
      linkText: 'Ver câmeras com acesso pelo celular',
    },
    whatsappMessage: 'Vim do blog e quero ajuda para ver minhas câmeras pelo celular',
    ctaFinal: {
      title: 'Precisa de ajuda com o acesso pelo celular?',
      text: 'Fale com a Intelsecsul e receba um diagnóstico gratuito pelo WhatsApp para identificar a causa da falha. Depois, solicite um orçamento para a solução.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'aluguel-de-cameras-de-seguranca-como-funciona',
    slug: 'aluguel-de-cameras-de-seguranca-como-funciona',
    title: 'Aluguel de Câmeras de Segurança: Como Funciona',
    metaTitle: 'Aluguel de Câmeras de Segurança: Como Funciona',
    metaDescription: 'Aluguel de câmeras de segurança: veja como funciona, o que a mensalidade inclui, os prazos de contrato, para quem compensa e como pedir um orçamento.',
    h1: 'Aluguel de câmeras de segurança: como funciona, o que inclui e quando compensa',
    category: 'Locação',
    readTime: '10 min de leitura',
    publishedDate: '2026-11-24',
    summary: 'Entenda como funciona o aluguel de câmeras de segurança: etapas da contratação, o que a mensalidade inclui, o que muda o valor, prazos de contrato, para quem compensa e quando comprar é melhor.',
    keywords: [
      'aluguel de câmeras de segurança',
      'locação de câmeras de segurança',
      'aluguel de cftv',
      'alugar câmeras de segurança',
      'câmeras de segurança sem investimento inicial',
      'aluguel de câmeras ip',
      'contrato de aluguel de câmeras',
    ],
    intro: 'O aluguel de câmeras de segurança funciona como uma mensalidade: a empresa instala o sistema de CFTV no local, mantém os equipamentos e você paga por ponto de câmera, sem investimento inicial. Na Intelsecsul, o aluguel de câmeras IP parte de R$ 249 por mês por ponto, com equipamentos, instalação e manutenção inclusos. O contrato tem prazo de 6, 12, 24 ou 36 meses e, no fim, os equipamentos são retirados sem taxa. Este guia explica o passo a passo da contratação, o que entra na mensalidade, como o valor é formado, quais prazos existem, para quem o aluguel compensa e quando comprar pode ser melhor. Em Curitiba e região, o serviço atende residências, comércios, indústrias, condomínios e obras.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Você aluga o sistema inteiro (câmeras, gravador, HD, switch e o que mais for preciso) em vez de comprar os equipamentos.</li>
              <li>A mensalidade inclui instalação, manutenção preventiva e corretiva, troca de HD e acesso pelo celular e pelo computador.</li>
              <li>O valor parte de R$ 249 por mês por ponto de câmera IP; o total depende do prazo, do número de pontos e do projeto.</li>
              <li>Os prazos são de 6, 12, 24 ou 36 meses, e o projeto começa em até 5 dias após a assinatura do contrato.</li>
              <li>Antes de assinar, confira o que está incluso, as regras de rescisão e o que acontece no fim do contrato.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como funciona o aluguel de câmeras de segurança?',
        content: (
          <div className="space-y-4">
            <p>Na prática, você não compra nada: contrata um serviço. O sistema é projetado para o seu local, instalado pela equipe técnica e mantido durante todo o contrato. As etapas costumam ser estas:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Contato e diagnóstico: você descreve o local pelo WhatsApp e recebe um diagnóstico inicial gratuito.</li>
              <li>Visita técnica, quando necessária: a equipe avalia ambientes, pontos cegos, cabeamento e energia. Se houver deslocamento até o local, consulte a taxa de visita.</li>
              <li>Projeto e orçamento: definição da quantidade de pontos, do tipo de câmera e do prazo do contrato. Para pedir, solicite um orçamento.</li>
              <li>Assinatura do contrato: prazo, valor mensal, itens inclusos e regras de rescisão ficam por escrito.</li>
              <li>Instalação: o projeto começa em até 5 dias após a assinatura do contrato.</li>
              <li>Configuração e testes: gravador, câmeras e acesso pelo celular são configurados e testados com você.</li>
              <li>Uso e suporte: a manutenção preventiva e corretiva acompanha o contrato.</li>
            </ol>
            <p>Se ainda não sabe quantos pontos precisa, leia antes <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa/" className="text-white underline hover:text-slate-300">quantas câmeras de segurança preciso para minha casa</Link>. A lógica de cobertura vale também para comércios e empresas.</p>
          </div>
        ),
      },
      {
        h2: 'O que está incluso na mensalidade do aluguel?',
        content: (
          <div className="space-y-4">
            <p>A mensalidade cobre o sistema completo e o serviço para mantê-lo funcionando. A tabela mostra o que entra e o que depende de consulta.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Item</th>
                    <th className="text-left p-3 text-white font-bold">Situação</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras IP e acessórios</td><td className="p-3">Incluso</td><td className="p-3">Fixas, dome, bullet e outros modelos, conforme o projeto</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Gravador (NVR), HD e switch PoE</td><td className="p-3">Incluso</td><td className="p-3">Mais o que o sistema precisar para funcionar</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Incluso</td><td className="p-3">Feita pela equipe técnica, sem investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção preventiva e corretiva</td><td className="p-3">Incluso</td><td className="p-3">Durante todo o prazo do contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD</td><td className="p-3">Incluso</td><td className="p-3">Prevista no contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acesso pelo celular e pelo computador</td><td className="p-3">Incluso</td><td className="p-3">Pelo aplicativo do sistema</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acesso à nuvem</td><td className="p-3">À parte</td><td className="p-3">Plano separado, sob consulta</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras 4G ou solares</td><td className="p-3">Sob consulta</td><td className="p-3">Indicadas quando o ponto não tem internet ou energia</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Atendimento emergencial</td><td className="p-3">Sujeito a disponibilidade técnica e taxa</td><td className="p-3">Fora da rotina de manutenção prevista</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Projetos grandes ou complexos</td><td className="p-3">Avaliados na visita</td><td className="p-3">Podem custar mais, conforme a infraestrutura</td></tr>
                </tbody>
              </table>
            </div>
            <p>Cada contrato descreve os itens e os limites do atendimento. Leia essa parte com atenção e peça por escrito o que não estiver claro.</p>
          </div>
        ),
      },
      {
        h2: 'Quanto custa alugar câmeras de segurança?',
        content: (
          <div className="space-y-4">
            <p>O aluguel de câmeras IP parte de R$ 249 por mês por ponto de câmera, com instalação e manutenção inclusas. O valor final depende do prazo do contrato e do tipo de projeto; projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local. Por isso, o valor exato é definido depois da análise do ambiente.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">O que muda o valor</th>
                    <th className="text-left p-3 text-white font-bold">Como influencia</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Número de pontos</td><td className="p-3">Cada ponto de câmera entra na mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Prazo do contrato</td><td className="p-3">Prazos de 6, 12, 24 ou 36 meses têm condições diferentes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tipo de local</td><td className="p-3">Residência, comércio, indústria, condomínio e obra têm necessidades distintas</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Infraestrutura existente</td><td className="p-3">Cabeamento, energia e internet disponíveis no local</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tipo de câmera</td><td className="p-3">Modelos fixos, dome ou câmeras 4G e solares, estas sob consulta</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Recursos adicionais</td><td className="p-3">O acesso à nuvem é plano à parte, sob consulta</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para receber uma proposta mais precisa, reúna estas informações antes de solicitar um orçamento:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Tipo de local: casa, loja, empresa, condomínio ou obra.</li>
              <li>Quantidade de ambientes e de pontos que precisam de câmera.</li>
              <li>Se já existem câmeras, gravador ou cabeamento.</li>
              <li>Prazo em que você pretende manter o sistema.</li>
              <li>Cidade e bairro.</li>
            </ul>
            <p>Se quiser comparar o aluguel com a compra em números, veja <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras e equipamentos de segurança: comparação completa</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais são os prazos do contrato de aluguel?',
        content: (
          <div className="space-y-4">
            <p>Os contratos têm prazo de 6, 12, 24 ou 36 meses, e a escolha depende do tipo de cliente e do projeto.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil</th>
                    <th className="text-left p-3 text-white font-bold">Prazo mais comum</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obras e canteiros</td><td className="p-3">6 a 12 meses</td><td className="p-3">Câmeras temporárias, enquanto durar a obra</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Empresas</td><td className="p-3">24 a 36 meses</td><td className="p-3">Uso contínuo, com manutenção inclusa</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Demais perfis</td><td className="p-3">Definido caso a caso</td><td className="p-3">Entre as opções de 6, 12, 24 ou 36 meses</td></tr>
                </tbody>
              </table>
            </div>
            <p>A rescisão antecipada prevê multa proporcional, e as regras ficam descritas no contrato. No fim do prazo, os equipamentos são retirados sem taxa. Antes de assinar, confira:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Prazo escolhido e valor mensal por ponto.</li>
              <li>Lista de equipamentos e serviços inclusos.</li>
              <li>Regras e multa de rescisão antecipada.</li>
              <li>Como e em quais condições o atendimento de manutenção é solicitado.</li>
              <li>O que acontece no fim do contrato.</li>
              <li>Quem acompanha e usa as imagens.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'De quem são os equipamentos durante o contrato?',
        content: (
          <div className="space-y-4">
            <p>No aluguel, os equipamentos continuam sendo da empresa que aluga. Você usa o sistema durante o contrato, e a empresa responde pela manutenção. No fim do prazo, os equipamentos são retirados sem taxa. Se a sua ideia é ter o sistema como patrimônio, a compra costuma ser o caminho mais indicado, como mostra a seção a seguir.</p>
          </div>
        ),
      },
      {
        h2: 'Para quem o aluguel de câmeras compensa?',
        content: (
          <div className="space-y-4">
            <p>O aluguel ajuda mais quem prefere mensalidade a investimento e quer a manutenção resolvida dentro do contrato.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil</th>
                    <th className="text-left p-3 text-white font-bold">Por que o aluguel ajuda</th>
                    <th className="text-left p-3 text-white font-bold">O que avaliar</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Empresas e indústrias</td><td className="p-3">Preserva o caixa e inclui manutenção</td><td className="p-3">Prazo, número de pontos e infraestrutura</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Condomínios</td><td className="p-3">A manutenção deixa de ser tarefa do síndico</td><td className="p-3">Aprovação em assembleia e áreas comuns</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obras e canteiros</td><td className="p-3">Prazo curto, sem comprar equipamento</td><td className="p-3">Duração da obra e internet no local</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Casas e comércios</td><td className="p-3">Começa sem investimento inicial</td><td className="p-3">Quantidade de pontos e tempo no imóvel</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Quem tem sistema antigo</td><td className="p-3">Substitui câmeras com defeitos frequentes</td><td className="p-3">Se o conserto ainda vale a pena</td></tr>
                </tbody>
              </table>
            </div>
            <p>Veja também as páginas de <Link to="/servicos/cameras-de-seguranca/comercial/" className="text-white underline hover:text-slate-300">câmeras para empresas e comércios</Link>, <Link to="/servicos/cameras-de-seguranca/condominio/" className="text-white underline hover:text-slate-300">câmeras para condomínios</Link> e <Link to="/servicos/cameras-de-seguranca/residencial/" className="text-white underline hover:text-slate-300">câmeras residenciais</Link>. Se o sistema atual vive com defeito, leia <Link to="/blog/camera-fora-do-ar-causas-solucoes/" className="text-white underline hover:text-slate-300">câmera fora do ar: causas e soluções</Link> antes de decidir entre consertar ou trocar.</p>
          </div>
        ),
      },
      {
        h2: 'Quando comprar as câmeras pode ser melhor?',
        content: (
          <div className="space-y-4">
            <p>O aluguel não é a melhor escolha em todos os casos. O aluguel tende a fazer sentido quando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você quer começar sem investimento inicial.</li>
              <li>Prefere um valor mensal previsível, com manutenção incluída.</li>
              <li>O uso tem prazo definido, como numa obra.</li>
              <li>Não quer cuidar da manutenção do sistema.</li>
            </ul>
            <p>A compra tende a fazer sentido quando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você pretende usar o sistema por muitos anos e ter o patrimônio.</li>
              <li>Tem verba disponível e quer o equipamento como bem da casa ou da empresa.</li>
              <li>Já possui parte da estrutura e só precisa de ajustes.</li>
            </ul>
            <p>Para decidir com os números do seu caso, use o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que o local precisa ter para receber o sistema?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Ponto de energia próximo ao local do gravador.</li>
              <li>Internet estável, se você quiser acompanhar as imagens pelo celular.</li>
              <li>Acesso da equipe técnica aos pontos de instalação.</li>
              <li>Autorização de quem responde pelo imóvel, como proprietário ou condomínio, quando for o caso.</li>
              <li>Definição das áreas que serão filmadas.</li>
            </ul>
            <p>Locais sem internet ou sem energia no ponto podem exigir câmeras 4G ou solares, tratadas sob consulta. Se tiver dúvida entre cabo e Wi-Fi, leia <Link to="/blog/camera-com-fio-ou-wifi-qual-escolher/" className="text-white underline hover:text-slate-300">câmera com fio ou Wi-Fi: qual escolher</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O aluguel inclui central de monitoramento?',
        content: (
          <div className="space-y-4">
            <p>Não. Você acompanha as imagens pelo celular ou pelo computador, e o serviço de central que vigia as câmeras é contratado de terceiros. A empresa instala e mantém o sistema alugado, sem oferecer central de monitoramento. Para entender o acesso pelo celular, veja <Link to="/blog/monitoramento-de-cameras-pelo-celular-como-configurar-e-evitar-falhas/" className="text-white underline hover:text-slate-300">como monitorar câmeras pelo celular sem falhas</Link> e a página de <Link to="/servicos/cameras-de-seguranca/monitoramento/" className="text-white underline hover:text-slate-300">câmeras com acesso pelo celular</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao alugar câmeras de segurança?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Contratar sem análise do local, o que deixa pontos cegos ou câmeras sobrando.</li>
              <li>Comparar só o valor mensal, sem olhar o que está incluso.</li>
              <li>Não ler as regras de rescisão e de retirada dos equipamentos.</li>
              <li>Escolher um prazo longo demais para um uso temporário, ou curto demais para um uso contínuo.</li>
              <li>Esquecer a internet do local quando o acesso pelo celular é importante.</li>
              <li>Não definir quem pode ver e usar as imagens, nem sinalizar as áreas filmadas.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir um orçamento de aluguel de câmeras?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e tire as dúvidas principais. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento de acordo com o projeto. Para conhecer a proposta completa, veja a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link> e o atendimento em <Link to="/cidades/curitiba/" className="text-white underline hover:text-slate-300">Curitiba</Link>.</p>
            <p>Se você já tem câmeras próprias e precisa apenas mantê-las, veja a <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-white underline hover:text-slate-300">manutenção de câmeras de segurança</Link> e o <Link to="/servicos/contrato-de-manutencao/" className="text-white underline hover:text-slate-300">contrato de manutenção</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Quanto custa alugar câmeras de segurança?',
        answer: 'O aluguel de câmeras IP parte de R$ 249 por mês por ponto, com instalação e manutenção inclusas. O valor final depende do prazo do contrato e do projeto, e projetos comerciais e industriais podem custar mais.',
      },
      {
        question: 'Existe investimento inicial no aluguel de câmeras?',
        answer: 'Não. Os equipamentos e a instalação estão incluídos na mensalidade.',
      },
      {
        question: 'Em quanto tempo o projeto começa?',
        answer: 'O projeto começa em até 5 dias após a assinatura do contrato.',
      },
      {
        question: 'Posso cancelar antes do fim do contrato?',
        answer: 'A rescisão antecipada prevê multa proporcional, e as regras ficam descritas no contrato. Leia essa parte antes de assinar.',
      },
      {
        question: 'E se uma câmera ou o HD der defeito?',
        answer: 'A manutenção preventiva e corretiva e a troca de HD estão previstas no contrato. O atendimento emergencial depende de disponibilidade técnica e de taxa.',
      },
      {
        question: 'O aluguel inclui monitoramento por central?',
        answer: 'Não. Você acompanha as imagens pelo celular ou pelo computador, e a central de monitoramento é um serviço de terceiros que não é oferecido pela Intelsecsul.',
      },
    ],
    internalLink: {
      text: 'Quer saber quanto fica o aluguel de câmeras para o seu local? Descreva o ambiente pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber como funciona o aluguel de câmeras de segurança',
    ctaFinal: {
      title: 'Quer alugar câmeras de segurança?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'quanto-custa-alugar-cameras-de-seguranca-curitiba',
    slug: 'quanto-custa-alugar-cameras-de-seguranca-curitiba',
    title: 'Quanto Custa Alugar Câmeras de Segurança em Curitiba',
    metaTitle: 'Quanto Custa Alugar Câmeras de Segurança em Curitiba',
    metaDescription: 'Quanto custa alugar câmeras de segurança em Curitiba? Veja a partir de quanto, como a mensalidade é calculada, o que muda o valor e como pedir proposta.',
    h1: 'Quanto custa alugar câmeras de segurança e como a mensalidade é calculada',
    category: 'Locação',
    readTime: '10 min de leitura',
    publishedDate: '2026-11-24',
    summary: 'Veja a partir de quanto custa alugar câmeras de segurança, como a mensalidade por ponto é calculada, o que muda o valor, quais custos podem aparecer além dela e como comparar o aluguel com a compra.',
    keywords: [
      'quanto custa alugar câmeras de segurança',
      'preço aluguel de câmeras de segurança',
      'valor do aluguel de câmeras',
      'aluguel de câmeras por ponto',
      'mensalidade de câmeras de segurança',
      'aluguel de câmeras curitiba',
      'custo aluguel de cftv',
    ],
    intro: 'O aluguel de câmeras de segurança IP parte de R$ 249 por mês por ponto de câmera, com instalação e manutenção inclusas e sem investimento inicial. O valor final depende do número de pontos, do prazo do contrato (6, 12, 24 ou 36 meses) e do tipo de projeto; projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local. Este guia mostra como a mensalidade é calculada, o que já está incluído, que custos podem aparecer além dela e como comparar o aluguel com a compra sem cair em armadilhas. Em Curitiba e região, a Intelsecsul define o valor exato depois de analisar o local.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>O valor de partida é R$ 249 por mês por ponto de câmera IP; o total é a soma dos pontos do seu projeto.</li>
              <li>Instalação, manutenção preventiva e corretiva, troca de HD e equipamentos estão incluídos na mensalidade.</li>
              <li>Prazo, infraestrutura do local e tipo de projeto mudam o valor final.</li>
              <li>Acesso à nuvem, câmeras 4G ou solares, atendimento emergencial e taxa de visita são tratados à parte.</li>
              <li>Para comparar com a compra, some equipamentos, instalação, manutenção e reposição no mesmo período.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quanto custa alugar câmeras de segurança em Curitiba?',
        content: (
          <div className="space-y-4">
            <p>A mensalidade parte de R$ 249 por ponto de câmera IP. Cada ponto é uma câmera instalada e funcionando, já com a parte do sistema que a sustenta: gravador, HD, switch e o que mais o projeto precisar. Não há investimento inicial e, no fim do contrato, os equipamentos são retirados sem taxa.</p>
            <p>Esse é o valor de partida, e não o valor de todos os casos. Projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local, e o valor exato é definido depois da análise do ambiente. Para receber uma proposta, solicite um orçamento.</p>
          </div>
        ),
      },
      {
        h2: 'Como a mensalidade é calculada?',
        content: (
          <div className="space-y-4">
            <p>A lógica é simples: número de pontos multiplicado pelo valor por ponto, com as condições do prazo e do projeto. A tabela abaixo mostra o valor mínimo de referência, usando só o valor de partida, para você ter uma ordem de grandeza.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Pontos de câmera</th>
                    <th className="text-left p-3 text-white font-bold">Mensalidade de partida</th>
                    <th className="text-left p-3 text-white font-bold">Exemplo ilustrativo</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">2 pontos</td><td className="p-3">a partir de R$ 498</td><td className="p-3">Entrada e fundos de uma casa pequena</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">4 pontos</td><td className="p-3">a partir de R$ 996</td><td className="p-3">Casa ou loja pequena com mais ambientes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">8 pontos</td><td className="p-3">a partir de R$ 1.992</td><td className="p-3">Comércio maior ou pequena empresa</td></tr>
                  <tr><td className="p-3 font-semibold text-white">16 pontos</td><td className="p-3">a partir de R$ 3.984</td><td className="p-3">Empresa, galpão ou condomínio pequeno</td></tr>
                </tbody>
              </table>
            </div>
            <p>Os números da tabela são referência de cálculo, e não proposta. O total real depende do prazo, da infraestrutura e do tipo de câmera. Se ainda não sabe quantos pontos precisa, leia <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa/" className="text-white underline hover:text-slate-300">quantas câmeras de segurança preciso para minha casa</Link>; a lógica de cobertura vale também para comércios e empresas.</p>
          </div>
        ),
      },
      {
        h2: 'O que você deixa de pagar ao alugar?',
        content: (
          <div className="space-y-4">
            <p>Boa parte do custo de ter câmeras está fora do preço das câmeras. No aluguel, estes itens entram na mensalidade:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Câmeras IP e acessórios do projeto.</li>
              <li>Gravador (NVR), HD e switch PoE.</li>
              <li>Instalação feita pela equipe técnica.</li>
              <li>Manutenção preventiva e corretiva durante o contrato.</li>
              <li>Troca de HD.</li>
              <li>Acesso pelo celular e pelo computador.</li>
            </ul>
            <p>Quem compra costuma pagar cada item separadamente e ainda assume a manutenção e a reposição de peças. Veja o passo a passo completo da contratação em <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que faz o valor subir ou descer?',
        content: (
          <div className="space-y-4">
            <p>Dois locais com o mesmo número de câmeras podem receber propostas diferentes. Estes são os fatores que mais pesam, e a última coluna traz a pergunta que vale fazer sobre cada um:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Fator</th>
                    <th className="text-left p-3 text-white font-bold">Como influencia</th>
                    <th className="text-left p-3 text-white font-bold">Pergunta a fazer</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Número de pontos</td><td className="p-3">Cada ponto entra na mensalidade</td><td className="p-3">Todos os pontos são necessários ou há ambientes dispensáveis?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Prazo do contrato</td><td className="p-3">Prazos de 6, 12, 24 ou 36 meses têm condições diferentes</td><td className="p-3">Qual o valor em cada prazo?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tipo de local</td><td className="p-3">Residência, comércio, indústria, condomínio e obra têm necessidades distintas</td><td className="p-3">O projeto considera o uso real do local?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Infraestrutura existente</td><td className="p-3">Cabeamento, energia e internet disponíveis mudam o trabalho</td><td className="p-3">O que já pode ser aproveitado?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tipo de câmera</td><td className="p-3">Modelos fixos, dome ou câmeras 4G e solares, estas sob consulta</td><td className="p-3">Qual modelo atende cada ponto?</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Recursos adicionais</td><td className="p-3">O acesso à nuvem é plano à parte, sob consulta</td><td className="p-3">Preciso dele ou o acesso pelo celular basta?</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: 'Como o prazo do contrato influencia o preço?',
        content: (
          <div className="space-y-4">
            <p>Os contratos têm prazo de 6, 12, 24 ou 36 meses, e o valor final depende do prazo escolhido. Em geral, obras e canteiros usam de 6 a 12 meses, e empresas, de 24 a 36 meses. Os demais perfis são analisados caso a caso.</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Prazo</th>
                    <th className="text-left p-3 text-white font-bold">Quando costuma ser escolhido</th>
                    <th className="text-left p-3 text-white font-bold">Cuidado ao decidir</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">6 a 12 meses</td><td className="p-3">Obras, canteiros e uso temporário</td><td className="p-3">Confira o que acontece se a obra se estender</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">24 a 36 meses</td><td className="p-3">Empresas e uso contínuo</td><td className="p-3">Leia as regras de rescisão antecipada</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Caso a caso</td><td className="p-3">Residências, comércios e condomínios</td><td className="p-3">Peça a simulação em mais de um prazo</td></tr>
                </tbody>
              </table>
            </div>
            <p>Uma boa prática é pedir a proposta em dois prazos e comparar o valor mensal, o total do período e as condições de saída. A rescisão antecipada prevê multa proporcional, descrita no contrato.</p>
          </div>
        ),
      },
      {
        h2: 'Quais custos podem aparecer além da mensalidade?',
        content: (
          <div className="space-y-4">
            <p>A mensalidade cobre o sistema e a manutenção, mas alguns itens dependem do seu projeto. Saber disso antes evita surpresa na hora de fechar:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Situação</th>
                    <th className="text-left p-3 text-white font-bold">Como é tratada</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acesso à nuvem</td><td className="p-3">Plano à parte, sob consulta</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras 4G ou solares</td><td className="p-3">Sob consulta, para pontos sem internet ou energia</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Atendimento emergencial</td><td className="p-3">Depende de disponibilidade técnica e de taxa</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Visita técnica com deslocamento</td><td className="p-3">Consulte a taxa de visita</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Infraestrutura complexa</td><td className="p-3">Avaliada na visita; pode alterar o valor</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Rescisão antes do prazo</td><td className="p-3">Multa proporcional, conforme o contrato</td></tr>
                </tbody>
              </table>
            </div>
            <p>Peça que tudo isso conste na proposta. Um valor mensal baixo que deixa itens importantes de fora costuma sair mais caro do que parece.</p>
          </div>
        ),
      },
      {
        h2: 'Como comparar o aluguel com a compra?',
        content: (
          <div className="space-y-4">
            <p>Comparar só o valor da mensalidade com o preço das câmeras leva a conclusões erradas. Para uma conta justa, siga estes passos:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Peça a proposta de compra com a lista completa: câmeras, gravador, HD, switch e cabos.</li>
              <li>Some a instalação e a configuração.</li>
              <li>Inclua a manutenção preventiva e corretiva de todo o período.</li>
              <li>Considere a troca de HD e a reposição de câmeras com defeito.</li>
              <li>Defina por quanto tempo você pretende usar o sistema.</li>
              <li>Compare o total da compra com a soma das mensalidades no mesmo período.</li>
            </ol>
            <p>Na compra, o investimento vem no começo e os equipamentos ficam com você. No aluguel, não há investimento inicial e a manutenção entra na mensalidade. Para aprofundar, leia <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras e equipamentos de segurança: comparação completa</Link> e use o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quando o aluguel costuma compensar financeiramente?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Você prefere preservar o caixa e não imobilizar dinheiro em equipamentos.</li>
              <li>Quer um valor mensal previsível, com manutenção incluída.</li>
              <li>O uso tem prazo definido, como uma obra.</li>
              <li>Já gastou com conserto de câmeras antigas e quer parar de repor peças. Se esse é o seu caso, veja <Link to="/blog/camera-fora-do-ar-causas-solucoes/" className="text-white underline hover:text-slate-300">câmera fora do ar: causas e soluções</Link>.</li>
            </ul>
            <p>Se você pretende usar o sistema por muitos anos e prefere ter o patrimônio, a compra pode fazer mais sentido. A decisão depende do seu uso, e não de uma regra única.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao comparar propostas de aluguel?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Comparar apenas o valor por ponto, sem olhar o que está incluso.</li>
              <li>Ignorar o prazo e as condições de rescisão.</li>
              <li>Não perguntar sobre nuvem, câmeras 4G ou solares e atendimento emergencial.</li>
              <li>Contratar menos pontos do que o necessário só para reduzir a mensalidade, o que deixa pontos cegos.</li>
              <li>Aceitar proposta sem análise do local.</li>
              <li>Não conferir quem faz a manutenção e como o atendimento é solicitado.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como ler a proposta de aluguel antes de assinar?',
        content: (
          <div className="space-y-4">
            <p>Uma proposta clara responde a estas perguntas sem rodeios. Se algo não estiver escrito, peça que seja incluído:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Quantos pontos de câmera estão previstos e onde cada um fica.</li>
              <li>Qual o valor mensal por ponto e o valor mensal total.</li>
              <li>Qual o prazo do contrato e quando ele começa a contar.</li>
              <li>Quais equipamentos estão inclusos e o que acontece com eles no fim do prazo.</li>
              <li>O que a manutenção cobre e como o atendimento é solicitado.</li>
              <li>Quais itens são cobrados à parte, como nuvem, câmeras 4G ou solares e atendimento emergencial.</li>
              <li>Quais as regras de rescisão antecipada.</li>
            </ul>
            <p>Guarde a proposta e confira se o contrato final repete os mesmos pontos. Havendo diferença, resolva antes de assinar.</p>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta para o seu local?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e informe os dados abaixo. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento de acordo com o projeto:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Tipo de local: casa, loja, empresa, condomínio ou obra.</li>
              <li>Quantidade de ambientes e de pontos desejados.</li>
              <li>Se já existem câmeras, gravador ou cabeamento.</li>
              <li>Prazo em que pretende manter o sistema.</li>
              <li>Cidade e bairro.</li>
            </ul>
            <p>Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link> e o atendimento em <Link to="/cidades/curitiba/" className="text-white underline hover:text-slate-300">Curitiba</Link>. Se você já tem câmeras próprias e precisa apenas mantê-las, veja o <Link to="/servicos/contrato-de-manutencao/" className="text-white underline hover:text-slate-300">contrato de manutenção</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Qual o valor mínimo para alugar câmeras de segurança?',
        answer: 'O aluguel de câmeras IP parte de R$ 249 por mês por ponto, com instalação e manutenção inclusas. O valor final depende do prazo do contrato e do projeto.',
      },
      {
        question: 'Quanto custa alugar 4 câmeras de segurança?',
        answer: 'Com o valor de partida, 4 pontos somam a partir de R$ 996 por mês. O total real depende do prazo, da infraestrutura do local e do tipo de câmera, e é definido na proposta.',
      },
      {
        question: 'Existe taxa de instalação?',
        answer: 'Não há investimento inicial. A instalação está incluída na mensalidade. Se houver deslocamento para a visita técnica, consulte a taxa de visita.',
      },
      {
        question: 'O valor muda conforme o prazo do contrato?',
        answer: 'Sim. O valor final depende do prazo escolhido, que pode ser de 6, 12, 24 ou 36 meses. Peça a simulação em mais de um prazo para comparar.',
      },
      {
        question: 'Câmeras 4G ou solares custam mais?',
        answer: 'Elas são tratadas sob consulta, assim como o acesso à nuvem, que é um plano à parte.',
      },
      {
        question: 'Vale mais a pena alugar ou comprar câmeras?',
        answer: 'Depende do prazo de uso, do caixa disponível e de quanto você quer assumir a manutenção. Some todos os custos da compra e compare com as mensalidades no mesmo período.',
      },
    ],
    internalLink: {
      text: 'Quer saber quanto fica o aluguel de câmeras no seu local? Descreva o ambiente pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber quanto custa alugar câmeras de segurança',
    ctaFinal: {
      title: 'Quer saber o valor para o seu local?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'aluguel-de-cameras-o-que-esta-incluso-na-mensalidade',
    slug: 'aluguel-de-cameras-o-que-esta-incluso-na-mensalidade',
    title: 'Aluguel de Câmeras: O Que Está Incluso na Mensalidade',
    metaTitle: 'Aluguel de Câmeras: O Que Está Incluso na Mensalidade',
    metaDescription: 'Veja o que está incluso na mensalidade do aluguel de câmeras: equipamentos, instalação, manutenção, troca de HD e o que é cobrado à parte no contrato.',
    h1: 'O que está incluso na mensalidade do aluguel de câmeras de segurança',
    category: 'Locação',
    readTime: '10 min de leitura',
    publishedDate: '2026-11-24',
    summary: 'Entenda item por item o que a mensalidade do aluguel de câmeras de segurança inclui, para que serve cada equipamento, o que a manutenção cobre, o que é cobrado à parte e como conferir tudo no contrato.',
    keywords: [
      'aluguel de câmeras o que está incluso',
      'o que inclui o aluguel de câmeras',
      'mensalidade aluguel de câmeras',
      'aluguel de câmeras manutenção incluída',
      'aluguel de câmeras instalação inclusa',
      'troca de hd aluguel de câmeras',
      'aluguel de câmeras de segurança',
    ],
    intro: 'A mensalidade do aluguel de câmeras de segurança inclui os equipamentos do sistema (câmeras IP, gravador NVR, HD e switch PoE), a instalação, a manutenção preventiva e corretiva, a troca de HD e o acesso pelo celular e pelo computador. Ficam à parte o acesso à nuvem, as câmeras 4G ou solares, o atendimento emergencial e a taxa de visita, que dependem de consulta. O valor parte de R$ 249 por mês por ponto de câmera IP. Este guia explica, item por item, o que cada parte da mensalidade significa na prática, quem cuida de quê durante o contrato, o que fazer quando algo falha e como conferir tudo antes de assinar. Em Curitiba e região, a Intelsecsul instala e mantém os sistemas alugados com a equipe técnica própria.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>O sistema completo está na mensalidade: câmeras IP, gravador (NVR), HD e switch PoE, além do que mais o projeto precisar.</li>
              <li>Instalação, manutenção preventiva e corretiva e troca de HD fazem parte do contrato.</li>
              <li>Você acompanha as imagens pelo celular e pelo computador, sem custo de equipamento.</li>
              <li>Nuvem, câmeras 4G ou solares, atendimento emergencial e taxa de visita são tratados à parte.</li>
              <li>O contrato deve listar o que está incluso; confira antes de assinar e peça por escrito o que faltar.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'O que a mensalidade do aluguel de câmeras inclui?',
        content: (
          <div className="space-y-4">
            <p>A mensalidade reúne o que, na compra, você pagaria em itens separados. A tabela mostra cada parte e o que ela significa na prática:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Item incluso</th>
                    <th className="text-left p-3 text-white font-bold">O que é na prática</th>
                    <th className="text-left p-3 text-white font-bold">Por que importa</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras IP e acessórios</td><td className="p-3">As câmeras do projeto, com suportes e o que for necessário para fixá-las</td><td className="p-3">Garante a cobertura dos pontos combinados</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Gravador (NVR)</td><td className="p-3">Equipamento que recebe e grava as imagens das câmeras</td><td className="p-3">É o cérebro do sistema; sem ele não há gravação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">HD</td><td className="p-3">Disco onde as gravações ficam guardadas</td><td className="p-3">Define por quanto tempo as imagens ficam disponíveis</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Switch PoE</td><td className="p-3">Distribui dados e energia às câmeras pelo cabo de rede</td><td className="p-3">Permite ligar cada câmera com um único cabo</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Montagem, ligação, configuração e testes feitos pela equipe técnica</td><td className="p-3">Dispensa o investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção preventiva e corretiva</td><td className="p-3">Revisões para evitar falhas e conserto quando algo falha</td><td className="p-3">Mantém o sistema funcionando durante o contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD</td><td className="p-3">Substituição do disco quando ele apresenta defeito</td><td className="p-3">Evita perder gravações por falha de armazenamento</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Acesso pelo celular e pelo computador</td><td className="p-3">Aplicativo e programa para ver imagens ao vivo e gravadas</td><td className="p-3">Permite acompanhar o local à distância</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para o passo a passo da contratação e os prazos, veja <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Para que serve cada equipamento do sistema?',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">Câmeras IP</h3>
            <p>As câmeras IP enviam o vídeo em formato digital pela rede. Podem ser fixas, dome, bullet ou de outros modelos, conforme o ambiente. Em cada ponto, o projeto define o tipo de câmera e o ângulo de visão.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Gravador (NVR) e HD</h3>
            <p>O NVR recebe as imagens de todas as câmeras e as grava no HD. A capacidade do disco, o número de câmeras e a forma de gravar influenciam por quanto tempo as imagens ficam guardadas. Se o gravador não reconhece o disco, veja <Link to="/blog/hd-do-dvr-nao-e-reconhecido-defeito-disco-cabo-ou-gravador/" className="text-white underline hover:text-slate-300">HD do DVR não é reconhecido: defeito no disco, cabo ou gravador</Link>.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Switch PoE</h3>
            <p>O switch PoE leva dados e energia pelo mesmo cabo de rede até a câmera, o que simplifica a instalação. O cabo de rede tem limite de alcance, que em geral é de 100 metros, e o projeto considera essa distância ao posicionar as câmeras.</p>
          </div>
        ),
      },
      {
        h2: 'O que a instalação inclui?',
        content: (
          <div className="space-y-4">
            <p>A instalação é feita pela equipe técnica e faz parte da mensalidade, sem investimento inicial. Em geral, ela envolve:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Avaliação do local e definição dos pontos de câmera.</li>
              <li>Instalação das câmeras e do cabeamento do projeto.</li>
              <li>Montagem do gravador, do HD e do switch.</li>
              <li>Configuração do sistema e ajuste do ângulo de cada câmera.</li>
              <li>Cadastro do acesso pelo celular e pelo computador.</li>
              <li>Testes de imagem e de gravação com você.</li>
            </ul>
            <p>Infraestruturas mais complexas, como grandes áreas ou muitos pontos, são avaliadas na visita técnica e podem alterar o valor. O projeto começa em até 5 dias após a assinatura do contrato.</p>
          </div>
        ),
      },
      {
        h2: 'O que a manutenção preventiva e corretiva cobre?',
        content: (
          <div className="space-y-4">
            <p>A manutenção tem duas frentes. A preventiva trata de evitar falhas, e a corretiva resolve o que deixou de funcionar. Em um sistema de câmeras, a rotina costuma passar por:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Conferência da imagem de cada câmera e do posicionamento.</li>
              <li>Verificação da gravação e do estado do HD.</li>
              <li>Revisão de conexões, cabos e fontes.</li>
              <li>Atualização e ajuste de configurações quando necessário.</li>
              <li>Conserto ou troca de equipamento com defeito, conforme o contrato.</li>
            </ul>
            <p>A frequência das visitas preventivas e a lista exata de itens ficam descritas no contrato. Peça esses dois pontos por escrito. Se uma câmera sair do ar, veja <Link to="/blog/camera-fora-do-ar-causas-solucoes/" className="text-white underline hover:text-slate-300">câmera fora do ar: causas e soluções</Link> para entender o que costuma acontecer.</p>
          </div>
        ),
      },
      {
        h2: 'O que não está incluso ou é tratado à parte?',
        content: (
          <div className="space-y-4">
            <p>Alguns recursos dependem do projeto e são tratados sob consulta. Conhecer a lista evita surpresa na hora de fechar:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Item</th>
                    <th className="text-left p-3 text-white font-bold">Como é tratado</th>
                    <th className="text-left p-3 text-white font-bold">O que perguntar</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acesso à nuvem</td><td className="p-3">Plano separado, sob consulta</td><td className="p-3">Preciso dele ou o gravador local basta?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras 4G ou solares</td><td className="p-3">Sob consulta</td><td className="p-3">Há pontos sem internet ou sem energia?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Atendimento emergencial</td><td className="p-3">Depende de disponibilidade técnica e de taxa</td><td className="p-3">Como funciona o chamado fora da rotina?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Visita técnica com deslocamento</td><td className="p-3">Consulte a taxa de visita</td><td className="p-3">A visita é cobrada se eu fechar o contrato?</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Infraestrutura complexa</td><td className="p-3">Avaliada na visita</td><td className="p-3">O que pode mudar o valor do projeto?</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Rescisão antes do prazo</td><td className="p-3">Multa proporcional, conforme o contrato</td><td className="p-3">Como é calculada no meu prazo?</td></tr>
                </tbody>
              </table>
            </div>
            <p>O aluguel também não inclui central de monitoramento: você acompanha as imagens pelo celular ou pelo computador, e a central que vigia as câmeras é um serviço de terceiros. Para entender o acesso pelo celular, veja <Link to="/blog/monitoramento-de-cameras-pelo-celular-como-configurar-e-evitar-falhas/" className="text-white underline hover:text-slate-300">como monitorar câmeras pelo celular sem falhas</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quem cuida de quê durante o contrato?',
        content: (
          <div className="space-y-4">
            <p>O aluguel divide as responsabilidades de forma clara. A tabela resume o que costuma ficar com cada lado:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Responsabilidade</th>
                    <th className="text-left p-3 text-white font-bold">Quem cuida</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Equipamentos, instalação e manutenção</td><td className="p-3">A empresa</td><td className="p-3">Conforme o contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD com defeito</td><td className="p-3">A empresa</td><td className="p-3">Prevista na mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Energia e internet do local</td><td className="p-3">Você</td><td className="p-3">Sem internet, o acesso pelo celular não funciona</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Avisar quando algo falhar</td><td className="p-3">Você</td><td className="p-3">Quanto antes, menor o tempo de imagem perdida</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Senhas e acesso ao aplicativo</td><td className="p-3">Você</td><td className="p-3">Compartilhe só com quem precisa</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Uso das imagens</td><td className="p-3">Você</td><td className="p-3">Defina quem vê e sinalize as áreas filmadas</td></tr>
                </tbody>
              </table>
            </div>
            <p>Se o local passar por obra ou mudança que mexa em cabos e pontos de energia, avise a empresa antes. Assim o sistema é ajustado sem perda de cobertura.</p>
          </div>
        ),
      },
      {
        h2: 'E se algo der errado durante o contrato?',
        content: (
          <div className="space-y-4">
            <p>A manutenção corretiva está no contrato, mas cada situação tem um caminho. Veja como costuma ser tratada:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Situação</th>
                    <th className="text-left p-3 text-white font-bold">Como costuma ser tratada</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmera sem imagem ou fora do ar</td><td className="p-3">Manutenção corretiva, com diagnóstico do ponto</td><td className="p-3">Informe o ponto e o horário em que parou</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">HD com defeito</td><td className="p-3">Troca de HD prevista no contrato</td><td className="p-3">Avise antes da troca para tentar salvar gravações importantes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Internet caiu</td><td className="p-3">A gravação continua no gravador; o acesso remoto volta com a conexão</td><td className="p-3">Verifique o roteador antes de abrir chamado</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Descarga elétrica, vandalismo ou mau uso</td><td className="p-3">Depende das regras do contrato</td><td className="p-3">Peça a regra por escrito antes de assinar</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Chamado fora da rotina</td><td className="p-3">Atendimento emergencial, sujeito a disponibilidade e taxa</td><td className="p-3">Combine como acionar a equipe</td></tr>
                </tbody>
              </table>
            </div>
            <p>Ao notar uma falha, siga esta ordem para ganhar tempo:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Anote o ponto de câmera afetado e o horário em que o problema começou.</li>
              <li>Confira se há energia no local e se a internet está funcionando.</li>
              <li>Não abra nem mexa no gravador, no switch ou nos cabos.</li>
              <li>Acione a empresa pelo canal combinado e informe o que você anotou.</li>
              <li>Se possível, salve as gravações importantes antes de qualquer troca de equipamento.</li>
            </ol>
            <p>Descargas elétricas são uma causa comum de perda de equipamento em dias de tempestade. Veja como reduzir o risco em <Link to="/blog/cameras-queimaram-depois-de-um-raio-como-evitar-nova-perda/" className="text-white underline hover:text-slate-300">câmeras queimaram depois de um raio: como evitar nova perda</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como conferir o que está incluso antes de assinar?',
        content: (
          <div className="space-y-4">
            <p>O contrato é o documento que vale. Antes de assinar, confira se ele traz de forma clara:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Lista de equipamentos por ponto e por local.</li>
              <li>Valor mensal por ponto e valor mensal total.</li>
              <li>Prazo do contrato e regras de rescisão antecipada.</li>
              <li>O que a manutenção preventiva e a corretiva cobrem.</li>
              <li>Frequência das visitas preventivas.</li>
              <li>Regras para troca de HD e de equipamentos com defeito.</li>
              <li>Itens cobrados à parte, como nuvem e atendimento emergencial.</li>
              <li>O que acontece com os equipamentos no fim do prazo, quando são retirados sem taxa.</li>
            </ul>
            <p>Se algo importante estiver só combinado de palavra, peça para incluir no contrato. Para entender como o valor é formado, leia <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao entender o que está incluso?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Supor que tudo está incluso sem ler a lista do contrato.</li>
              <li>Comparar propostas sem a relação completa de equipamentos e serviços.</li>
              <li>Não perguntar sobre dano por descarga elétrica, vandalismo ou mau uso.</li>
              <li>Esquecer que o acesso pelo celular depende da internet do local.</li>
              <li>Não combinar quem acompanha as imagens e quem guarda as senhas.</li>
              <li>Deixar para descobrir só no primeiro defeito como se pede o atendimento.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta com todos os itens detalhados?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e peça que a proposta traga a lista de equipamentos, o que a manutenção cobre e o que é cobrado à parte. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Se você já tem câmeras próprias e quer apenas manutenção, veja a <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-white underline hover:text-slate-300">manutenção de câmeras de segurança</Link> e o <Link to="/servicos/contrato-de-manutencao/" className="text-white underline hover:text-slate-300">contrato de manutenção</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'A instalação está inclusa na mensalidade?',
        answer: 'Sim. A instalação é feita pela equipe técnica e faz parte da mensalidade, sem investimento inicial. Infraestruturas mais complexas são avaliadas na visita técnica.',
      },
      {
        question: 'Quem paga a troca do HD?',
        answer: 'A troca de HD está incluída na mensalidade, conforme o contrato.',
      },
      {
        question: 'O aluguel inclui acesso à nuvem?',
        answer: 'Não. O acesso à nuvem é um plano à parte, sob consulta. O acesso pelo celular e pelo computador, por outro lado, está incluso.',
      },
      {
        question: 'O aluguel inclui central de monitoramento?',
        answer: 'Não. Você acompanha as imagens pelo celular ou pelo computador, e a central de monitoramento é um serviço de terceiros que não é oferecido pela Intelsecsul.',
      },
      {
        question: 'O atendimento emergencial está incluído?',
        answer: 'Ele depende de disponibilidade técnica e de taxa. A manutenção preventiva e corretiva prevista no contrato segue a rotina combinada.',
      },
      {
        question: 'Se uma câmera queimar por descarga elétrica, o aluguel cobre?',
        answer: 'Depende das regras do contrato. Peça essa informação por escrito antes de assinar.',
      },
    ],
    internalLink: {
      text: 'Quer saber o que o aluguel de câmeras inclui para o seu local? Descreva o ambiente pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber o que está incluso no aluguel de câmeras de segurança',
    ctaFinal: {
      title: 'Quer conhecer o que o aluguel inclui?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'cameras-de-seguranca-sem-investimento-inicial',
    slug: 'cameras-de-seguranca-sem-investimento-inicial',
    title: 'Câmeras de Segurança sem Investimento Inicial: Como Fazer',
    metaTitle: 'Câmeras de Segurança sem Investimento Inicial: Como Fazer',
    metaDescription: 'Veja como instalar câmeras de segurança sem investimento inicial: o que o aluguel inclui, o que continua sendo cobrado, prazos de contrato e como começar.',
    h1: 'Câmeras de segurança sem investimento inicial: como fazer',
    category: 'Locação',
    readTime: '9 min de leitura',
    publishedDate: '2026-11-28',
    summary: 'Entenda como ter câmeras de segurança sem investimento inicial pelo aluguel, o que muda no caixa em comparação com a compra, quais custos continuam existindo, como escolher o prazo e quais passos seguir para começar.',
    keywords: [
      'câmeras de segurança sem investimento inicial',
      'câmeras de segurança sem pagar entrada',
      'instalar câmeras sem comprar equipamento',
      'aluguel de câmeras sem investimento',
      'câmeras de segurança por mensalidade',
      'aluguel de câmeras de segurança',
    ],
    intro: 'Para instalar câmeras de segurança sem investimento inicial, o caminho é o aluguel: você não compra os equipamentos, a instalação faz parte da mensalidade e o valor parte de R$ 249 por mês por ponto de câmera IP. O sistema completo (câmeras IP, gravador NVR, HD e switch PoE), a manutenção preventiva e corretiva e o acesso pelo celular e pelo computador ficam dentro do contrato. Este guia mostra o que "sem investimento inicial" significa na prática, o que muda no caixa em comparação com a compra, quais custos ainda podem existir, como escolher o prazo e quais são os passos para começar. Em Curitiba e região, a Intelsecsul instala e mantém sistemas alugados com a equipe técnica própria.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Sem investimento inicial quer dizer que você não paga pelo sistema de uma só vez: câmeras, gravador, HD, switch e instalação entram na mensalidade.</li>
              <li>Isso não significa que o serviço é de graça: o gasto passa a ser mensal, durante o prazo do contrato.</li>
              <li>Alguns itens continuam à parte, como nuvem, câmeras 4G ou solares, atendimento emergencial e taxa de visita.</li>
              <li>Os prazos são de 6, 12, 24 e 36 meses, e os equipamentos são retirados sem taxa no fim do contrato.</li>
              <li>O projeto começa em até 5 dias após a assinatura.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'O que significa instalar câmeras sem investimento inicial?',
        content: (
          <div className="space-y-4">
            <p>Em uma compra, você paga de uma vez as câmeras, o gravador, o disco, o switch, os cabos e a mão de obra. No aluguel, esses itens passam a fazer parte da mensalidade. A tabela mostra o que muda em cada parte do sistema:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Item</th>
                    <th className="text-left p-3 text-white font-bold">Na compra</th>
                    <th className="text-left p-3 text-white font-bold">No aluguel</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras IP e acessórios</td><td className="p-3">Pagos de uma vez</td><td className="p-3">Dentro da mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Gravador (NVR) e HD</td><td className="p-3">Pagos de uma vez</td><td className="p-3">Dentro da mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Switch PoE</td><td className="p-3">Pago de uma vez</td><td className="p-3">Dentro da mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Mão de obra paga à parte</td><td className="p-3">Faz parte da mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Paga quando surge a necessidade</td><td className="p-3">Preventiva e corretiva previstas no contrato</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Troca de HD</td><td className="p-3">Compra de um disco novo</td><td className="p-3">Prevista no contrato</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para entender o passo a passo da contratação, veja <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais são as formas de ter câmeras sem pagar tudo de uma vez?',
        content: (
          <div className="space-y-4">
            <p>Existe mais de um caminho, e cada um tem vantagens e limites. Compare antes de decidir:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Caminho</th>
                    <th className="text-left p-3 text-white font-bold">Como funciona</th>
                    <th className="text-left p-3 text-white font-bold">Ponto de atenção</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Aluguel de câmeras</td><td className="p-3">Mensalidade por ponto, com equipamentos, instalação e manutenção</td><td className="p-3">Há prazo de contrato e multa proporcional na rescisão antecipada</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Compra parcelada</td><td className="p-3">Você compra o sistema e divide o pagamento</td><td className="p-3">O equipamento é seu, mas a manutenção e a troca de peças ficam por sua conta</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Começar com poucos pontos</td><td className="p-3">Instala só os pontos mais críticos e amplia depois</td><td className="p-3">A cobertura inicial é menor</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Aproveitar câmeras existentes</td><td className="p-3">Mantém o que funciona e troca só o que falhou</td><td className="p-3">Sistemas antigos podem ter custo alto de conserto</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para comparar com calma, leia <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras de segurança: comparação completa</Link> e consulte o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que muda no seu caixa ao longo do contrato?',
        content: (
          <div className="space-y-4">
            <p>O aluguel troca um grande gasto inicial por um valor mensal definido em contrato. A tabela mostra como isso aparece em cada momento:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Momento</th>
                    <th className="text-left p-3 text-white font-bold">Na compra</th>
                    <th className="text-left p-3 text-white font-bold">No aluguel</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Antes de começar</td><td className="p-3">Pagamento do sistema e da instalação</td><td className="p-3">Sem investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">No dia a dia</td><td className="p-3">Reparos e troca de peças quando surgem</td><td className="p-3">Manutenção e troca de HD previstas no contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Quando surge um defeito</td><td className="p-3">Custo avaliado caso a caso</td><td className="p-3">Manutenção corretiva dentro do contrato</td></tr>
                  <tr><td className="p-3 font-semibold text-white">No fim do período</td><td className="p-3">Equipamento próprio, que envelhece com o tempo</td><td className="p-3">Equipamentos retirados sem taxa no fim do prazo</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para entender como o valor mensal é formado, veja <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como começar a ter câmeras de segurança sem investimento inicial?',
        content: (
          <div className="space-y-4">
            <p>O processo é direto e começa pelo WhatsApp. Siga esta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Descreva o local: tipo de imóvel, áreas que precisam de câmera e se há internet disponível.</li>
              <li>Receba um diagnóstico gratuito pelo WhatsApp e, se for necessário, agende a visita técnica (consulte a taxa de visita).</li>
              <li>Defina o número de pontos de câmera e o prazo do contrato.</li>
              <li>Assine o contrato: o projeto começa em até 5 dias após a assinatura.</li>
              <li>Teste as imagens com a equipe técnica e configure o acesso pelo celular e pelo computador.</li>
            </ol>
            <p>A mensalidade parte de R$ 249 por mês por ponto de câmera IP. O valor final depende do número de pontos e das características do projeto.</p>
          </div>
        ),
      },
      {
        h2: 'Quais custos continuam existindo?',
        content: (
          <div className="space-y-4">
            <p>Sem investimento inicial não é o mesmo que sem custo. O gasto passa a ser mensal, e alguns itens são tratados à parte. Conhecer a lista evita surpresa:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Item</th>
                    <th className="text-left p-3 text-white font-bold">Como é tratado</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Mensalidade por ponto</td><td className="p-3">Parte de R$ 249 por mês por ponto de câmera IP</td><td className="p-3">Valor final conforme o projeto</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Internet e energia do local</td><td className="p-3">Por sua conta</td><td className="p-3">Sem internet, o acesso pelo celular não funciona</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acesso à nuvem</td><td className="p-3">Plano separado, sob consulta</td><td className="p-3">Pergunte se você precisa dele</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmeras 4G ou solares</td><td className="p-3">Sob consulta</td><td className="p-3">Indicadas para pontos sem internet ou sem energia</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Visita técnica com deslocamento</td><td className="p-3">Consulte a taxa de visita</td><td className="p-3">Pergunte como funciona no seu caso</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Atendimento emergencial</td><td className="p-3">Depende de disponibilidade técnica e de taxa</td><td className="p-3">Fora da rotina de manutenção</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Infraestrutura complexa</td><td className="p-3">Avaliada na visita técnica</td><td className="p-3">Pode alterar o valor do projeto</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para ver item por item o que a mensalidade cobre, leia <Link to="/blog/aluguel-de-cameras-o-que-esta-incluso-na-mensalidade/" className="text-white underline hover:text-slate-300">aluguel de câmeras: o que está incluso na mensalidade</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Qual prazo de contrato escolher?',
        content: (
          <div className="space-y-4">
            <p>Os prazos de contrato são de 6, 12, 24 e 36 meses. A escolha depende de quanto tempo você precisa do sistema:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil</th>
                    <th className="text-left p-3 text-white font-bold">Prazo mais comum</th>
                    <th className="text-left p-3 text-white font-bold">Por que</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obras e canteiros</td><td className="p-3">6 a 12 meses</td><td className="p-3">Acompanha a duração da obra</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Empresas</td><td className="p-3">24 a 36 meses</td><td className="p-3">Uso contínuo e custo mensal estável</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Residências e outros locais</td><td className="p-3">Analisado caso a caso</td><td className="p-3">Depende do projeto e do tempo de uso</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em caso de rescisão antes do prazo, a multa é proporcional, conforme o contrato. No fim do período, os equipamentos são retirados sem taxa. Peça as duas regras por escrito antes de assinar.</p>
          </div>
        ),
      },
      {
        h2: 'Quando começar sem investimento inicial vale a pena?',
        content: (
          <div className="space-y-4">
            <p>O aluguel costuma fazer sentido nestas situações:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você quer proteger o local sem imobilizar dinheiro em equipamento.</li>
              <li>Prefere um valor mensal definido em contrato a arcar com conserto e troca de peças.</li>
              <li>Precisa de instalação rápida, com início do projeto em até 5 dias após a assinatura.</li>
              <li>O uso é por tempo determinado, como uma obra.</li>
              <li>Quer manutenção preventiva, corretiva e troca de HD dentro do contrato.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quando a compra pode fazer mais sentido?',
        content: (
          <div className="space-y-4">
            <p>O aluguel não é a melhor escolha em todos os casos. A compra pode ser mais adequada quando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você pretende usar o sistema por muitos anos e tem verba disponível.</li>
              <li>Quer ser dono do equipamento.</li>
              <li>Já tem câmeras e infraestrutura em bom estado e precisa apenas de manutenção.</li>
            </ul>
            <p>Se já tem câmeras próprias, veja a <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-white underline hover:text-slate-300">manutenção de câmeras de segurança</Link> e o <Link to="/servicos/contrato-de-manutencao/" className="text-white underline hover:text-slate-300">contrato de manutenção</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como definir quantos pontos de câmera instalar no início?',
        content: (
          <div className="space-y-4">
            <p>Como a mensalidade é calculada por ponto, vale priorizar o que mais importa. Uma boa ordem de prioridade costuma ser:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Entradas e saídas principais do local.</li>
              <li>Garagem, quintal e áreas de passagem.</li>
              <li>Pontos onde ficam mercadorias, caixa ou equipamentos de valor.</li>
              <li>Cantos cegos que as primeiras câmeras não alcançam.</li>
            </ul>
            <p>A visita técnica ajuda a definir o ângulo e a quantidade de câmeras para o seu caso. Para ter uma referência, leia <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa/" className="text-white underline hover:text-slate-300">quantas câmeras de segurança preciso para minha casa</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como acompanhar as imagens depois da instalação?',
        content: (
          <div className="space-y-4">
            <p>Você acompanha as câmeras ao vivo e as gravações pelo celular e pelo computador. O aluguel não inclui central de monitoramento: quem acompanha as imagens é você ou quem você autorizar. Para configurar o acesso e evitar falhas, veja <Link to="/blog/monitoramento-de-cameras-pelo-celular-como-configurar-e-evitar-falhas/" className="text-white underline hover:text-slate-300">como monitorar câmeras pelo celular sem falhas</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que preparar antes da visita técnica?',
        content: (
          <div className="space-y-4">
            <p>Algumas informações aceleram a definição do projeto e evitam idas e vindas. Antes da visita, reúna:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Planta ou fotos do local, mostrando as áreas que precisam de câmera.</li>
              <li>Lista dos pontos que você considera prioritários.</li>
              <li>Informação sobre a internet disponível no local e onde fica o roteador.</li>
              <li>Indicação de onde o gravador pode ficar, de preferência em local seguro e ventilado.</li>
              <li>Prazo estimado de uso, para ajudar na escolha do contrato.</li>
              <li>Quem vai receber a equipe e acompanhar os testes no dia da instalação.</li>
            </ul>
            <p>Com essas informações em mãos, o diagnóstico pelo WhatsApp fica mais preciso e a visita técnica rende mais.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao contratar câmeras sem investimento inicial?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Achar que não haverá nenhum custo, esquecendo da mensalidade e dos itens à parte.</li>
              <li>Escolher o prazo sem considerar o tempo real de uso do sistema.</li>
              <li>Comparar propostas sem a lista completa de equipamentos e serviços.</li>
              <li>Não confirmar a regra de rescisão antecipada por escrito.</li>
              <li>Contratar pontos demais no início sem avaliar o que é prioridade.</li>
              <li>Esquecer que o acesso pelo celular depende da internet do local.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta de aluguel de câmeras?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e informe quantos pontos imagina, se há internet e por quanto tempo pretende usar o sistema. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Peça que a proposta traga a lista de equipamentos, o valor mensal por ponto, o prazo, a regra de rescisão antecipada e os itens cobrados à parte. Se algo importante estiver combinado só de palavra, peça para incluir no contrato.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'É possível instalar câmeras de segurança sem investimento inicial?',
        answer: 'Sim, pelo aluguel. A instalação faz parte da mensalidade, que parte de R$ 249 por mês por ponto de câmera IP. Visita técnica com deslocamento e infraestrutura complexa são avaliadas à parte.',
      },
      {
        question: 'Sem investimento inicial significa que é de graça?',
        answer: 'Não. Você não compra os equipamentos, mas paga a mensalidade enquanto durar o contrato.',
      },
      {
        question: 'Qual é o prazo do contrato de aluguel?',
        answer: 'Os prazos são de 6, 12, 24 e 36 meses. Obras costumam ficar entre 6 e 12 meses, e empresas entre 24 e 36.',
      },
      {
        question: 'O que acontece com os equipamentos no fim do contrato?',
        answer: 'Os equipamentos são retirados sem taxa ao final do prazo.',
      },
      {
        question: 'Em quanto tempo as câmeras são instaladas?',
        answer: 'O projeto começa em até 5 dias após a assinatura do contrato. Infraestruturas mais complexas são avaliadas na visita técnica.',
      },
      {
        question: 'Posso encerrar o contrato antes do prazo?',
        answer: 'Pode haver rescisão antecipada com multa proporcional, conforme o contrato. Peça a regra por escrito antes de assinar.',
      },
    ],
    internalLink: {
      text: 'Quer ter câmeras de segurança sem investimento inicial? Descreva o local pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero instalar câmeras de segurança sem investimento inicial',
    ctaFinal: {
      title: 'Quer câmeras sem investimento inicial?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'preco-por-ponto-de-camera-como-o-valor-mensal-se-forma',
    slug: 'preco-por-ponto-de-camera-como-o-valor-mensal-se-forma',
    title: 'Preço por Ponto de Câmera: Como o Valor Mensal Se Forma',
    metaTitle: 'Preço por Ponto de Câmera: Como o Valor Mensal Se Forma',
    metaDescription: 'Entenda o preço por ponto de câmera no aluguel: o que é um ponto, o que já está incluso, o que muda o valor mensal e como comparar propostas.',
    h1: 'Preço por ponto de câmera: como o valor mensal do aluguel se forma',
    category: 'Locação',
    readTime: '9 min de leitura',
    publishedDate: '2026-11-28',
    summary: 'Veja o que é um ponto de câmera, por que o aluguel é cobrado por ponto, o que já vem dentro do valor, quais fatores mudam a mensalidade e como comparar propostas pelo mesmo critério.',
    keywords: [
      'preço por ponto de câmera',
      'valor por ponto de câmera',
      'aluguel de câmeras por ponto',
      'como é calculado o aluguel de câmeras',
      'mensalidade por ponto de câmera',
      'ponto de câmera de segurança',
      'aluguel de câmeras de segurança',
    ],
    intro: 'No aluguel de câmeras de segurança IP, o preço é definido por ponto de câmera, e o valor parte de R$ 249 por mês por ponto. Esse valor já inclui a câmera, o sistema que o projeto precisar (como gravador NVR, HD e switch PoE), a instalação e a manutenção preventiva e corretiva. O total da mensalidade depende de quantos pontos o local tem e de como o projeto é montado. Este guia explica o que é um ponto de câmera, o que já vem dentro do valor, o que faz a mensalidade subir ou descer, como estimar o número de pontos do seu local e como comparar propostas sem se confundir. Em Curitiba e região, a Intelsecsul define o valor exato depois de analisar o ambiente.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Um ponto é cada local onde uma câmera fica instalada e funcionando, com tudo o que ela precisa para gravar e transmitir imagens.</li>
              <li>O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas.</li>
              <li>Gravador, HD e switch não são cobrados à parte: fazem parte da mensalidade.</li>
              <li>Número de pontos, tipo de ambiente, infraestrutura e prazo ajudam a definir o valor final.</li>
              <li>Para comparar propostas, use sempre os mesmos critérios, e não apenas o menor valor por ponto.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'O que é um ponto de câmera e por que o aluguel é cobrado por ponto?',
        content: (
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-white">O que conta como um ponto</h3>
            <p>Um ponto de câmera é cada posição do local que recebe uma câmera, com o cabeamento, a configuração e o ajuste de ângulo necessários para ela funcionar. Se o projeto prevê quatro câmeras, são quatro pontos, mesmo que todas gravem no mesmo gravador.</p>
            <h3 className="text-lg sm:text-xl font-bold text-white pt-2">Por que cobrar por ponto</h3>
            <p>A cobrança por ponto deixa o valor fácil de entender e de ajustar. Quem precisa de poucas câmeras paga por poucos pontos, e quem precisa de mais cobertura acrescenta pontos. Assim, a mensalidade acompanha o tamanho real do projeto, e você consegue comparar propostas pela mesma unidade.</p>
            <p>Para entender o passo a passo do contrato, veja <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que já está incluso no valor por ponto?',
        content: (
          <div className="space-y-4">
            <p>O valor mensal reúne o que, na compra, seria pago em itens separados. A tabela mostra como cada parte entra na conta:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Parte do sistema</th>
                    <th className="text-left p-3 text-white font-bold">Como entra no valor</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Câmera IP e acessórios</td><td className="p-3">Dentro da mensalidade</td><td className="p-3">Tipo definido conforme o ambiente</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Gravador (NVR), HD e switch PoE</td><td className="p-3">Dentro da mensalidade</td><td className="p-3">Não são cobrados à parte</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Faz parte da mensalidade</td><td className="p-3">Sem investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção preventiva e corretiva</td><td className="p-3">Prevista no contrato</td><td className="p-3">Conforme as regras do contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD</td><td className="p-3">Prevista no contrato</td><td className="p-3">Substituição quando o disco apresenta defeito</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Acesso pelo celular e pelo computador</td><td className="p-3">Dentro da mensalidade</td><td className="p-3">Depende da internet do local</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para ver item por item, leia <Link to="/blog/aluguel-de-cameras-o-que-esta-incluso-na-mensalidade/" className="text-white underline hover:text-slate-300">aluguel de câmeras: o que está incluso na mensalidade</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que faz o valor por ponto mudar?',
        content: (
          <div className="space-y-4">
            <p>O valor de partida é uma referência. O número final é definido depois de conhecer o local, porque alguns fatores mudam o projeto:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Fator</th>
                    <th className="text-left p-3 text-white font-bold">Como pode influenciar o valor</th>
                    <th className="text-left p-3 text-white font-bold">O que informar na proposta</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Número de pontos</td><td className="p-3">Define o total da mensalidade</td><td className="p-3">Áreas que precisam de câmera</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tipo de ambiente</td><td className="p-3">Áreas externas, galpões ou locais amplos pedem projetos diferentes</td><td className="p-3">Se o local é interno, externo ou misto</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Infraestrutura</td><td className="p-3">Distâncias, passagem de cabos e condições do local podem alterar o projeto</td><td className="p-3">Tamanho do terreno e dificuldades de acesso</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Projeto comercial ou industrial</td><td className="p-3">Pode custar mais, conforme a infraestrutura do local</td><td className="p-3">Atividade e tamanho do local</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Prazo do contrato</td><td className="p-3">Faz parte da proposta, com opções de 6, 12, 24 e 36 meses</td><td className="p-3">Por quanto tempo você pretende usar o sistema</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Itens sob consulta</td><td className="p-3">Nuvem, câmeras 4G ou solares e outros recursos são tratados à parte</td><td className="p-3">Se há pontos sem internet ou sem energia</td></tr>
                </tbody>
              </table>
            </div>
            <p>Por isso, evite fechar uma conta só com o valor de partida. Descreva o local e peça o valor por ponto e o total da mensalidade por escrito.</p>
          </div>
        ),
      },
      {
        h2: 'Como estimar quantos pontos o seu local precisa?',
        content: (
          <div className="space-y-4">
            <p>Chegar a uma estimativa antes de pedir proposta ajuda a conversar com mais segurança. Siga esta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Liste as áreas que precisam de imagem: entradas, garagem, quintal, caixa, estoque, corredores.</li>
              <li>Marque quais são prioritárias e quais podem esperar.</li>
              <li>Defina quantas câmeras cada área precisa para ser vista sem pontos cegos.</li>
              <li>Some os pontos e anote onde ficaria o gravador e como é a internet do local.</li>
              <li>Envie essa lista pelo WhatsApp e confirme o número final na visita técnica.</li>
            </ol>
            <p>Para ter uma referência por tipo de imóvel, leia <Link to="/blog/quantas-cameras-de-seguranca-preciso-para-minha-casa/" className="text-white underline hover:text-slate-300">quantas câmeras de segurança preciso para minha casa</Link>. Para comércios e empresas, a visita técnica confirma o número final.</p>
          </div>
        ),
      },
      {
        h2: 'Como comparar propostas pelo mesmo critério?',
        content: (
          <div className="space-y-4">
            <p>Dois orçamentos com valores diferentes por ponto podem não ser comparáveis. Antes de decidir, coloque as propostas lado a lado com estes critérios:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério</th>
                    <th className="text-left p-3 text-white font-bold">Pergunta para fazer</th>
                    <th className="text-left p-3 text-white font-bold">Por que importa</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Valor por ponto</td><td className="p-3">É o valor mensal por ponto e qual é o total mensal?</td><td className="p-3">Evita comparar números diferentes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Equipamentos</td><td className="p-3">Gravador, HD e switch estão inclusos?</td><td className="p-3">Itens à parte aumentam o custo real</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Tipo de câmera</td><td className="p-3">Qual modelo e qual finalidade em cada ponto?</td><td className="p-3">Câmeras diferentes entregam imagens diferentes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Está inclusa ou é cobrada à parte?</td><td className="p-3">Muda o investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Preventiva e corretiva estão previstas?</td><td className="p-3">Define quem paga o conserto</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Prazo e rescisão</td><td className="p-3">Qual é o prazo e como é a multa antecipada?</td><td className="p-3">Afeta o compromisso assumido</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Itens à parte</td><td className="p-3">O que é cobrado além da mensalidade?</td><td className="p-3">Mostra o custo completo</td></tr>
                </tbody>
              </table>
            </div>
            <p>Se uma proposta tiver valor por ponto muito menor, confira o que ficou de fora. Pode ser que instalação, manutenção ou HD estejam fora do preço.</p>
          </div>
        ),
      },
      {
        h2: 'Quais custos ficam fora do valor por ponto?',
        content: (
          <div className="space-y-4">
            <p>Alguns itens dependem do projeto e são tratados à parte. Conhecer a lista evita surpresa:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Acesso à nuvem, em plano separado e sob consulta.</li>
              <li>Câmeras 4G ou solares, indicadas para pontos sem internet ou sem energia.</li>
              <li>Atendimento emergencial, sujeito à disponibilidade técnica e à taxa.</li>
              <li>Visita técnica com deslocamento, com taxa de visita sob consulta.</li>
              <li>Infraestrutura complexa, avaliada na visita e que pode alterar o valor.</li>
            </ul>
            <p>O aluguel também não inclui central de monitoramento: você acompanha as imagens pelo celular ou pelo computador, e a central que vigia as câmeras é um serviço de terceiros.</p>
          </div>
        ),
      },
      {
        h2: 'Como o prazo do contrato entra na conta?',
        content: (
          <div className="space-y-4">
            <p>O prazo faz parte da proposta e ajuda a definir o tipo de contrato. Veja como costuma ser usado:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil</th>
                    <th className="text-left p-3 text-white font-bold">Prazo mais comum</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obras e canteiros</td><td className="p-3">6 a 12 meses</td><td className="p-3">Acompanha a duração da obra</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Empresas</td><td className="p-3">24 a 36 meses</td><td className="p-3">Uso contínuo e custo mensal definido</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Residências e outros locais</td><td className="p-3">Analisado caso a caso</td><td className="p-3">Depende do projeto e do tempo de uso</td></tr>
                </tbody>
              </table>
            </div>
            <p>Os prazos são de 6, 12, 24 e 36 meses. Em caso de rescisão antes do prazo, a multa é proporcional, conforme o contrato. No fim do período, os equipamentos são retirados sem taxa.</p>
          </div>
        ),
      },
      {
        h2: 'O preço por ponto compensa em comparação com a compra?',
        content: (
          <div className="space-y-4">
            <p>Depende do tempo de uso, do tamanho do sistema e da forma como você prefere gastar. Na compra, você paga tudo de uma vez e depois cuida de conserto e troca de peças. No aluguel, o gasto é mensal, e a manutenção está no contrato.</p>
            <p>Para um estudo completo, leia <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras de segurança: comparação completa</Link> e veja o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>. Se a dúvida é sobre começar sem desembolso inicial, leia <Link to="/blog/cameras-de-seguranca-sem-investimento-inicial/" className="text-white underline hover:text-slate-300">câmeras de segurança sem investimento inicial: como fazer</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como o preço por ponto aparece em cada tipo de local?',
        content: (
          <div className="space-y-4">
            <p>O número de pontos e as exigências mudam de um local para outro. Em linhas gerais:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Casas costumam concentrar os pontos em entradas, garagem e quintal.</li>
              <li>Comércios dão prioridade a caixa, estoque, acessos e áreas de atendimento. Veja as <Link to="/servicos/cameras-de-seguranca/comercial/" className="text-white underline hover:text-slate-300">câmeras de segurança para comércio</Link>.</li>
              <li>Condomínios trabalham com áreas comuns, portarias e garagens. Veja as <Link to="/servicos/cameras-de-seguranca/condominio/" className="text-white underline hover:text-slate-300">câmeras de segurança para condomínio</Link>.</li>
              <li>Obras precisam de prazo curto e flexível, e o contrato acompanha a duração da obra.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais perguntas fazer antes de fechar o valor?',
        content: (
          <div className="space-y-4">
            <p>Leve esta lista para a conversa com qualquer empresa e confira se as respostas estão no contrato:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Qual é o valor mensal por ponto e qual é o total mensal do projeto?</li>
              <li>Quais equipamentos fazem parte da mensalidade?</li>
              <li>A instalação é cobrada à parte?</li>
              <li>O que a manutenção preventiva e a corretiva cobrem?</li>
              <li>Qual é o prazo e como funciona a rescisão antecipada?</li>
              <li>O que é cobrado além da mensalidade?</li>
              <li>O que acontece com os equipamentos no fim do contrato?</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao analisar o preço por ponto?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Comparar só o valor por ponto, sem olhar o que está incluso.</li>
              <li>Esquecer que o total depende do número de pontos.</li>
              <li>Fechar o contrato sem conferir o prazo e a regra de rescisão.</li>
              <li>Contratar pontos demais sem definir as prioridades.</li>
              <li>Deixar de perguntar o que é cobrado à parte.</li>
              <li>Esperar que o valor de partida seja o preço final de qualquer projeto.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta com o valor por ponto detalhado?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e informe quantos pontos imagina, se há internet e por quanto tempo pretende usar o sistema. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Peça que a proposta traga o valor mensal por ponto, o total mensal, a lista de equipamentos e serviços, o prazo, a regra de rescisão e os itens cobrados à parte. Para ver como o custo é montado em um caso real, leia <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'O que é um ponto de câmera?',
        answer: 'É cada posição do local que recebe uma câmera, com o cabeamento, a configuração e o ajuste necessários para ela funcionar. A mensalidade é calculada pelo número de pontos.',
      },
      {
        question: 'Quanto custa cada ponto de câmera no aluguel?',
        answer: 'O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas. O valor final depende do projeto e é definido depois de analisar o local.',
      },
      {
        question: 'Gravador, HD e switch são cobrados à parte?',
        answer: 'Não. O sistema completo, incluindo gravador NVR, HD e switch PoE, faz parte da mensalidade.',
      },
      {
        question: 'A instalação é cobrada à parte?',
        answer: 'Não. A instalação faz parte da mensalidade, sem investimento inicial. Infraestruturas mais complexas são avaliadas na visita técnica e podem alterar o valor.',
      },
      {
        question: 'O prazo do contrato muda o valor?',
        answer: 'O prazo faz parte da proposta, com opções de 6, 12, 24 e 36 meses. Peça o valor por ponto e o total mensal para o prazo que você pretende contratar.',
      },
      {
        question: 'Projetos comerciais e industriais têm o mesmo valor por ponto?',
        answer: 'Esses projetos podem custar mais, conforme a infraestrutura do local. O valor é definido depois da análise do ambiente.',
      },
    ],
    internalLink: {
      text: 'Quer saber o valor mensal para o seu local? Descreva o ambiente pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber o valor por ponto de câmera no aluguel',
    ctaFinal: {
      title: 'Quer saber o valor para o seu local?',
      text: 'Descreva o ambiente pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'contrato-de-aluguel-de-cameras-prazos-6-a-36-meses',
    slug: 'contrato-de-aluguel-de-cameras-prazos-6-a-36-meses',
    title: 'Contrato de Aluguel de Câmeras: Prazos de 6 a 36 Meses',
    metaTitle: 'Contrato de Aluguel de Câmeras: Prazos de 6 a 36 Meses',
    metaDescription: 'Entenda o contrato de aluguel de câmeras: prazos de 6, 12, 24 e 36 meses, rescisão antecipada, fim do contrato e o que conferir antes de assinar.',
    h1: 'Contrato de aluguel de câmeras: prazos de 6 a 36 meses e o que conferir',
    category: 'Locação',
    readTime: '9 min de leitura',
    publishedDate: '2026-11-28',
    summary: 'Veja como funciona o contrato de aluguel de câmeras de segurança: os prazos de 6, 12, 24 e 36 meses, como escolher o seu, o que acontece na rescisão antecipada e no fim do contrato e o que conferir antes de assinar.',
    keywords: [
      'contrato de aluguel de câmeras',
      'prazo contrato aluguel de câmeras',
      'contrato de aluguel de câmeras de segurança',
      'rescisão contrato aluguel de câmeras',
      'aluguel de câmeras 12 meses',
      'aluguel de câmeras 24 meses',
      'aluguel de câmeras de segurança',
    ],
    intro: 'O contrato de aluguel de câmeras de segurança tem prazos de 6, 12, 24 ou 36 meses. Obras costumam usar de 6 a 12 meses, empresas de 24 a 36 meses, e os demais locais são analisados caso a caso. Em caso de rescisão antes do prazo, a multa é proporcional, e os equipamentos são retirados sem taxa no fim do contrato. O projeto começa em até 5 dias após a assinatura. Este guia explica o que o contrato define, como escolher o prazo, o que acontece na rescisão antecipada e no fim do período e o que conferir antes de assinar. Em Curitiba e região, a Intelsecsul apresenta a proposta e o contrato depois de analisar o local.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Os prazos são de 6, 12, 24 e 36 meses, e a escolha depende do tempo de uso do sistema.</li>
              <li>A mensalidade parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas.</li>
              <li>Rescisão antes do prazo tem multa proporcional, conforme o contrato.</li>
              <li>No fim do prazo, os equipamentos são retirados sem taxa.</li>
              <li>Leia o contrato inteiro e peça por escrito tudo o que foi combinado de palavra.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'O que o contrato de aluguel de câmeras define?',
        content: (
          <div className="space-y-4">
            <p>O contrato é o documento que vale na relação entre você e a empresa. Ele reúne as regras do aluguel, e a tabela mostra o que cada parte costuma definir:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Parte do contrato</th>
                    <th className="text-left p-3 text-white font-bold">O que define</th>
                    <th className="text-left p-3 text-white font-bold">Por que conferir</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Equipamentos</td><td className="p-3">Lista de câmeras, gravador, HD, switch e o que o projeto precisar</td><td className="p-3">Mostra o que está dentro da mensalidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Valor mensal</td><td className="p-3">Valor por ponto e total mensal</td><td className="p-3">Evita diferença entre proposta e contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Prazo</td><td className="p-3">Duração do contrato em meses</td><td className="p-3">Define por quanto tempo você assume o compromisso</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">O que a preventiva e a corretiva cobrem</td><td className="p-3">Define quem resolve falhas</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Rescisão antecipada</td><td className="p-3">Multa proporcional</td><td className="p-3">Mostra o custo de encerrar antes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Fim do contrato</td><td className="p-3">Retirada dos equipamentos sem taxa</td><td className="p-3">Evita dúvida na hora de encerrar</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Itens à parte</td><td className="p-3">Nuvem, câmeras 4G ou solares e atendimento emergencial</td><td className="p-3">Mostra o que não está na mensalidade</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para entender o passo a passo da contratação, veja <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais prazos de contrato existem?',
        content: (
          <div className="space-y-4">
            <p>Os prazos são de 6, 12, 24 e 36 meses. Cada um atende a um tipo de uso:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Prazo</th>
                    <th className="text-left p-3 text-white font-bold">Para quem costuma servir</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">6 meses</td><td className="p-3">Obras e usos por tempo determinado</td><td className="p-3">Acompanha a duração da obra</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">12 meses</td><td className="p-3">Obras mais longas e projetos com prazo definido</td><td className="p-3">Obras costumam ficar entre 6 e 12 meses</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">24 meses</td><td className="p-3">Empresas com uso contínuo</td><td className="p-3">Empresas costumam contratar entre 24 e 36 meses</td></tr>
                  <tr><td className="p-3 font-semibold text-white">36 meses</td><td className="p-3">Empresas com uso contínuo e longo</td><td className="p-3">Custo mensal definido por mais tempo</td></tr>
                </tbody>
              </table>
            </div>
            <p>Residências, condomínios e outros locais são analisados caso a caso, de acordo com o projeto e com o tempo de uso previsto.</p>
          </div>
        ),
      },
      {
        h2: 'Como escolher o prazo do contrato?',
        content: (
          <div className="space-y-4">
            <p>Não existe prazo certo para todos. Pense no tempo real de uso e siga esta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Estime por quanto tempo você precisa do sistema: uma obra, um período definido ou uso contínuo.</li>
              <li>Considere se o local pode mudar de endereço ou de atividade durante o contrato.</li>
              <li>Compare o valor mensal para os prazos possíveis, pedindo a proposta por escrito.</li>
              <li>Confira a regra de rescisão antecipada para o prazo escolhido.</li>
              <li>Escolha o prazo que combina com o seu uso, e não apenas o menor valor mensal.</li>
            </ol>
            <p>Para entender como o valor mensal é formado, leia <Link to="/blog/preco-por-ponto-de-camera-como-o-valor-mensal-se-forma/" className="text-white underline hover:text-slate-300">preço por ponto de câmera: como o valor mensal se forma</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Qual prazo faz mais sentido para obras, empresas, condomínios e casas?',
        content: (
          <div className="space-y-4">
            <p>Cada perfil tem necessidades diferentes, e o prazo precisa acompanhar o uso real do sistema:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Obras: prazos de 6 a 12 meses acompanham o cronograma. Combine o que acontece se a obra terminar antes ou atrasar.</li>
              <li>Empresas: prazos de 24 a 36 meses combinam com uso contínuo e dão estabilidade ao custo mensal.</li>
              <li>Condomínios: analisados caso a caso, de acordo com as áreas comuns, o número de pontos e o tempo de uso. Veja as <Link to="/servicos/cameras-de-seguranca/condominio/" className="text-white underline hover:text-slate-300">câmeras de segurança para condomínio</Link>.</li>
              <li>Residências: analisadas caso a caso, conforme o tempo em que você pretende usar o sistema no local.</li>
            </ul>
            <p>Se o seu caso não se encaixa em nenhum deles, descreva a situação pelo WhatsApp e o prazo é definido junto com o projeto.</p>
          </div>
        ),
      },
      {
        h2: 'O que acontece se eu quiser encerrar antes do prazo?',
        content: (
          <div className="space-y-4">
            <p>A rescisão antecipada é possível, com multa proporcional, conforme o contrato. Como o cálculo depende do prazo contratado e do tempo restante, peça a regra por escrito. A tabela mostra o que perguntar:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Situação</th>
                    <th className="text-left p-3 text-white font-bold">Como funciona</th>
                    <th className="text-left p-3 text-white font-bold">O que pedir por escrito</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Encerrar antes do prazo</td><td className="p-3">Multa proporcional, conforme o contrato</td><td className="p-3">Como é calculada e a partir de quando vale</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Mudança de endereço</td><td className="p-3">Depende do que estiver previsto no contrato</td><td className="p-3">O que fazer com o sistema instalado</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obra que termina antes</td><td className="p-3">Depende do contrato</td><td className="p-3">Regra para o encerramento antecipado</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Fim do prazo</td><td className="p-3">Equipamentos retirados sem taxa</td><td className="p-3">Data e forma da retirada</td></tr>
                </tbody>
              </table>
            </div>
            <p>Quanto mais claro o contrato, menor a chance de surpresa. Se tiver dúvida sobre o texto, peça esclarecimento antes de assinar ou consulte um advogado de sua confiança.</p>
          </div>
        ),
      },
      {
        h2: 'O que acontece no fim do contrato?',
        content: (
          <div className="space-y-4">
            <p>No fim do prazo, os equipamentos são retirados sem taxa. Para o encerramento ocorrer sem problemas, prepare-se com antecedência:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Combine com a empresa a data da retirada.</li>
              <li>Salve as gravações importantes antes que o gravador seja retirado.</li>
              <li>Avise quem usa o acesso pelo celular de que ele será encerrado.</li>
              <li>Se quiser continuar usando o sistema, converse antes do fim do prazo.</li>
              <li>Confirme por escrito o encerramento do contrato.</li>
            </ul>
            <p>Decidir com antecedência se o sistema continua ou não evita correria na data da retirada.</p>
          </div>
        ),
      },
      {
        h2: 'O que o contrato precisa trazer sobre equipamentos e manutenção?',
        content: (
          <div className="space-y-4">
            <p>A mensalidade inclui o sistema completo, a instalação, a manutenção preventiva e corretiva e a troca de HD. Confira se o contrato descreve:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Lista de equipamentos por ponto e por local.</li>
              <li>O que a manutenção preventiva cobre e com que frequência.</li>
              <li>Como pedir a manutenção corretiva e qual é o prazo de atendimento.</li>
              <li>Regra para a troca de HD com defeito.</li>
              <li>Quem cuida da energia e da internet do local.</li>
              <li>Regra para dano por descarga elétrica, vandalismo ou mau uso.</li>
            </ul>
            <p>Para ver item por item o que a mensalidade inclui, leia <Link to="/blog/aluguel-de-cameras-o-que-esta-incluso-na-mensalidade/" className="text-white underline hover:text-slate-300">aluguel de câmeras: o que está incluso na mensalidade</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais etapas vão da proposta à instalação?',
        content: (
          <div className="space-y-4">
            <p>Entender o caminho ajuda a planejar o início do sistema. A tabela resume as etapas:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Etapa</th>
                    <th className="text-left p-3 text-white font-bold">O que acontece</th>
                    <th className="text-left p-3 text-white font-bold">O que conferir</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Proposta</td><td className="p-3">Você descreve o local e recebe o valor por ponto</td><td className="p-3">Total mensal e itens à parte</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Visita técnica</td><td className="p-3">A equipe avalia o local, quando necessário</td><td className="p-3">Consulte a taxa de visita</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Assinatura</td><td className="p-3">Você assina o contrato do prazo escolhido</td><td className="p-3">Prazo, rescisão e lista de equipamentos</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Início do projeto</td><td className="p-3">Em até 5 dias após a assinatura</td><td className="p-3">Data combinada para a instalação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação e testes</td><td className="p-3">A equipe instala e testa com você</td><td className="p-3">Imagem e gravação em cada ponto</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Acesso</td><td className="p-3">Configuração para o celular e o computador</td><td className="p-3">Quem terá acesso e senhas</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para o caso de quem quer começar sem desembolso, veja <Link to="/blog/cameras-de-seguranca-sem-investimento-inicial/" className="text-white underline hover:text-slate-300">câmeras de segurança sem investimento inicial: como fazer</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais itens ficam fora da mensalidade?',
        content: (
          <div className="space-y-4">
            <p>Alguns recursos dependem do projeto e são tratados à parte:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Acesso à nuvem, em plano separado e sob consulta.</li>
              <li>Câmeras 4G ou solares, sob consulta.</li>
              <li>Atendimento emergencial, sujeito à disponibilidade técnica e à taxa.</li>
              <li>Visita técnica com deslocamento, com taxa de visita sob consulta.</li>
              <li>Infraestrutura complexa, avaliada na visita e que pode alterar o valor.</li>
            </ul>
            <p>O aluguel também não inclui central de monitoramento: você acompanha as imagens pelo celular ou pelo computador, e a central que vigia as câmeras é um serviço de terceiros.</p>
          </div>
        ),
      },
      {
        h2: 'Aluguel ou compra: qual contrato combina com você?',
        content: (
          <div className="space-y-4">
            <p>No aluguel, há prazo, mensalidade e manutenção no contrato. Na compra, você paga o sistema de uma vez, é dono do equipamento e cuida do conserto. A escolha depende do tempo de uso e da forma como você prefere gastar.</p>
            <p>Para comparar com calma, leia <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras de segurança: comparação completa</Link> e consulte o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que conferir antes de assinar?',
        content: (
          <div className="space-y-4">
            <p>Leia o contrato inteiro, com calma, e confirme estes pontos:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Valor mensal por ponto e valor total.</li>
              <li>Prazo do contrato e data de início.</li>
              <li>Regra de rescisão antecipada, com o cálculo da multa.</li>
              <li>Equipamentos listados por ponto e por local.</li>
              <li>Manutenção preventiva e corretiva, com o que cada uma cobre.</li>
              <li>Itens cobrados à parte.</li>
              <li>Retirada dos equipamentos no fim do prazo, sem taxa.</li>
              <li>Contato para chamados e como pedir atendimento.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao contratar um aluguel de câmeras?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Escolher o prazo pelo valor mensal, sem pensar no tempo de uso.</li>
              <li>Assinar sem ler a regra de rescisão antecipada.</li>
              <li>Deixar combinados importantes só de palavra.</li>
              <li>Não perguntar o que é cobrado à parte.</li>
              <li>Esquecer de salvar as gravações antes da retirada dos equipamentos.</li>
              <li>Contratar pontos demais sem definir prioridades.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir a proposta e o contrato?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e informe quantos pontos imagina, se há internet e por quanto tempo pretende usar o sistema. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Peça a proposta e o contrato para ler antes de decidir. Para empresas e comércios, veja também as <Link to="/servicos/cameras-de-seguranca/comercial/" className="text-white underline hover:text-slate-300">câmeras de segurança para comércio</Link>. Para entender quanto o aluguel custa, leia <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Quais são os prazos do contrato de aluguel de câmeras?',
        answer: 'Os prazos são de 6, 12, 24 e 36 meses. Obras costumam ficar entre 6 e 12 meses, e empresas entre 24 e 36. Os demais locais são analisados caso a caso.',
      },
      {
        question: 'Posso encerrar o contrato antes do prazo?',
        answer: 'Pode haver rescisão antecipada com multa proporcional, conforme o contrato. Peça a regra por escrito antes de assinar.',
      },
      {
        question: 'O que acontece com os equipamentos no fim do contrato?',
        answer: 'Os equipamentos são retirados sem taxa ao final do prazo. Salve as gravações importantes antes da retirada.',
      },
      {
        question: 'Em quanto tempo o projeto começa depois da assinatura?',
        answer: 'O projeto começa em até 5 dias após a assinatura do contrato. Infraestruturas mais complexas são avaliadas na visita técnica.',
      },
      {
        question: 'O contrato inclui manutenção e troca de HD?',
        answer: 'Sim. A manutenção preventiva e corretiva e a troca de HD fazem parte da mensalidade, conforme as regras do contrato.',
      },
      {
        question: 'Quanto custa o aluguel de câmeras por mês?',
        answer: 'O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas. O valor final depende do projeto.',
      },
    ],
    internalLink: {
      text: 'Quer conhecer o contrato de aluguel de câmeras para o seu local? Descreva o ambiente pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber os prazos do contrato de aluguel de câmeras',
    ctaFinal: {
      title: 'Quer saber qual prazo combina com você?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'vale-a-pena-alugar-cameras-de-seguranca',
    slug: 'vale-a-pena-alugar-cameras-de-seguranca',
    title: 'Vale a Pena Alugar Câmeras de Segurança? Prós e Contras',
    metaTitle: 'Vale a Pena Alugar Câmeras de Segurança? Prós e Contras',
    metaDescription: 'Vale a pena alugar câmeras de segurança? Veja vantagens, desvantagens, a comparação com a compra e para quais perfis o aluguel compensa ou não.',
    h1: 'Vale a pena alugar câmeras de segurança? Prós e contras',
    category: 'Locação',
    readTime: '9 min de leitura',
    publishedDate: '2026-12-02',
    summary: 'Veja por que alugar câmeras de segurança costuma compensar: sem investimento inicial, com manutenção no contrato e menos risco de uma instalação barata que sai cara. Entenda também os pontos de atenção e como decidir.',
    keywords: [
      'vale a pena alugar câmeras de segurança',
      'aluguel de câmeras vantagens e desvantagens',
      'prós e contras aluguel de câmeras',
      'alugar ou comprar câmeras de segurança',
      'aluguel de câmeras compensa',
      'câmeras de segurança barato sai caro',
      'aluguel de câmeras de segurança',
    ],
    intro: 'Alugar câmeras de segurança costuma compensar porque você não paga o sistema de uma vez e a manutenção preventiva e corretiva está dentro da mensalidade, a partir de R$ 249 por mês por ponto de câmera IP. Na compra, o preço baixo de uma proposta pode esconder um projeto enxuto demais, e o conserto de uma instalação mal feita acaba saindo caro. No aluguel, o custo de corrigir defeitos e falhas de instalação passa a ser da empresa, conforme o contrato. Este guia mostra as vantagens do aluguel, o risco da compra decidida só pelo menor preço, os pontos de atenção do contrato e um passo a passo para decidir. Em Curitiba e região, a Intelsecsul trabalha com aluguel de câmeras justamente para que o cliente tenha um sistema bem instalado e mantido durante todo o contrato.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>O aluguel evita o investimento inicial: câmeras, gravador, HD, switch e instalação entram na mensalidade.</li>
              <li>A manutenção preventiva e corretiva e a troca de HD fazem parte do contrato, e por isso o custo de corrigir defeitos e retrabalho não recai sobre o cliente, conforme o contrato.</li>
              <li>Na compra, um preço muito baixo pode significar projeto enxuto, instalação precária e conserto caro depois.</li>
              <li>Em troca, você assume um prazo (6, 12, 24 ou 36 meses), e a rescisão antecipada tem multa proporcional.</li>
              <li>No fim do contrato, os equipamentos são retirados sem taxa, ou seja, não ficam com você.</li>
              <li>Para decidir, compare o total do aluguel no prazo previsto com o custo da compra mais manutenção e correções.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Quais são as vantagens de alugar câmeras de segurança?',
        content: (
          <div className="space-y-4">
            <p>O aluguel resolve vários problemas que aparecem na compra. A tabela mostra cada vantagem e quando ela mais pesa:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Vantagem</th>
                    <th className="text-left p-3 text-white font-bold">Como aparece no aluguel</th>
                    <th className="text-left p-3 text-white font-bold">Quando mais pesa</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Sem investimento inicial</td><td className="p-3">Equipamentos e instalação entram na mensalidade</td><td className="p-3">Quando o caixa está comprometido com outras prioridades</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção no contrato</td><td className="p-3">Preventiva e corretiva previstas</td><td className="p-3">Quando você não quer lidar com defeitos por conta própria</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD incluída</td><td className="p-3">Substituição do disco com defeito prevista no contrato</td><td className="p-3">Quando as gravações são importantes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo mensal definido</td><td className="p-3">Valor por ponto e total mensal em contrato</td><td className="p-3">Quando você quer previsibilidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Início rápido</td><td className="p-3">Projeto começa em até 5 dias após a assinatura</td><td className="p-3">Quando o local precisa de câmeras com urgência</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Retirada sem taxa</td><td className="p-3">Equipamentos retirados no fim do prazo</td><td className="p-3">Quando o uso é por tempo determinado</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Acesso remoto</td><td className="p-3">Imagens pelo celular e pelo computador</td><td className="p-3">Quando você acompanha o local à distância</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para ver item por item o que a mensalidade inclui, leia <Link to="/blog/aluguel-de-cameras-o-que-esta-incluso-na-mensalidade/" className="text-white underline hover:text-slate-300">aluguel de câmeras: o que está incluso na mensalidade</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais pontos de atenção considerar antes de alugar?',
        content: (
          <div className="space-y-4">
            <p>Todo contrato tem pontos de atenção, e conhecê-los evita surpresa. Veja os principais e como lidar com cada um:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Ponto de atenção</th>
                    <th className="text-left p-3 text-white font-bold">O que significa</th>
                    <th className="text-left p-3 text-white font-bold">Como lidar</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Compromisso de prazo</td><td className="p-3">O contrato tem duração de 6, 12, 24 ou 36 meses</td><td className="p-3">Escolha o prazo pelo tempo real de uso</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Multa na rescisão</td><td className="p-3">Encerrar antes tem multa proporcional</td><td className="p-3">Peça a regra de cálculo por escrito</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Equipamento não é seu</td><td className="p-3">Os equipamentos são retirados no fim do prazo</td><td className="p-3">Decida antes se quer continuar ou encerrar</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Mensalidade contínua</td><td className="p-3">O gasto se repete enquanto o contrato durar</td><td className="p-3">Some o total do prazo e compare com a compra</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Itens à parte</td><td className="p-3">Nuvem, 4G ou solar, atendimento emergencial e taxa de visita</td><td className="p-3">Peça a lista completa na proposta</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Dependência de internet</td><td className="p-3">O acesso pelo celular exige internet no local</td><td className="p-3">Confira a conexão antes de contratar</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para entender prazos e regras com detalhe, leia <Link to="/blog/contrato-de-aluguel-de-cameras-prazos-6-a-36-meses/" className="text-white underline hover:text-slate-300">contrato de aluguel de câmeras: prazos de 6 a 36 meses</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Por que a compra mais barata pode sair cara?',
        content: (
          <div className="space-y-4">
            <p>Quando a decisão é só pelo menor preço, o risco aparece depois da instalação. Uma proposta muito abaixo do praticado pode vir com projeto enxuto, equipamento simples e instalação feita às pressas. O defeito surge depois, e o conserto fica por conta de quem comprou. A tabela mostra o caminho:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Na compra por menor preço</th>
                    <th className="text-left p-3 text-white font-bold">O que pode acontecer</th>
                    <th className="text-left p-3 text-white font-bold">No aluguel</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Projeto enxuto demais</td><td className="p-3">Pontos cegos e imagens que não ajudam na hora de verificar um fato</td><td className="p-3">O projeto é definido junto com a manutenção prevista no contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação feita às pressas</td><td className="p-3">Falhas de cabeamento, conexão e posicionamento</td><td className="p-3">A empresa que instala também mantém o sistema</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Defeito depois da instalação</td><td className="p-3">Chamado pago a cada conserto</td><td className="p-3">Manutenção corretiva dentro do contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Disco com defeito</td><td className="p-3">Compra de um HD novo e possível perda de gravações</td><td className="p-3">Troca de HD prevista no contrato</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Quem instalou não atende mais</td><td className="p-3">Você procura outro profissional para refazer</td><td className="p-3">O atendimento faz parte da relação durante o prazo</td></tr>
                </tbody>
              </table>
            </div>
            <p>A lógica é simples: quem aluga o sistema também é quem paga pela manutenção durante o contrato, então tem interesse em instalar bem desde o início. Isso reduz o risco de retrabalho para o cliente, que sabe quanto vai pagar por mês.</p>
          </div>
        ),
      },
      {
        h2: 'Aluguel ou compra: como os dois caminhos se comparam?',
        content: (
          <div className="space-y-4">
            <p>A comparação fica mais justa quando você olha os mesmos critérios nos dois lados:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério</th>
                    <th className="text-left p-3 text-white font-bold">Aluguel</th>
                    <th className="text-left p-3 text-white font-bold">Compra</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Investimento inicial</td><td className="p-3">Sem investimento inicial</td><td className="p-3">Pagamento do sistema e da instalação</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Preventiva e corretiva no contrato</td><td className="p-3">Paga quando surge a necessidade</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Propriedade</td><td className="p-3">Equipamentos retirados no fim do prazo</td><td className="p-3">Equipamentos são seus</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Compromisso</td><td className="p-3">Prazo de contrato e multa proporcional na rescisão</td><td className="p-3">Sem prazo, mas com o custo já assumido</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Custo ao longo do tempo</td><td className="p-3">Mensalidade durante o prazo</td><td className="p-3">Custo inicial mais conserto e troca de peças</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Troca de HD</td><td className="p-3">Prevista no contrato</td><td className="p-3">Compra de um disco novo</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Risco de retrabalho</td><td className="p-3">A empresa responde pela manutenção no prazo</td><td className="p-3">Correção de falhas por sua conta</td></tr>
                </tbody>
              </table>
            </div>
            <p>O custo total nos dois caminhos depende do tempo de uso e do tamanho do sistema. Para uma análise completa, leia <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras de segurança: comparação completa</Link> e veja o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Para quem o aluguel costuma compensar?',
        content: (
          <div className="space-y-4">
            <p>Cada perfil tem necessidades diferentes. A tabela resume quando o aluguel tende a fazer sentido:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Perfil</th>
                    <th className="text-left p-3 text-white font-bold">O aluguel faz sentido?</th>
                    <th className="text-left p-3 text-white font-bold">Por quê</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obras e canteiros</td><td className="p-3">Costuma fazer</td><td className="p-3">Uso por tempo determinado, com prazos de 6 a 12 meses</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Empresas</td><td className="p-3">Costuma fazer</td><td className="p-3">Uso contínuo, com prazos de 24 a 36 meses e manutenção no contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Quem quer evitar desembolso</td><td className="p-3">Costuma fazer</td><td className="p-3">Sem investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Quem já tem sistema em bom estado</td><td className="p-3">Pode não ser necessário</td><td className="p-3">Talvez baste a manutenção do que já existe</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Quem quer ser dono por muitos anos</td><td className="p-3">Pode preferir a compra</td><td className="p-3">Desde que o projeto e a instalação sejam bem feitos</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Residências e condomínios</td><td className="p-3">Analisados caso a caso</td><td className="p-3">Dependem do projeto e do tempo de uso</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ),
      },
      {
        h2: 'Como decidir se vale a pena para o seu caso?',
        content: (
          <div className="space-y-4">
            <p>Em vez de decidir pelo impulso, faça as contas com a sua realidade. Siga esta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Estime por quanto tempo você vai usar o sistema: meses, anos ou sem data para acabar.</li>
              <li>Peça a proposta de aluguel com o valor por ponto, o total mensal e o prazo desejado.</li>
              <li>Multiplique o total mensal pelo número de meses do prazo.</li>
              <li>Peça um valor de compra, somando equipamentos, instalação e uma reserva para manutenção.</li>
              <li>Compare os dois totais e considere também o caixa disponível e o quanto você valoriza ter manutenção no contrato.</li>
            </ol>
            <p>Lembre que a conta do aluguel já inclui a instalação, a manutenção e a troca de HD. Na compra, esses itens aparecem como gastos separados, agora ou no futuro, e precisam entrar na soma para a comparação ficar justa.</p>
            <p>Para entender como o valor mensal é montado, leia <Link to="/blog/preco-por-ponto-de-camera-como-o-valor-mensal-se-forma/" className="text-white underline hover:text-slate-300">preço por ponto de câmera: como o valor mensal se forma</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que o aluguel não inclui?',
        content: (
          <div className="space-y-4">
            <p>Para a conta ficar completa, considere o que é tratado à parte:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Acesso à nuvem, em plano separado e sob consulta.</li>
              <li>Câmeras 4G ou solares, sob consulta.</li>
              <li>Atendimento emergencial, sujeito à disponibilidade técnica e à taxa.</li>
              <li>Visita técnica com deslocamento, com taxa de visita sob consulta.</li>
              <li>Infraestrutura complexa, avaliada na visita e que pode alterar o valor.</li>
            </ul>
            <p>O aluguel também não inclui central de monitoramento: você acompanha as imagens pelo celular ou pelo computador, e a central que vigia as câmeras é um serviço de terceiros.</p>
          </div>
        ),
      },
      {
        h2: 'E se eu preferir comprar?',
        content: (
          <div className="space-y-4">
            <p>A compra é uma opção legítima para quem quer ser dono do equipamento e tem verba disponível. Nesse caso, desconfie de preços muito abaixo do mercado e peça por escrito:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Lista de equipamentos, com quantidade de câmeras e finalidade de cada ponto.</li>
              <li>Projeto com o posicionamento das câmeras.</li>
              <li>Quem faz a manutenção e como pedir atendimento.</li>
              <li>Regra para troca de peças e do HD.</li>
            </ul>
            <p>Se você já tem câmeras em bom estado e só precisa mantê-las, veja a <Link to="/servicos/cameras-de-seguranca/manutencao/" className="text-white underline hover:text-slate-300">manutenção de câmeras de segurança</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quando o aluguel pode fazer mais sentido?',
        content: (
          <div className="space-y-4">
            <p>O aluguel tende a fazer mais sentido quando:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Você quer proteger o local sem imobilizar dinheiro em equipamento.</li>
              <li>Precisa de câmeras por tempo determinado, como em uma obra.</li>
              <li>Prefere um valor mensal definido a lidar com defeitos e trocas de peças.</li>
              <li>Quer instalação rápida, com início do projeto em até 5 dias após a assinatura.</li>
              <li>Quer manutenção preventiva e corretiva e troca de HD dentro do contrato.</li>
              <li>Prefere não correr o risco de pagar para corrigir uma instalação mal feita.</li>
            </ul>
            <p>Se a ideia é começar sem desembolso, leia <Link to="/blog/cameras-de-seguranca-sem-investimento-inicial/" className="text-white underline hover:text-slate-300">câmeras de segurança sem investimento inicial: como fazer</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao decidir entre alugar ou comprar?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Comparar só a mensalidade com o preço de compra, sem somar manutenção, correções e troca de peças.</li>
              <li>Escolher a compra apenas pelo menor preço, sem conferir projeto, equipamentos e quem fará a manutenção.</li>
              <li>Escolher o prazo pelo valor mensal, sem pensar no tempo de uso.</li>
              <li>Esquecer que no aluguel o equipamento não fica com você no fim do contrato.</li>
              <li>Deixar de perguntar o que é cobrado à parte.</li>
              <li>Não confirmar a regra de rescisão antecipada por escrito.</li>
              <li>Contratar câmeras demais sem definir as prioridades do local.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta para comparar?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e informe quantos pontos imagina, se há internet e por quanto tempo pretende usar o sistema. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Para ver como o aluguel funciona na prática, leia <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>. Para entender quanto custa, veja <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Vale a pena alugar câmeras de segurança?',
        answer: 'Para a maioria dos casos, sim. O aluguel evita o investimento inicial, inclui a manutenção no contrato e reduz o risco de pagar para corrigir uma instalação mal feita. Quem quer ser dono do equipamento por muitos anos pode preferir a compra, desde que o projeto seja bem feito.',
      },
      {
        question: 'O aluguel reduz o risco de uma instalação mal feita?',
        answer: 'Reduz. Como a manutenção preventiva e corretiva e a troca de HD fazem parte do contrato, o custo de corrigir falhas não recai sobre o cliente durante o prazo, conforme as regras do contrato. Na compra por menor preço, o conserto costuma ficar por conta de quem comprou.',
      },
      {
        question: 'Quais são os pontos de atenção do aluguel de câmeras?',
        answer: 'Há prazo de contrato, multa proporcional na rescisão antecipada, mensalidade durante todo o período e os equipamentos não ficam com você no fim do contrato. Alguns itens, como nuvem e atendimento emergencial, são tratados à parte.',
      },
      {
        question: 'Alugar é mais barato do que comprar?',
        answer: 'Depende do tempo de uso e do tamanho do sistema. Some a mensalidade do prazo contratado e compare com o custo da compra, da instalação, da manutenção e das correções que uma instalação barata pode exigir.',
      },
      {
        question: 'Quanto custa alugar uma câmera por mês?',
        answer: 'O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas. O valor final depende do projeto.',
      },
      {
        question: 'O aluguel inclui central de monitoramento?',
        answer: 'Não. Você acompanha as imagens pelo celular ou pelo computador, e a central de monitoramento é um serviço de terceiros que não é oferecido pela Intelsecsul.',
      },
    ],
    internalLink: {
      text: 'Quer saber se o aluguel compensa para o seu local? Descreva o ambiente pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber se vale a pena alugar câmeras de segurança para o meu local',
    ctaFinal: {
      title: 'Quer saber se o aluguel compensa para você?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'aluguel-de-cameras-para-empresa-vantagens-cuidados',
    slug: 'aluguel-de-cameras-para-empresa-vantagens-cuidados',
    title: 'Aluguel de Câmeras para Empresa: Vantagens e Cuidados',
    metaTitle: 'Aluguel de Câmeras para Empresa: Vantagens e Cuidados',
    metaDescription: 'Veja como funciona o aluguel de câmeras para empresa: vantagens, prazos de 24 a 36 meses, o que a mensalidade inclui e os cuidados antes de contratar.',
    h1: 'Aluguel de câmeras para empresa: vantagens e cuidados',
    category: 'Locação',
    readTime: '9 min de leitura',
    publishedDate: '2026-12-02',
    summary: 'Entenda como o aluguel de câmeras de segurança funciona para empresas, quais vantagens ele traz, quais prazos são usados, o que a mensalidade inclui, como planejar os pontos e quais cuidados tomar antes de contratar.',
    keywords: [
      'aluguel de câmeras para empresa',
      'aluguel de câmeras comercial',
      'aluguel de câmeras para comércio',
      'aluguel de câmeras para indústria',
      'câmeras de segurança para empresa por mensalidade',
      'aluguel de cftv empresarial',
      'aluguel de câmeras de segurança',
    ],
    intro: 'O aluguel de câmeras de segurança para empresa permite instalar um sistema completo sem investimento inicial, com instalação e manutenção preventiva e corretiva dentro da mensalidade, que parte de R$ 249 por mês por ponto de câmera IP. Para empresas, os contratos costumam ter de 24 a 36 meses, e projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local. Este guia explica por que o aluguel costuma ser uma boa escolha para empresas, quais tipos de negócio mais usam, como planejar os pontos de câmera e quais cuidados tomar antes de assinar. Em Curitiba e região, a Intelsecsul monta o projeto depois de analisar o local e acompanha o sistema durante todo o contrato.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>A empresa preserva o caixa: câmeras, gravador, HD, switch e instalação entram na mensalidade.</li>
              <li>A manutenção preventiva e corretiva e a troca de HD fazem parte do contrato.</li>
              <li>Empresas costumam contratar de 24 a 36 meses, e os equipamentos são retirados sem taxa no fim do prazo.</li>
              <li>Projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local.</li>
              <li>Antes de contratar, defina os pontos, confira o contrato e combine quem terá acesso às imagens.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Por que o aluguel de câmeras faz sentido para empresas?',
        content: (
          <div className="space-y-4">
            <p>Uma empresa tem prioridades de caixa e não quer parar para consertar câmeras. A tabela mostra como o aluguel responde a cada necessidade:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Necessidade da empresa</th>
                    <th className="text-left p-3 text-white font-bold">Como o aluguel atende</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Preservar o caixa</td><td className="p-3">Sem investimento inicial, com tudo na mensalidade</td><td className="p-3">O gasto passa a ser mensal</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Ter custo previsível</td><td className="p-3">Valor por ponto e total mensal definidos em contrato</td><td className="p-3">Itens à parte são informados na proposta</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manter o sistema funcionando</td><td className="p-3">Manutenção preventiva e corretiva no contrato</td><td className="p-3">Conforme as regras do contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Não perder gravações</td><td className="p-3">Troca de HD prevista no contrato</td><td className="p-3">Salve gravações importantes antes de qualquer troca</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Começar rápido</td><td className="p-3">Projeto começa em até 5 dias após a assinatura</td><td className="p-3">Infraestruturas complexas são avaliadas na visita</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Acompanhar à distância</td><td className="p-3">Imagens pelo celular e pelo computador</td><td className="p-3">Depende da internet do local</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para ver item por item o que a mensalidade cobre, leia <Link to="/blog/aluguel-de-cameras-o-que-esta-incluso-na-mensalidade/" className="text-white underline hover:text-slate-300">aluguel de câmeras: o que está incluso na mensalidade</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O aluguel reduz o risco de uma instalação barata que sai cara?',
        content: (
          <div className="space-y-4">
            <p>Em empresas, uma câmera que falha no momento errado custa mais do que a economia que ela deu na compra. Uma proposta muito abaixo do praticado pode vir com projeto enxuto, equipamento simples e instalação feita às pressas, e o conserto fica por conta de quem comprou.</p>
            <p>No aluguel, quem instala também mantém o sistema durante o contrato, então tem interesse em fazer um projeto correto desde o início. A manutenção corretiva e a troca de HD estão no contrato, e a empresa sabe quanto paga por mês. Se a sua empresa prefere comprar, peça projeto, lista de equipamentos e regra de manutenção por escrito antes de decidir.</p>
          </div>
        ),
      },
      {
        h2: 'Que tipos de empresa usam o aluguel de câmeras?',
        content: (
          <div className="space-y-4">
            <p>O aluguel atende de pequenos comércios a operações maiores. Os pontos mais comuns mudam conforme o negócio:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Tipo de empresa</th>
                    <th className="text-left p-3 text-white font-bold">Pontos mais comuns</th>
                    <th className="text-left p-3 text-white font-bold">Cuidado</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Comércio e lojas</td><td className="p-3">Entrada, caixa, estoque e áreas de passagem</td><td className="p-3">Priorizar caixa e estoque</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Escritórios</td><td className="p-3">Recepção, corredores e acessos</td><td className="p-3">Definir quem vê as imagens</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Galpões e logística</td><td className="p-3">Portões, pátio, docas e perímetro</td><td className="p-3">Projeto maior e infraestrutura avaliada na visita</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Indústrias</td><td className="p-3">Acessos, pátios e áreas externas</td><td className="p-3">Projeto industrial pode custar mais</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Obras e canteiros</td><td className="p-3">Entradas, almoxarifado e áreas de material</td><td className="p-3">Prazos de 6 a 12 meses</td></tr>
                </tbody>
              </table>
            </div>
            <p>Veja também a página de <Link to="/servicos/cameras-de-seguranca/comercial/" className="text-white underline hover:text-slate-300">câmeras de segurança para comércio</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Qual prazo de contrato é indicado para empresas?',
        content: (
          <div className="space-y-4">
            <p>Empresas costumam contratar de 24 a 36 meses, porque o uso é contínuo e o custo mensal fica definido por mais tempo. Os prazos disponíveis são de 6, 12, 24 e 36 meses:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Situação da empresa</th>
                    <th className="text-left p-3 text-white font-bold">Prazo mais comum</th>
                    <th className="text-left p-3 text-white font-bold">Por que</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Operação contínua</td><td className="p-3">24 a 36 meses</td><td className="p-3">Uso de longo prazo e custo mensal definido</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Obra ou projeto temporário</td><td className="p-3">6 a 12 meses</td><td className="p-3">Acompanha a duração da obra</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Caso diferente dos anteriores</td><td className="p-3">Analisado caso a caso</td><td className="p-3">Depende do projeto e do tempo de uso</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em caso de rescisão antes do prazo, a multa é proporcional, conforme o contrato. No fim do período, os equipamentos são retirados sem taxa. Para entender as regras com detalhe, leia <Link to="/blog/contrato-de-aluguel-de-cameras-prazos-6-a-36-meses/" className="text-white underline hover:text-slate-300">contrato de aluguel de câmeras: prazos de 6 a 36 meses</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que a mensalidade inclui para a empresa?',
        content: (
          <div className="space-y-4">
            <p>A mensalidade reúne o sistema completo e o atendimento previsto em contrato:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Câmeras IP e o que o projeto precisar para funcionar.</li>
              <li>Gravador (NVR), HD e switch PoE.</li>
              <li>Instalação feita pela equipe técnica.</li>
              <li>Manutenção preventiva e corretiva.</li>
              <li>Troca de HD quando o disco apresenta defeito.</li>
              <li>Acesso às imagens pelo celular e pelo computador.</li>
            </ul>
            <p>Peça que a proposta traga a lista de equipamentos por ponto e por local, para conferir tudo com o contrato.</p>
          </div>
        ),
      },
      {
        h2: 'Quanto custa alugar câmeras para uma empresa?',
        content: (
          <div className="space-y-4">
            <p>O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas. O total depende do número de pontos e do projeto. Projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local, como distâncias, áreas externas e passagem de cabos.</p>
            <p>Para entender como o valor é montado, leia <Link to="/blog/preco-por-ponto-de-camera-como-o-valor-mensal-se-forma/" className="text-white underline hover:text-slate-300">preço por ponto de câmera: como o valor mensal se forma</Link> e <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como planejar os pontos de câmera da empresa?',
        content: (
          <div className="space-y-4">
            <p>Um bom projeto começa antes da proposta. Siga esta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Liste as áreas críticas: entradas, caixa, estoque, pátio, docas e corredores.</li>
              <li>Marque os horários de maior movimento e os de menor movimento.</li>
              <li>Defina o que cada câmera precisa mostrar: rostos, placas, balcão ou movimentação geral.</li>
              <li>Anote onde o gravador pode ficar, de preferência em local seguro e ventilado.</li>
              <li>Confira a internet e a energia nos pontos escolhidos e confirme tudo na visita técnica.</li>
            </ol>
            <p>A visita técnica ajuda a ajustar ângulos e quantidade. Consulte a taxa de visita ao pedir a proposta.</p>
          </div>
        ),
      },
      {
        h2: 'Que cuidados a empresa deve ter ao usar câmeras?',
        content: (
          <div className="space-y-4">
            <p>Ter câmeras também traz responsabilidades de uso. A tabela resume os principais cuidados:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Cuidado</th>
                    <th className="text-left p-3 text-white font-bold">Por que importa</th>
                    <th className="text-left p-3 text-white font-bold">O que fazer</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Acesso às imagens</td><td className="p-3">Reduz o risco de uso indevido</td><td className="p-3">Defina quem pode ver e guarde as senhas com cuidado</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Áreas filmadas</td><td className="p-3">Transparência com funcionários e visitantes</td><td className="p-3">Sinalize os locais com câmera</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Locais sensíveis</td><td className="p-3">Evita problemas de privacidade</td><td className="p-3">Não posicione câmeras em banheiros e vestiários</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Internet e energia</td><td className="p-3">O acesso remoto depende delas</td><td className="p-3">Confira a conexão e a alimentação dos pontos</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Gravações importantes</td><td className="p-3">Podem ser necessárias depois</td><td className="p-3">Salve o que for relevante antes de trocas e do fim do contrato</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Contrato</td><td className="p-3">Define prazo, rescisão e itens à parte</td><td className="p-3">Leia tudo e peça por escrito o que foi combinado</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em caso de dúvidas jurídicas sobre o uso das imagens, consulte um advogado de sua confiança.</p>
          </div>
        ),
      },
      {
        h2: 'O que o aluguel não inclui?',
        content: (
          <div className="space-y-4">
            <p>Alguns recursos dependem do projeto e são tratados à parte:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Acesso à nuvem, em plano separado e sob consulta.</li>
              <li>Câmeras 4G ou solares, sob consulta.</li>
              <li>Atendimento emergencial, sujeito à disponibilidade técnica e à taxa.</li>
              <li>Visita técnica com deslocamento, com taxa de visita sob consulta.</li>
              <li>Infraestrutura complexa, avaliada na visita e que pode alterar o valor.</li>
            </ul>
            <p>O aluguel também não inclui central de monitoramento: a empresa acompanha as imagens pelo celular ou pelo computador, e a central que vigia as câmeras é um serviço de terceiros.</p>
          </div>
        ),
      },
      {
        h2: 'Aluguel ou compra: o que faz mais sentido para a empresa?',
        content: (
          <div className="space-y-4">
            <p>Para empresas que querem preservar o caixa e contar com manutenção no contrato, o aluguel costuma ser a escolha mais segura. A compra faz mais sentido para quem quer ser dono do equipamento e tem verba disponível, desde que o projeto seja bem feito.</p>
            <p>Para comparar com calma, leia <Link to="/blog/vale-a-pena-alugar-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">vale a pena alugar câmeras de segurança? prós e contras</Link>, <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras de segurança: comparação completa</Link> e veja o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao contratar câmeras para a empresa?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Escolher a compra apenas pelo menor preço, sem conferir projeto e manutenção.</li>
              <li>Contratar pontos demais ou de menos sem avaliar as áreas críticas.</li>
              <li>Não definir quem acessa as imagens e quem guarda as senhas.</li>
              <li>Escolher o prazo sem considerar o tempo real de uso.</li>
              <li>Deixar de perguntar o que é cobrado à parte.</li>
              <li>Não confirmar a regra de rescisão antecipada por escrito.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Que perguntas fazer antes de fechar o contrato?',
        content: (
          <div className="space-y-4">
            <p>Leve esta lista para a conversa e confira se as respostas estão no contrato:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Qual é o valor mensal por ponto e o total mensal do projeto?</li>
              <li>Quais equipamentos estão em cada ponto?</li>
              <li>A manutenção preventiva e a corretiva estão previstas? O que cada uma cobre?</li>
              <li>Como a equipe é acionada quando uma câmera para de funcionar?</li>
              <li>Qual é o prazo e como funciona a rescisão antecipada?</li>
              <li>O que é cobrado à parte?</li>
              <li>Como e quando os equipamentos são retirados no fim do prazo?</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta de aluguel para a empresa?',
        content: (
          <div className="space-y-4">
            <p>Descreva o local pelo WhatsApp e informe o tipo de empresa, quantos pontos imagina, se há internet e por quanto tempo pretende usar o sistema. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Peça que a proposta traga o valor mensal por ponto, o total mensal, a lista de equipamentos, o prazo, a regra de rescisão e os itens cobrados à parte. Para ver o passo a passo da contratação, leia <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Vale a pena alugar câmeras de segurança para empresa?',
        answer: 'Para a maioria das empresas, sim. O aluguel preserva o caixa, inclui a instalação e a manutenção no contrato e reduz o risco de pagar para corrigir uma instalação mal feita.',
      },
      {
        question: 'Qual é o prazo do contrato para empresas?',
        answer: 'Empresas costumam contratar de 24 a 36 meses. Os prazos disponíveis são de 6, 12, 24 e 36 meses, e obras costumam ficar entre 6 e 12 meses.',
      },
      {
        question: 'Quanto custa o aluguel de câmeras para empresa?',
        answer: 'O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas. Projetos comerciais e industriais podem custar mais, conforme a infraestrutura do local.',
      },
      {
        question: 'A manutenção está incluída?',
        answer: 'Sim. A manutenção preventiva e corretiva e a troca de HD fazem parte da mensalidade, conforme as regras do contrato.',
      },
      {
        question: 'O aluguel inclui central de monitoramento?',
        answer: 'Não. A empresa acompanha as imagens pelo celular ou pelo computador, e a central de monitoramento é um serviço de terceiros que não é oferecido pela Intelsecsul.',
      },
      {
        question: 'O que acontece com os equipamentos no fim do contrato?',
        answer: 'Os equipamentos são retirados sem taxa ao final do prazo. Salve as gravações importantes antes da retirada.',
      },
    ],
    internalLink: {
      text: 'Quer saber como o aluguel de câmeras funciona para a sua empresa? Descreva o local pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber sobre o aluguel de câmeras de segurança para a minha empresa',
    ctaFinal: {
      title: 'Quer câmeras na sua empresa sem investimento inicial?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
  {
    id: 'aluguel-de-cameras-para-condominio-como-contratar',
    slug: 'aluguel-de-cameras-para-condominio-como-contratar',
    title: 'Aluguel de Câmeras para Condomínio: Como Contratar',
    metaTitle: 'Aluguel de Câmeras para Condomínio: Como Contratar',
    metaDescription: 'Veja como contratar o aluguel de câmeras para condomínio: vantagens, pontos críticos, o que comparar na proposta, o contrato e os cuidados com as imagens.',
    h1: 'Aluguel de câmeras para condomínio: como contratar',
    category: 'Locação',
    readTime: '10 min de leitura',
    publishedDate: '2026-12-02',
    summary: 'Entenda como o condomínio pode contratar o aluguel de câmeras de segurança: vantagens, pontos críticos, passo a passo, o que comparar na proposta, o que o contrato deve trazer e os cuidados com as imagens dos moradores.',
    keywords: [
      'aluguel de câmeras para condomínio',
      'aluguel de câmeras condomínio',
      'câmeras de segurança para condomínio por mensalidade',
      'como contratar câmeras para condomínio',
      'contratar cftv para condomínio',
      'câmeras para condomínio sem investimento inicial',
      'aluguel de câmeras de segurança',
    ],
    intro: 'O aluguel de câmeras de segurança para condomínio permite instalar um sistema completo sem investimento inicial, com instalação e manutenção preventiva e corretiva dentro da mensalidade, que parte de R$ 249 por mês por ponto de câmera IP. O valor final depende do número de pontos e do projeto, e os prazos para condomínios são analisados caso a caso. Este guia mostra por que o aluguel costuma ser uma boa escolha para quem administra um condomínio, quais são os pontos críticos, como contratar passo a passo, o que comparar na proposta e quais cuidados tomar com as imagens. Em Curitiba e região, a Intelsecsul monta o projeto depois de analisar o local e acompanha o sistema durante o contrato.',
    sections: [
      {
        h2: 'Resumo rápido',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>O condomínio evita comprar o sistema de uma vez: câmeras, gravador, HD, switch e instalação entram na mensalidade.</li>
              <li>A manutenção preventiva e corretiva e a troca de HD fazem parte do contrato firmado em nome do condomínio.</li>
              <li>Os prazos para condomínios são analisados caso a caso, e os equipamentos são retirados sem taxa no fim do contrato.</li>
              <li>A contratação deve seguir as regras do condomínio, como a convenção e a aprovação em assembleia, quando exigidas.</li>
              <li>Defina quem terá acesso às imagens e combine as regras antes da instalação.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Por que o aluguel de câmeras faz sentido para condomínios?',
        content: (
          <div className="space-y-4">
            <p>Quem administra um condomínio precisa equilibrar orçamento, manutenção e prestação de contas aos moradores. A tabela mostra como o aluguel responde a cada necessidade:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Necessidade do condomínio</th>
                    <th className="text-left p-3 text-white font-bold">Como o aluguel atende</th>
                    <th className="text-left p-3 text-white font-bold">Observação</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Evitar um gasto grande de uma vez</td><td className="p-3">Sem investimento inicial, com tudo na mensalidade</td><td className="p-3">O gasto passa a ser mensal</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Ter custo previsível</td><td className="p-3">Valor por ponto e total mensal definidos em contrato</td><td className="p-3">Itens à parte são informados na proposta</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manter o sistema funcionando</td><td className="p-3">Manutenção preventiva e corretiva no contrato</td><td className="p-3">Conforme as regras do contrato</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Dar continuidade entre gestões</td><td className="p-3">O contrato é firmado em nome do condomínio</td><td className="p-3">Confira quem assina e arquive tudo por escrito</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Não perder gravações</td><td className="p-3">Troca de HD prevista no contrato</td><td className="p-3">Salve gravações importantes antes de qualquer troca</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Começar rápido</td><td className="p-3">Projeto começa em até 5 dias após a assinatura</td><td className="p-3">Infraestruturas complexas são avaliadas na visita</td></tr>
                </tbody>
              </table>
            </div>
            <p>Para ver item por item o que a mensalidade cobre, leia <Link to="/blog/aluguel-de-cameras-o-que-esta-incluso-na-mensalidade/" className="text-white underline hover:text-slate-300">aluguel de câmeras: o que está incluso na mensalidade</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O aluguel evita o risco de uma instalação barata que sai cara?',
        content: (
          <div className="space-y-4">
            <p>Em condomínio, o custo de uma instalação mal feita aparece na manutenção e pesa no orçamento de todos. Uma proposta muito abaixo do praticado pode vir com projeto enxuto, equipamento simples e instalação feita às pressas, e o conserto fica por conta de quem comprou.</p>
            <p>No aluguel, quem instala também mantém o sistema durante o contrato, então tem interesse em fazer um projeto correto desde o início. A manutenção corretiva e a troca de HD estão no contrato, e o condomínio sabe quanto vai pagar por mês. Se a assembleia preferir comprar, peça projeto, lista de equipamentos e regra de manutenção por escrito.</p>
          </div>
        ),
      },
      {
        h2: 'Quais são os pontos críticos de um condomínio?',
        content: (
          <div className="space-y-4">
            <p>O projeto começa pelas áreas onde as imagens fazem mais diferença. A tabela mostra os pontos mais comuns:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Área do condomínio</th>
                    <th className="text-left p-3 text-white font-bold">Por que é um ponto crítico</th>
                    <th className="text-left p-3 text-white font-bold">Cuidado</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Portaria e entrada de pedestres</td><td className="p-3">Controla a circulação de pessoas</td><td className="p-3">Ângulo que mostre o rosto de quem entra</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Garagem e entrada de veículos</td><td className="p-3">Concentra o movimento de carros e portões</td><td className="p-3">Boa iluminação e visão do acesso</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Perímetro e muros</td><td className="p-3">Primeira barreira contra intrusões</td><td className="p-3">Câmeras adequadas a áreas externas</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Halls e corredores</td><td className="p-3">Mostram o fluxo interno</td><td className="p-3">Nunca filmar o interior das unidades</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Áreas de lazer e circulação</td><td className="p-3">Têm grande movimento de moradores</td><td className="p-3">Definir regras de uso das imagens</td></tr>
                </tbody>
              </table>
            </div>
            <p>Veja também a página de <Link to="/servicos/cameras-de-seguranca/condominio/" className="text-white underline hover:text-slate-300">câmeras de segurança para condomínio</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Como contratar o aluguel de câmeras para o condomínio?',
        content: (
          <div className="space-y-4">
            <p>O caminho é simples, mas exige organização. Siga esta ordem:</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Reúna o síndico e o conselho para listar os pontos críticos e o que se espera do sistema.</li>
              <li>Descreva o condomínio pelo WhatsApp e receba um diagnóstico gratuito, com visita técnica quando for necessária (consulte a taxa de visita).</li>
              <li>Peça a proposta com o valor por ponto, o total mensal, o prazo, a regra de rescisão e os itens à parte.</li>
              <li>Apresente a proposta conforme as regras do condomínio, como a convenção e a aprovação em assembleia, quando exigidas.</li>
              <li>Assine o contrato: o projeto começa em até 5 dias após a assinatura.</li>
            </ol>
            <p>A visita técnica ajuda a definir ângulos e a quantidade de pontos. Para entender como o valor é montado, leia <Link to="/blog/preco-por-ponto-de-camera-como-o-valor-mensal-se-forma/" className="text-white underline hover:text-slate-300">preço por ponto de câmera: como o valor mensal se forma</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que o condomínio deve comparar na proposta?',
        content: (
          <div className="space-y-4">
            <p>Propostas com valores diferentes nem sempre são comparáveis. Antes da assembleia, coloque-as lado a lado com estes critérios:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Critério</th>
                    <th className="text-left p-3 text-white font-bold">O que conferir</th>
                    <th className="text-left p-3 text-white font-bold">Por que importa</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Valor por ponto e total mensal</td><td className="p-3">Os dois números, por escrito</td><td className="p-3">Evita comparar valores diferentes</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Equipamentos</td><td className="p-3">Gravador, HD e switch estão inclusos?</td><td className="p-3">Itens à parte aumentam o custo real</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Instalação</td><td className="p-3">Está inclusa ou é cobrada à parte?</td><td className="p-3">Muda o investimento inicial</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Manutenção</td><td className="p-3">Preventiva e corretiva previstas?</td><td className="p-3">Define quem paga o conserto</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Prazo e rescisão</td><td className="p-3">Prazo e multa em caso de saída antecipada</td><td className="p-3">Afeta o compromisso do condomínio</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Itens à parte</td><td className="p-3">O que é cobrado além da mensalidade?</td><td className="p-3">Mostra o custo completo</td></tr>
                </tbody>
              </table>
            </div>
            <p>Se uma proposta tiver valor muito menor, confira o que ficou de fora. Pode ser que instalação, manutenção ou HD estejam fora do preço.</p>
          </div>
        ),
      },
      {
        h2: 'Quais prazos e regras o contrato deve trazer?',
        content: (
          <div className="space-y-4">
            <p>Os prazos de contrato são de 6, 12, 24 e 36 meses, e os condomínios são analisados caso a caso, de acordo com o projeto e o tempo de uso. Em caso de rescisão antes do prazo, a multa é proporcional, conforme o contrato. No fim do período, os equipamentos são retirados sem taxa.</p>
            <p>Antes de assinar, confira:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Lista de equipamentos por ponto e por local.</li>
              <li>Valor mensal por ponto e valor total.</li>
              <li>Prazo do contrato e regra de rescisão antecipada.</li>
              <li>O que a manutenção preventiva e a corretiva cobrem.</li>
              <li>Itens cobrados à parte.</li>
              <li>Como o síndico ou a administradora pede atendimento.</li>
            </ul>
            <p>Para entender prazos e regras com detalhe, leia <Link to="/blog/contrato-de-aluguel-de-cameras-prazos-6-a-36-meses/" className="text-white underline hover:text-slate-300">contrato de aluguel de câmeras: prazos de 6 a 36 meses</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'O que o aluguel não inclui?',
        content: (
          <div className="space-y-4">
            <p>Alguns recursos dependem do projeto e são tratados à parte:</p>
            <ul className="space-y-2 list-disc list-inside">
              <li>Acesso à nuvem, em plano separado e sob consulta.</li>
              <li>Câmeras 4G ou solares, sob consulta.</li>
              <li>Atendimento emergencial, sujeito à disponibilidade técnica e à taxa.</li>
              <li>Visita técnica com deslocamento, com taxa de visita sob consulta.</li>
              <li>Infraestrutura complexa, avaliada na visita e que pode alterar o valor.</li>
            </ul>
            <p>O aluguel também não inclui central de monitoramento nem portaria remota: o condomínio acompanha as imagens pelo celular ou pelo computador, e esses serviços são de terceiros.</p>
          </div>
        ),
      },
      {
        h2: 'Que cuidados o condomínio deve ter com as imagens?',
        content: (
          <div className="space-y-4">
            <p>As câmeras geram imagens de moradores e visitantes, e o uso delas exige regras claras. A tabela resume os principais cuidados:</p>
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <table className="w-full text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-3 text-white font-bold">Cuidado</th>
                    <th className="text-left p-3 text-white font-bold">Por que importa</th>
                    <th className="text-left p-3 text-white font-bold">O que fazer</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Quem acessa as imagens</td><td className="p-3">Reduz o risco de uso indevido</td><td className="p-3">Defina quem vê e guarde as senhas com cuidado</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Regras no regimento</td><td className="p-3">Dá transparência aos moradores</td><td className="p-3">Registre como e quando as imagens são consultadas</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Sinalização</td><td className="p-3">Informa quem circula pelo condomínio</td><td className="p-3">Sinalize as áreas com câmera</td></tr>
                  <tr className="border-b border-slate-800"><td className="p-3 font-semibold text-white">Locais sensíveis</td><td className="p-3">Evita problemas de privacidade</td><td className="p-3">Não filme o interior das unidades nem banheiros e vestiários</td></tr>
                  <tr><td className="p-3 font-semibold text-white">Gravações importantes</td><td className="p-3">Podem ser necessárias depois</td><td className="p-3">Salve o que for relevante antes de trocas e do fim do contrato</td></tr>
                </tbody>
              </table>
            </div>
            <p>Em caso de dúvidas jurídicas, consulte a administradora ou um advogado de confiança do condomínio.</p>
          </div>
        ),
      },
      {
        h2: 'Aluguel ou compra: o que faz mais sentido para o condomínio?',
        content: (
          <div className="space-y-4">
            <p>Para condomínios que querem evitar um gasto grande de uma vez e contar com manutenção no contrato, o aluguel costuma ser a escolha mais segura. A compra faz mais sentido quando o condomínio quer ser dono do equipamento e tem verba disponível, desde que o projeto seja bem feito.</p>
            <p>Para comparar com calma, leia <Link to="/blog/vale-a-pena-alugar-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">vale a pena alugar câmeras de segurança? prós e contras</Link>, <Link to="/blog/comprar-ou-alugar-cameras-de-seguranca-comparacao-completa/" className="text-white underline hover:text-slate-300">comprar ou alugar câmeras de segurança: comparação completa</Link> e veja o <Link to="/comparativos/compra-x-aluguel-de-cameras/" className="text-white underline hover:text-slate-300">comparativo entre compra e aluguel de câmeras</Link>.</p>
          </div>
        ),
      },
      {
        h2: 'Quais erros evitar ao contratar câmeras para o condomínio?',
        content: (
          <div className="space-y-4">
            <ul className="space-y-2 list-disc list-inside">
              <li>Escolher a compra apenas pelo menor preço, sem conferir projeto e manutenção.</li>
              <li>Levar à assembleia uma única proposta, sem comparar critérios.</li>
              <li>Não definir quem acessa as imagens e quem guarda as senhas.</li>
              <li>Instalar câmeras sem avisar os moradores nem sinalizar as áreas.</li>
              <li>Deixar de perguntar o que é cobrado à parte.</li>
              <li>Não confirmar a regra de rescisão antecipada por escrito.</li>
            </ul>
          </div>
        ),
      },
      {
        h2: 'Como pedir uma proposta para o condomínio?',
        content: (
          <div className="space-y-4">
            <p>Descreva o condomínio pelo WhatsApp e informe quantos pontos imagina, se há internet e por quanto tempo pretende usar o sistema. Você recebe um diagnóstico gratuito pelo WhatsApp e, depois, pode solicitar um orçamento conforme o projeto. Conheça a página de <Link to="/servicos/aluguel-de-cameras-de-seguranca/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança</Link>.</p>
            <p>Peça que a proposta traga a lista de equipamentos, o valor por ponto, o total mensal, o prazo, a regra de rescisão e os itens à parte. Para entender quanto o aluguel custa, leia <Link to="/blog/quanto-custa-alugar-cameras-de-seguranca-curitiba/" className="text-white underline hover:text-slate-300">quanto custa alugar câmeras de segurança em Curitiba</Link> e, para ver o passo a passo da contratação, <Link to="/blog/aluguel-de-cameras-de-seguranca-como-funciona/" className="text-white underline hover:text-slate-300">aluguel de câmeras de segurança: como funciona</Link>.</p>
          </div>
        ),
      },
    ],
    relatedQuestions: [
      {
        question: 'Condomínio pode alugar câmeras de segurança?',
        answer: 'Sim. O aluguel permite instalar o sistema sem investimento inicial, com manutenção no contrato. A contratação deve seguir as regras do condomínio, como a convenção e a aprovação em assembleia, quando exigidas.',
      },
      {
        question: 'Quanto custa o aluguel de câmeras para condomínio?',
        answer: 'O valor parte de R$ 249 por mês por ponto de câmera IP, com instalação e manutenção inclusas. O total depende do número de pontos e do projeto.',
      },
      {
        question: 'Qual é o prazo do contrato para condomínios?',
        answer: 'Os prazos são de 6, 12, 24 e 36 meses, e os condomínios são analisados caso a caso, de acordo com o projeto e o tempo de uso.',
      },
      {
        question: 'A manutenção está incluída?',
        answer: 'Sim. A manutenção preventiva e corretiva e a troca de HD fazem parte da mensalidade, conforme as regras do contrato.',
      },
      {
        question: 'O aluguel inclui central de monitoramento ou portaria remota?',
        answer: 'Não. O condomínio acompanha as imagens pelo celular ou pelo computador, e a central de monitoramento e a portaria remota são serviços de terceiros que não são oferecidos pela Intelsecsul.',
      },
      {
        question: 'O que acontece com os equipamentos no fim do contrato?',
        answer: 'Os equipamentos são retirados sem taxa ao final do prazo. Salve as gravações importantes antes da retirada.',
      },
    ],
    internalLink: {
      text: 'Quer saber como o aluguel de câmeras funciona para o seu condomínio? Descreva o local pelo WhatsApp para um diagnóstico gratuito.',
      url: '/servicos/aluguel-de-cameras-de-seguranca/',
      linkText: 'Ver aluguel de câmeras de segurança',
    },
    whatsappMessage: 'Vim do blog e quero saber sobre o aluguel de câmeras de segurança para o meu condomínio',
    ctaFinal: {
      title: 'Quer câmeras no condomínio sem investimento inicial?',
      text: 'Descreva o local pelo WhatsApp e receba um diagnóstico gratuito. Depois, solicite um orçamento.',
      buttonText: 'Falar no WhatsApp agora',
    },
  },
];








