import React from "react";
import { Search, Palette, Code, Rocket } from "lucide-react";

const phases = [
  {
    number: 1,
    icon: Search,
    title: "Discovery",
    duration: "1-2 dias",
    description: "Entendemos suas necessidades, desafios e objetivos de negócio.",
    deliverables: [
      "Análise de requisitos",
      "Identificação de casos de uso",
      "Proposta técnica detalhada"
    ],
    color: "blue"
  },
  {
    number: 2,
    icon: Palette,
    title: "Design & Prototipagem",
    duration: "3-5 dias",
    description: "Criamos wireframes e protótipos funcionais do seu agente IA.",
    deliverables: [
      "Fluxos de conversação",
      "Protótipo interativo",
      "Definição de integrações"
    ],
    color: "purple"
  },
  {
    number: 3,
    icon: Code,
    title: "Desenvolvimento",
    duration: "2-4 semanas",
    description: "Construímos e treinamos seu agente com as melhores práticas de IA.",
    deliverables: [
      "Agente IA funcional",
      "Integrações completas",
      "Testes e otimização"
    ],
    color: "green"
  },
  {
    number: 4,
    icon: Rocket,
    title: "Deploy & Monitoramento",
    duration: "Contínuo",
    description: "Colocamos seu agente em produção com monitoramento 24/7.",
    deliverables: [
      "Deploy em produção",
      "Dashboard de métricas",
      "Suporte e melhorias"
    ],
    color: "orange"
  }
];

const colorMap: Record<string, { bg: string; text: string; border: string; line: string }> = {
  blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500", line: "bg-blue-500" },
  purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500", line: "bg-purple-500" },
  green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500", line: "bg-green-500" },
  orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500", line: "bg-orange-500" }
};

const ProcessSection = () => {
  return (
    <section className="section-padding bg-zinc-900 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium mb-4">
            Nosso Processo
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Construímos seu Agente IA</h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto">
            Um processo ágil e transparente, do conceito à produção em semanas, não meses.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:block relative">
            {/* Connecting Line */}
            <div className="absolute top-16 left-0 right-0 h-1 bg-zinc-700"></div>
            <div className="absolute top-16 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-green-500 to-orange-500 animate-pulse-soft" style={{ width: "100%" }}></div>

            <div className="grid grid-cols-4 gap-8">
              {phases.map((phase, idx) => {
                const Icon = phase.icon;
                const colors = colorMap[phase.color];
                
                return (
                  <div key={idx} className="relative animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                    {/* Phase Number/Icon */}
                    <div className="relative z-10 flex flex-col items-center mb-6">
                      <div className={`w-16 h-16 rounded-full ${colors.bg} border-4 ${colors.border} flex items-center justify-center ${colors.text} mb-4 bg-zinc-900`}>
                        <Icon size={28} />
                      </div>
                      <span className={`text-sm font-bold ${colors.text}`}>{phase.duration}</span>
                    </div>

                    {/* Phase Content */}
                    <div className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-xl p-6 hover:border-zinc-600 transition-all">
                      <h3 className="text-xl font-bold mb-2 text-zinc-100">{phase.title}</h3>
                      <p className="text-sm text-zinc-400 mb-4">{phase.description}</p>
                      
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-zinc-300 uppercase">Entregas:</p>
                        <ul className="space-y-1">
                          {phase.deliverables.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start text-xs text-zinc-400">
                              <span className={`${colors.text} mr-2`}>•</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Stack */}
          <div className="md:hidden space-y-6">
            {phases.map((phase, idx) => {
              const Icon = phase.icon;
              const colors = colorMap[phase.color];
              
              return (
                <div key={idx} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-xl p-6">
                    <div className="flex items-start mb-4">
                      <div className={`w-12 h-12 rounded-lg ${colors.bg} flex items-center justify-center ${colors.text} mr-4 flex-shrink-0`}>
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-zinc-100">{phase.title}</h3>
                        <span className={`text-sm ${colors.text}`}>{phase.duration}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-zinc-400 mb-4">{phase.description}</p>
                    
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-zinc-300 uppercase">Entregas:</p>
                      <ul className="space-y-1">
                        {phase.deliverables.map((item, itemIdx) => (
                          <li key={itemIdx} className="flex items-start text-xs text-zinc-400">
                            <span className={`${colors.text} mr-2`}>•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-zinc-400 mb-6">Pronto para começar seu projeto?</p>
          <button 
            onClick={() => {
              if ((window as any).$chatwoot) {
                (window as any).$chatwoot.toggle('open');
              }
            }}
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/50 transition-all cursor-pointer"
          >
            Iniciar Projeto
            <Rocket size={20} className="ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
