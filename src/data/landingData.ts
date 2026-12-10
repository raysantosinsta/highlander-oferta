export interface NavLink {
  label: string;
  href: string;
}

export interface MoneyPathStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
  icon: 'campaign' | 'web' | 'chat';
  highlighted?: boolean;
}

export interface BottleneckCard {
  id: string;
  title: string;
  description: string;
  icon: 'smartphone' | 'tab_close' | 'visibility_off';
}

export interface SolutionPillar {
  id: string;
  pillar: string;
  role: string;
  benefit: string;
}

export interface ScopeItem {
  id: string;
  title: string;
  description: string;
  icon: 'edit_note' | 'speed' | 'chat' | 'analytics' | 'rocket_launch';
  wide?: boolean;
}

export interface ProcessStep {
  id: string;
  timeframe: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'O Gargalo', href: '#gargalo' },
  { label: 'A Solução', href: '#solucao' },
  { label: 'Escopo', href: '#escopo' },
  { label: 'Demonstração', href: '#demonstracao' },
  { label: 'Dúvidas', href: '#faq' },
];

export const WHATSAPP_NUMBER = '5585984372865';
export const WHATSAPP_DISPLAY = '(85) 98437-2865';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MONEY_PATH_STEPS: MoneyPathStep[] = [
  {
    id: 'anuncio',
    stepNumber: '1',
    title: '1. Anúncio (Meta / Google)',
    description: 'Público da sua região buscando o seu serviço',
    detail: 'Segmentação geográfica e intenção de compra para evitar cliques curiosos.',
    icon: 'campaign',
  },
  {
    id: 'oferta',
    stepNumber: '2',
    title: '2. Página da Oferta',
    description: 'Copy direta, zero distrações e Pixel instalado',
    detail: 'Sem menus de fuga: toda a leitura conduz o visitante para solicitar orçamento.',
    icon: 'web',
  },
  {
    id: 'whatsapp',
    stepNumber: '3',
    title: '3. WhatsApp da Sua Empresa',
    description: '“Olá, vi o anúncio e quero solicitar orçamento.”',
    detail: 'Contato chega com mensagem pré-preenchida identificando a campanha de origem.',
    icon: 'chat',
    highlighted: true,
  },
];

export const BOTTLENECK_CARDS: BottleneckCard[] = [
  {
    id: 'instagram',
    title: 'Anúncio direto no Instagram',
    description:
      'O cliente clica, se distrai com fotos antigas, vai olhar a concorrência e não chama no WhatsApp.',
    icon: 'smartphone',
  },
  {
    id: 'generic-site',
    title: 'Site institucional genérico',
    description:
      'Muita informação, vários botões e nenhuma oferta clara — o visitante fica confuso e fecha a aba.',
    icon: 'tab_close',
  },
  {
    id: 'no-tracking',
    title: 'Falta de rastreamento',
    description:
      'Você gasta dinheiro sem saber qual anúncio trouxe orçamento e qual só trouxe curioso.',
    icon: 'visibility_off',
  },
];

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: 'geral',
    pillar: '1. Página Geral do Negócio',
    role: 'A sede digital da empresa (história, autoridade, portfólio e todos os serviços).',
    benefit:
      'Gera confiança imediata quando alguém pesquisa a marca no Google ou Instagram.',
  },
  {
    id: 'oferta',
    pillar: '2. Página da Oferta Principal',
    role: 'Página focada em 1 único serviço carro-chefe, sem menu e sem distrações.',
    benefit:
      'Converte visitantes frios em pedidos de orçamento com taxa muito maior.',
  },
  {
    id: 'anuncios',
    pillar: '3. Campanha de Anúncios',
    role: 'Anúncios segmentados levando o público certo direto para a Página da Oferta.',
    benefit: 'Fluxo constante de novos contatos qualificados todos os dias.',
  },
];

export const SCOPE_ITEMS: ScopeItem[] = [
  {
    id: 'copy',
    title: 'Copywriting persuasivo',
    description:
      'Nós escrevemos todos os textos focados em venda (você não precisa se preocupar com o que escrever).',
    icon: 'edit_note',
  },
  {
    id: 'design',
    title: 'Design profissional e rápido',
    description:
      'Páginas leves, adaptadas para celular (onde está mais de 85% do tráfego) e carregamento instantâneo.',
    icon: 'speed',
  },
  {
    id: 'whatsapp',
    title: 'Integração direta com WhatsApp',
    description:
      'Botões estratégicos com mensagem personalizada para você identificar os leads da campanha.',
    icon: 'chat',
  },
  {
    id: 'pixel',
    title: 'Instalação de Pixel e Rastreamento',
    description:
      'Configuração técnica para medir conversões e otimizar o orçamento dos anúncios.',
    icon: 'analytics',
  },
  {
    id: 'ads',
    title: 'Setup e gestão inicial dos anúncios',
    description:
      'Criação dos criativos e segmentação regional para colocar sua oferta principal no ar atraindo compradores qualificados.',
    icon: 'rocket_launch',
    wide: true,
  },
];

export const BEFORE_ITEMS: string[] = [
  'Anúncio joga o cliente no feed do Instagram ou em um site cheio de menus.',
  'Visitante não encontra o preço ou o próximo passo e abandona a página.',
  'Zero rastreamento de qual campanha gerou orçamento real.',
];

export const AFTER_ITEMS: string[] = [
  'Página Geral valida a autoridade da empresa no Google e Instagram.',
  'Página da Oferta foca em 1 serviço e leva direto para o WhatsApp com mensagem pronta.',
  'Anúncios otimizados pelo Pixel para atrair compradores prontos para fechar.',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'day-1',
    timeframe: 'Dia 1',
    title: 'Diagnóstico e Oferta',
    description:
      'Reunião rápida de 20 minutos para definir o serviço carro-chefe e o público-alvo.',
  },
  {
    id: 'days-2-7',
    timeframe: 'Dias 2 a 7',
    title: 'Construção das Páginas',
    description:
      'Escrevemos os textos, criamos o design das duas páginas e configuramos os botões e rastreamento.',
  },
  {
    id: 'day-8',
    timeframe: 'A partir do Dia 8',
    title: 'Anúncios no Ar',
    description:
      'Ativamos as campanhas direcionando clientes para a oferta principal e acompanhamos os primeiros leads.',
    highlighted: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'textos-fotos',
    question: 'Preciso ter textos e fotos prontos?',
    answer:
      'Não. Na reunião inicial de 20 minutos colhemos as informações do seu negócio e nossa equipe escreve toda a copy persuasiva. Também orientamos exatamente quais fotos do seu espaço ou equipe enviar — ou geramos apoio visual profissional quando necessário.',
  },
  {
    id: 'investimento',
    question: 'Quanto preciso investir em anúncios?',
    answer:
      'A verba de mídia vai direto para a plataforma (Meta Ads ou Google Ads), sem taxas ocultas. Você pode começar com um valor diário acessível para a sua região e aumentar o investimento conforme os orçamentos chegarem no WhatsApp.',
  },
  {
    id: 'prazo-contatos',
    question: 'Em quanto tempo começo a receber contatos?',
    answer:
      'Assim que as páginas forem aprovadas e os anúncios ativados (a partir do Dia 8). Como os anúncios já direcionam para uma oferta clara com botão de WhatsApp, os primeiros contatos costumam chegar nas primeiras 48 horas no ar.',
  },
  {
    id: 'propriedade',
    question: 'A página fica sendo minha?',
    answer:
      'Sim, propriedade e transparência total. As duas páginas ficam no domínio da sua empresa e todas as contas de anúncio e dados de rastreamento pertencem exclusivamente ao seu negócio.',
  },
];
