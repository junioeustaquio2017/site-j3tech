import React from "react";
import { Brain, Code, Database, Cloud, Zap, Cpu } from "lucide-react";

const technologies = [
  {
    category: "Modelos de IA",
    items: [
      { name: "OpenAI GPT", icon: Brain, description: "Modelos de linguagem avançados" },
      { name: "Google Gemini", icon: Brain, description: "IA multimodal de próxima geração" },
      { name: "Claude", icon: Brain, description: "Raciocínio avançado e análise" },
      { name: "Llama", icon: Brain, description: "Modelos open-source customizáveis" }
    ]
  },
  {
    category: "Frameworks de IA",
    items: [
      { name: "LangChain", icon: Zap, description: "Orquestração de agentes" },
      { name: "LlamaIndex", icon: Database, description: "RAG e busca vetorial" },
      { name: "AutoGen", icon: Cpu, description: "Agentes multi-agente" },
      { name: "CrewAI", icon: Zap, description: "Colaboração de agentes" }
    ]
  },
  {
    category: "Desenvolvimento",
    items: [
      { name: "React", icon: Code, description: "Interface moderna e reativa" },
      { name: "Python", icon: Code, description: "Backend de IA e ML" },
      { name: "TypeScript", icon: Code, description: "Desenvolvimento type-safe" },
      { name: "FastAPI", icon: Zap, description: "APIs de alta performance" }
    ]
  },
  {
    category: "Infraestrutura",
    items: [
      { name: "Supabase", icon: Database, description: "Backend e banco de dados" },
      { name: "Vercel", icon: Cloud, description: "Deploy e hosting" },
      { name: "Docker", icon: Cloud, description: "Containerização" },
      { name: "AWS", icon: Cloud, description: "Infraestrutura cloud" }
    ]
  }
];

const TechStackSection = () => {
  return (
    <section className="section-padding bg-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-sm font-medium mb-4">
            Nossa Stack Tecnológica
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Tecnologias de Ponta</h2>
          <p className="text-base text-zinc-400 max-w-3xl mx-auto">
            Utilizamos as melhores ferramentas e frameworks para construir agentes inteligentes que realmente funcionam.
          </p>
        </div>

        <div className="space-y-12">
          {technologies.map((tech, idx) => (
            <div key={idx} className="animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <h3 className="text-lg font-semibold mb-6 text-blue-400">{tech.category}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tech.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={itemIdx}
                      className="group relative bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                          <Icon size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1 text-zinc-100">{item.name}</h4>
                          <p className="text-sm text-zinc-400">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
