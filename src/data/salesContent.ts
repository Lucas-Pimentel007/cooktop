import { CONFIG } from '../config';

export interface FeatureBlock {
  title: string;
  description: string;
}

export const SECTION_04_FEATURES: FeatureBlock[] = [
  {
    title: 'Diagnósticos organizados para você encontrar a falha',
    description:
      'Abra o material, localize o sintoma apresentado pelo cooktop ou o código exibido no painel e encontre a ficha correspondente para orientar sua investigação técnica.',
  },
  {
    title: 'Testes que você acompanha visualmente',
    description:
      'Consulte ilustrações de placas eletrônicas, sensores, bobinas, ventiladores, conexões e outros componentes, acompanhadas de orientações sobre o que observar e quais testes realizar.',
  },
  {
    title: 'Causas prováveis e decisões de reparo',
    description:
      'Entenda as possíveis origens da falha antes de substituir qualquer peça. Consulte critérios para decidir entre corrigir o problema, trocar um componente ou considerar o reparo inviável.',
  },
  {
    title: 'Orientações de orçamento e atendimento',
    description:
      'Tenha referências de valores de serviços e sugestões do que explicar ao cliente, facilitando a comunicação sobre o diagnóstico e as alternativas de reparo.',
  },
];

export const SECTION_06_AUDIENCE_CARDS: string[] = [
  'Identificar possíveis causas de falhas em cooktops de indução sem perder tempo procurando informações em materiais espalhados.',
  'Evitar a substituição desnecessária de placas e componentes, utilizando testes para fundamentar o diagnóstico.',
  'Consultar sintomas, códigos de erro e orientações técnicas diretamente pelo celular durante os atendimentos.',
  'Ter mais clareza para decidir entre consertar, trocar uma peça ou considerar o reparo inviável, apresentando um orçamento ao cliente.',
];

export const SECTION_07_CONTENT_LIST: string[] = [
  '52 fichas visuais de diagnóstico em PDF.',
  'Material organizado por sintomas e categorias de falhas.',
  'Fichas em formato A4 prontas para imprimir.',
  'Diagnóstico de cooktops que não ligam.',
  'Falhas de alimentação e proteção elétrica.',
  'Problemas após queda ou oscilação de energia.',
  'Disjuntores desarmando durante o funcionamento.',
  'Identificação de problemas de fiação e alimentação.',
  'Falhas no reconhecimento de panelas.',
  'Problemas de aquecimento e potência.',
  'Desligamento automático e proteção térmica.',
  'Falhas de ventilação e superaquecimento.',
  'Códigos de erro da Electrolux.',
  'Códigos de erro da Brastemp.',
  'Códigos de erro da Philco.',
  'Diagnóstico de zonas que não aquecem.',
  'Orientações sobre bobinas de indução e IGBTs.',
  'Falhas no painel touch e na interface.',
  'Problemas de vidro, vedação e instalação.',
  'Testes rápidos e causas prováveis das falhas.',
  'Critérios para consertar, trocar peças ou condenar.',
  'Faixas de orçamento e orientações de atendimento.',
  'Alertas de segurança para profissionais qualificados.',
  'Acesso vitalício ao material, conforme as condições da oferta.',
];

export interface BonusItem {
  number: number;
  image: string;
  imageKey: string;
  title: string;
  paragraphs: string[];
  value: string;
}

export const SECTION_08_BONUSES: BonusItem[] = [
  {
    number: 1,
    image: CONFIG.imagens.bonus1,
    imageKey: 'bonus1',
    title: 'Tabela de Códigos de Erro por Marca',
    paragraphs: [
      'Consulta rápida com códigos de erro de cooktops Electrolux, Brastemp e Philco organizados por fabricante para evitar confusões no diagnóstico.',
    ],
    value: 'R$14,90',
  },
  {
    number: 2,
    image: CONFIG.imagens.bonus2,
    imageKey: 'bonus2',
    title: 'Calculadora de Orçamento',
    paragraphs: [
      'Organize custos de visita, peças, mão de obra e margem de lucro para precificar seus serviços com clareza, com exemplos práticos.',
    ],
    value: 'R$16,90',
  },
  {
    number: 3,
    image: CONFIG.imagens.bonus3,
    imageKey: 'bonus3',
    title: 'Scripts de WhatsApp',
    paragraphs: [
      'Mensagens prontas para enviar orçamentos, cobrar visita técnica, explicar quando o reparo não compensa e informar condições de garantia.',
    ],
    value: 'R$12,90',
  },
  {
    number: 4,
    image: CONFIG.imagens.bonus4,
    imageKey: 'bonus4',
    title: 'Checklist de Instalação',
    paragraphs: [
      'Confira ventilação do nicho, circuito elétrico, aterramento, fiação e vedação antes de atribuir a falha à placa do aparelho.',
    ],
    value: 'R$13,90',
  },
  {
    number: 5,
    image: CONFIG.imagens.bonus5,
    imageKey: 'bonus5',
    title: 'Guia de Decisão: Conserta, Troca ou Condena',
    paragraphs: [
      'Avalie custo do reparo, estado geral do cooktop e disponibilidade de peças para orientar o cliente com segurança e transparência.',
    ],
    value: 'R$17,90',
  },
];

export interface TestimonialItem {
  id: string;
  topic: string;
  image: string;
  quote: string;
  namePlaceholder: string;
  locationPlaceholder: string;
}

export const SECTION_09_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'depoimento1',
    topic: 'Diagnóstico',
    image: CONFIG.imagens.depoimento1,
    quote:
      '“Trabalho com linha branca e achei a organização das fichas muito prática. Dá pra abrir no celular e consultar as possíveis causas sem ficar procurando informação em um monte de lugar.”',
    namePlaceholder: 'Marcos Antônio Ribeiro',
    locationPlaceholder: 'Campinas, SP',
  },
  {
    id: 'depoimento2',
    topic: 'Economia de tempo',
    image: CONFIG.imagens.depoimento2,
    quote:
      '“Gostei principalmente da parte dos códigos de erro e dos testes. O material vai direto ao ponto, sem ficar enrolando. Pra quem atende na casa do cliente, esse tipo de consulta ajuda bastante.”',
    namePlaceholder: 'Rogério Alves da Silva',
    locationPlaceholder: 'Contagem, MG',
  },
  {
    id: 'depoimento3',
    topic: 'Orçamento e decisão',
    image: CONFIG.imagens.depoimento3,
    quote:
      '“Uma coisa que achei interessante foi a parte de decidir se compensa reparar ou trocar a peça. As orientações de orçamento e de como explicar o problema pro cliente também são bem úteis.”',
    namePlaceholder: 'Cláudio José Ferreira',
    locationPlaceholder: 'Londrina, PR',
  },
];

export const BASIC_PLAN_FEATURES: { text: string; included: boolean }[] = [
  { text: '52 fichas visuais de diagnóstico.', included: true },
  { text: 'Material digital em PDF.', included: true },
  { text: 'Acesso imediato.', included: true },
  { text: 'Consulta pelo celular ou computador.', included: true },
  { text: 'Fichas em A4 para imprimir.', included: true },
  { text: 'Não inclui os 5 bônus exclusivos.', included: false },
];

export const COMPLETE_PLAN_FEATURES: string[] = [
  '52 Diagnósticos Visuais de Cooktop de Indução.',
  'Tabela de Códigos de Erro por Marca.',
  'Calculadora de Orçamento.',
  'Scripts de WhatsApp.',
  'Checklist de Instalação.',
  'Guia de Decisão: Conserta, Troca ou Condena.',
  'Envio após confirmação do pagamento.',
  'Acesso vitalício ao material.',
  'Fichas prontas para imprimir.',
  'Garantia conforme as condições da oferta.',
];

export const POPUP_BENEFITS: string[] = [
  '52 Diagnósticos Visuais de Cooktop de Indução.',
  'Tabela de Códigos de Erro por Marca.',
  'Calculadora de Orçamento.',
  'Scripts de WhatsApp.',
  'Checklist de Instalação.',
  'Guia de Decisão: Conserta, Troca ou Condena.',
];

export interface StepItem {
  step: string;
  image: string;
  imageKey: string;
  description: string[];
}

export const SECTION_12_STEPS: StepItem[] = [
  {
    step: 'Passo 1',
    image: CONFIG.imagens.passo1,
    imageKey: 'passo1',
    description: [
      'Você escolhe seu plano e finaliza a compra de forma segura.',
    ],
  },
  {
    step: 'Passo 2',
    image: CONFIG.imagens.passo2,
    imageKey: 'passo2',
    description: [
      'Receba o acesso ao material diretamente no seu e-mail.',
      'Liberado após a confirmação do pagamento.',
      'Celular • Tablet • Computador.',
    ],
  },
  {
    step: 'Passo 3',
    image: CONFIG.imagens.passo3,
    imageKey: 'passo3',
    description: [
      'Baixe o material e consulte as fichas sempre que precisar durante seus atendimentos.',
      'Baixar o PDF • Consultar os diagnósticos • Imprimir as páginas.',
    ],
  },
];

export interface FaqItem {
  question: string;
  paragraphs: string[];
}

export function getFaqItems(garantiaDias: number): FaqItem[] {
  return [
    {
      question:
        'Pergunta 1 — Como recebo os 52 Diagnósticos Visuais de Cooktop de Indução?',
      paragraphs: [
        'Após a confirmação do pagamento, você receberá as instruções de acesso pelo e-mail cadastrado na compra.',
        'O material é digital e não possui envio físico.',
      ],
    },
    {
      question:
        'Pergunta 2 — Consigo encontrar rapidamente o defeito que preciso investigar?',
      paragraphs: [
        'Sim. As fichas são organizadas por sintomas e categorias de falhas, permitindo localizar o diagnóstico correspondente sem precisar consultar todo o material.',
      ],
    },
    {
      question:
        'Pergunta 3 — O material apresenta testes ou apenas uma lista de defeitos?',
      paragraphs: [
        'Cada ficha apresenta o sintoma, testes rápidos, causas prováveis, critérios de decisão, orientações de orçamento, comunicação com o cliente e alertas de segurança quando aplicáveis.',
      ],
    },
    {
      question:
        'Pergunta 4 — O material aborda códigos de erro de diferentes marcas?',
      paragraphs: [
        'Sim. Existem fichas específicas para códigos de erro da Electrolux, Brastemp e Philco.',
        'Como os códigos podem mudar de significado entre marcas e modelos, é necessário consultar o manual correspondente ao equipamento.',
      ],
    },
    {
      question: 'Pergunta 5 — As fichas possuem imagens e ilustrações?',
      paragraphs: [
        'Sim. O material possui ilustrações técnicas, ícones, componentes eletrônicos, diagramas e informações organizadas visualmente para facilitar a consulta.',
      ],
    },
    {
      question:
        'Pergunta 6 — Consigo saber se compensa consertar ou trocar a peça?',
      paragraphs: [
        'As fichas apresentam critérios para orientar a decisão entre reparar, substituir componentes ou considerar a recuperação inviável.',
        'A decisão final depende do diagnóstico realizado, das condições de segurança, do custo e do estado do aparelho.',
      ],
    },
    {
      question: 'Pergunta 7 — Como o material está organizado?',
      paragraphs: [
        'O conteúdo é dividido em sete categorias principais: alimentação, panelas e detecção, proteção térmica, códigos de erro, zonas e potência, touch e interface, vidro e instalação.',
      ],
    },
    {
      question: 'Pergunta 8 — Serve para técnicos de linha branca?',
      paragraphs: [
        'Sim. O material foi desenvolvido especialmente para técnicos qualificados de linha branca, profissionais autônomos e assistências técnicas que trabalham com cooktops de indução.',
      ],
    },
    {
      question:
        'Pergunta 9 — Serve para quem está começando a trabalhar com cooktops de indução?',
      paragraphs: [
        'O material pode auxiliar profissionais que já possuem formação técnica e desejam ampliar seus conhecimentos sobre cooktops de indução.',
        'Ele não substitui cursos profissionalizantes, treinamento em segurança elétrica ou capacitação técnica.',
      ],
    },
    {
      question:
        'Pergunta 10 — Qual é a diferença entre o Plano Básico e o Plano Completo?',
      paragraphs: [
        'O Plano Básico inclui as 52 fichas visuais de diagnóstico.',
        'O Plano Completo inclui as mesmas 52 fichas e os cinco bônus exclusivos: tabela de códigos, calculadora de orçamento, scripts de WhatsApp, checklist de instalação e guia de decisão.',
      ],
    },
    {
      question: 'Pergunta 11 — Quanto tempo leva para receber o material?',
      paragraphs: [
        'O acesso será liberado após a confirmação do pagamento, conforme o processamento do meio de pagamento utilizado.',
        'Você receberá as instruções pelos contatos informados na compra.',
      ],
    },
    {
      question: 'Pergunta 12 — Posso imprimir as fichas?',
      paragraphs: [
        'Sim. As fichas foram desenvolvidas em formato A4 vertical e podem ser impressas para consulta durante os atendimentos ou na bancada de trabalho.',
      ],
    },
    {
      question: 'Pergunta 13 — O material possui garantia?',
      paragraphs: [
        `Sim. Você terá ${garantiaDias} dias para acessar e avaliar o material, desde que esse seja o prazo contratado na oferta.`,
        'Caso não fique satisfeito, poderá solicitar o reembolso dentro do período informado.',
      ],
    },
  ];
}
