export type AgentCategory = "vendas" | "atendimento" | "analise" | "educacao" | "criatividade";

export interface AgentType {
  id: string;
  emoji: string;
  title: string;
  category: AgentCategory;
  color: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  benefits: string[];
  useCases: string[];
}

export const agentTypes: AgentType[] = [
  {
    id: "vendas",
    emoji: "💰",
    title: "Agente IA de Vendas",
    category: "vendas",
    color: "from-green-500 to-emerald-600",
    shortDescription: "Qualifique leads e feche negócios automaticamente",
    fullDescription: "Qualifique leads, negocie propostas e feche vendas automaticamente com IA conversacional avançada que entende contexto e objeções.",
    features: [
      "Qualificação automática de leads com scoring inteligente",
      "Follow-up personalizado no momento ideal",
      "Negociação de propostas com análise de objeções",
      "Agendamento inteligente de reuniões",
      "Integração com CRM e ferramentas de vendas"
    ],
    benefits: [
      "Aumenta taxa de conversão em até 40%",
      "Reduz ciclo de vendas em 50%",
      "Disponível 24/7 sem custos adicionais"
    ],
    useCases: [
      "E-commerce de alto ticket",
      "SaaS B2B",
      "Serviços profissionais"
    ]
  },
  {
    id: "sdr",
    emoji: "📊",
    title: "Agente IA SDR",
    category: "vendas",
    color: "from-blue-500 to-cyan-600",
    shortDescription: "Prospecção e qualificação automática de leads",
    fullDescription: "Automatize todo o processo de prospecção com um agente que pesquisa, qualifica e engaja leads potenciais com mensagens personalizadas.",
    features: [
      "Pesquisa automática de prospects ideais",
      "Personalização em massa de mensagens",
      "Qualificação BANT automatizada",
      "Nutrição de leads com conteúdo relevante",
      "Relatórios detalhados de performance"
    ],
    benefits: [
      "Aumenta pipeline em 3x",
      "Reduz custo por lead em 60%",
      "Melhora qualidade dos leads em 45%"
    ],
    useCases: [
      "Empresas B2B",
      "Startups em crescimento",
      "Equipes de vendas corporativas"
    ]
  },
  {
    id: "atendimento",
    emoji: "📞",
    title: "Agente IA de Atendimento",
    category: "atendimento",
    color: "from-blue-600 to-indigo-600",
    shortDescription: "Atendimento ao cliente 24/7 inteligente",
    fullDescription: "Resolva dúvidas, processe solicitações e ofereça suporte instantâneo em múltiplos canais com compreensão de contexto e tom personalizado.",
    features: [
      "Respostas instantâneas em múltiplos idiomas",
      "Integração com WhatsApp, chat e e-mail",
      "Escalonamento inteligente para humanos",
      "Base de conhecimento auto-atualizável",
      "Análise de sentimento em tempo real"
    ],
    benefits: [
      "Reduz tempo de resposta em 80%",
      "Aumenta satisfação do cliente em 35%",
      "Economiza até 70% em custos de suporte"
    ],
    useCases: [
      "E-commerce",
      "Empresas de SaaS",
      "Serviços financeiros"
    ]
  },
  {
    id: "suporte-tecnico",
    emoji: "⚒️",
    title: "Agente IA de Suporte Técnico",
    category: "atendimento",
    color: "from-orange-500 to-red-600",
    shortDescription: "Resolução técnica automatizada e eficiente",
    fullDescription: "Diagnostique problemas técnicos, forneça soluções passo-a-passo e execute troubleshooting avançado com conhecimento especializado.",
    features: [
      "Diagnóstico automático de problemas",
      "Tutoriais interativos passo-a-passo",
      "Acesso a documentação técnica completa",
      "Logs e análise de erros em tempo real",
      "Integração com sistemas de ticketing"
    ],
    benefits: [
      "Resolve 60% dos tickets automaticamente",
      "Reduz tempo médio de resolução em 50%",
      "Melhora First Call Resolution em 40%"
    ],
    useCases: [
      "Software B2B",
      "Plataformas SaaS",
      "Produtos tecnológicos"
    ]
  },
  {
    id: "tutor",
    emoji: "🧑‍🏫",
    title: "Agente IA Tutor para Cursos Online",
    category: "educacao",
    color: "from-purple-500 to-pink-600",
    shortDescription: "Educação personalizada e interativa",
    fullDescription: "Ofereça tutoria personalizada, responda dúvidas, avalie progresso e adapte o ensino ao ritmo de cada aluno com inteligência pedagógica.",
    features: [
      "Tutoria personalizada 24/7",
      "Avaliação contínua de progresso",
      "Adaptação ao ritmo do aluno",
      "Feedback imediato e construtivo",
      "Gamificação e engajamento"
    ],
    benefits: [
      "Aumenta taxa de conclusão em 55%",
      "Melhora satisfação dos alunos em 45%",
      "Reduz carga dos instrutores em 60%"
    ],
    useCases: [
      "Plataformas de e-learning",
      "Cursos corporativos",
      "Instituições de ensino"
    ]
  },
  {
    id: "agendamento",
    emoji: "📅",
    title: "Agente IA de Agendamento",
    category: "vendas",
    color: "from-teal-500 to-cyan-600",
    shortDescription: "Gestão inteligente de agenda e compromissos",
    fullDescription: "Automatize agendamentos, reagendamentos e lembretes com inteligência de horários, fusos e disponibilidade em tempo real.",
    features: [
      "Agendamento automático por chat ou e-mail",
      "Sincronização com Google Calendar e Outlook",
      "Lembretes inteligentes multi-canal",
      "Gerenciamento de fusos horários",
      "Reagendamentos e cancelamentos automáticos"
    ],
    benefits: [
      "Reduz no-shows em 70%",
      "Economiza 10h/semana por profissional",
      "Aumenta taxa de ocupação em 40%"
    ],
    useCases: [
      "Clínicas e consultórios",
      "Empresas de serviços",
      "Equipes de vendas"
    ]
  },
  {
    id: "carrinho-abandonado",
    emoji: "💸",
    title: "Agente IA de Carrinho Abandonado",
    category: "vendas",
    color: "from-yellow-500 to-orange-600",
    shortDescription: "Recupere vendas perdidas automaticamente",
    fullDescription: "Identifique carrinhos abandonados, entenda motivos e reconquiste clientes com ofertas personalizadas e comunicação oportuna.",
    features: [
      "Detecção em tempo real de abandono",
      "Mensagens personalizadas por segmento",
      "Ofertas dinâmicas e incentivos",
      "Multi-canal: e-mail, SMS, WhatsApp",
      "A/B testing automático de estratégias"
    ],
    benefits: [
      "Recupera até 30% dos carrinhos abandonados",
      "Aumenta receita em 15-25%",
      "ROI médio de 15:1"
    ],
    useCases: [
      "E-commerce",
      "Lojas virtuais",
      "Marketplaces"
    ]
  },
  {
    id: "analise-dados",
    emoji: "📈",
    title: "Agente IA de Análise de Dados",
    category: "analise",
    color: "from-orange-600 to-red-600",
    shortDescription: "Insights inteligentes e automatizados",
    fullDescription: "Analise grandes volumes de dados, identifique padrões, gere relatórios automatizados e forneça insights acionáveis em linguagem natural.",
    features: [
      "Análise preditiva e forecasting",
      "Detecção de anomalias em tempo real",
      "Relatórios automatizados personalizados",
      "Visualizações interativas de dados",
      "Recomendações baseadas em dados"
    ],
    benefits: [
      "Reduz tempo de análise em 80%",
      "Identifica oportunidades 5x mais rápido",
      "Aumenta precisão de previsões em 40%"
    ],
    useCases: [
      "E-commerce e varejo",
      "Empresas de marketing",
      "Gestores de produto"
    ]
  },
  {
    id: "onboarding",
    emoji: "👋",
    title: "Agente IA de Onboarding",
    category: "educacao",
    color: "from-indigo-500 to-purple-600",
    shortDescription: "Integração eficiente de novos usuários",
    fullDescription: "Guie novos usuários pelo produto, ofereça tours personalizados, responda dúvidas e acelere time-to-value com tutoriais interativos.",
    features: [
      "Tours guiados personalizados",
      "Tutoriais interativos contextuais",
      "Respostas instantâneas a dúvidas",
      "Acompanhamento de progresso",
      "Notificações e dicas proativas"
    ],
    benefits: [
      "Reduz churn nos primeiros 30 dias em 50%",
      "Aumenta ativação em 65%",
      "Acelera time-to-value em 40%"
    ],
    useCases: [
      "Produtos SaaS",
      "Aplicativos mobile",
      "Plataformas complexas"
    ]
  },
  {
    id: "customer-success",
    emoji: "😃",
    title: "Agente IA de Customer Success",
    category: "atendimento",
    color: "from-green-600 to-teal-600",
    shortDescription: "Sucesso do cliente proativo e escalável",
    fullDescription: "Monitore saúde da conta, identifique riscos de churn, ofereça upsell/cross-sell estratégico e garanta renovações com engajamento proativo.",
    features: [
      "Monitoramento de health score",
      "Alertas de risco de churn",
      "Recomendações de upsell/cross-sell",
      "Check-ins automatizados",
      "NPS e feedback contínuo"
    ],
    benefits: [
      "Reduz churn em 35%",
      "Aumenta lifetime value em 50%",
      "Melhora NPS em 20 pontos"
    ],
    useCases: [
      "SaaS B2B",
      "Empresas de assinatura",
      "Plataformas corporativas"
    ]
  },
  {
    id: "copywriting",
    emoji: "✍️",
    title: "Agente IA de Copywriting",
    category: "criatividade",
    color: "from-pink-500 to-rose-600",
    shortDescription: "Criação de conteúdo persuasivo e otimizado",
    fullDescription: "Gere copies persuasivos, adapte tom de voz, otimize para conversão e crie variações A/B com criatividade e estratégia de marketing.",
    features: [
      "Geração de copies para ads, emails e landing pages",
      "Adaptação de tom de voz da marca",
      "Otimização para SEO e conversão",
      "Variações A/B automáticas",
      "Múltiplos idiomas e formatos"
    ],
    benefits: [
      "Aumenta taxa de conversão em 30%",
      "Reduz tempo de criação em 90%",
      "Melhora consistência de marca em 100%"
    ],
    useCases: [
      "Agências de marketing",
      "E-commerce",
      "Startups em crescimento"
    ]
  },
  {
    id: "pesquisa-mercado",
    emoji: "🔍",
    title: "Agente IA de Pesquisa de Mercado",
    category: "analise",
    color: "from-cyan-500 to-blue-600",
    shortDescription: "Inteligência competitiva automatizada",
    fullDescription: "Monitore concorrentes, analise tendências, identifique oportunidades de mercado e forneça insights estratégicos em tempo real.",
    features: [
      "Monitoramento de concorrentes 24/7",
      "Análise de tendências e demanda",
      "Identificação de gaps de mercado",
      "Relatórios de inteligência competitiva",
      "Alertas de movimentos estratégicos"
    ],
    benefits: [
      "Identifica oportunidades 3x mais rápido",
      "Reduz custos de pesquisa em 70%",
      "Aumenta vantagem competitiva"
    ],
    useCases: [
      "Startups e scale-ups",
      "Empresas de consultoria",
      "Gestores de produto"
    ]
  }
];

export const agentCategories = {
  vendas: {
    label: "Vendas",
    color: "text-green-500"
  },
  atendimento: {
    label: "Atendimento",
    color: "text-blue-500"
  },
  analise: {
    label: "Análise",
    color: "text-orange-500"
  },
  educacao: {
    label: "Educação",
    color: "text-purple-500"
  },
  criatividade: {
    label: "Criatividade",
    color: "text-pink-500"
  }
};
