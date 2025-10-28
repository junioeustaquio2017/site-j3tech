import React from "react";
import { MessageCircle, FileText, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const useCases = [
  {
    icon: MessageCircle,
    title: "Agente de Atendimento 24/7",
    description: "Atenda seus clientes instantaneamente, a qualquer hora, com respostas precisas e contextualizadas.",
    features: [
      "Respostas instantâneas",
      "Suporte multilíngue",
      "Integração com sistemas existentes",
      "Escalabilidade infinita"
    ],
    color: "blue"
  },
  {
    icon: FileText,
    title: "Análise de Documentos",
    description: "Extraia insights valiosos de contratos, relatórios e documentos complexos automaticamente.",
    features: [
      "Processamento de PDFs e documentos",
      "Extração de dados estruturados",
      "Análise de sentimento",
      "Resumos automáticos"
    ],
    color: "purple"
  },
  {
    icon: TrendingUp,
    title: "Agente de Vendas",
    description: "Qualifique leads, agende reuniões e feche negócios com um assistente de vendas inteligente.",
    features: [
      "Qualificação automática de leads",
      "Follow-up personalizado",
      "Agendamento inteligente",
      "Análise de conversas"
    ],
    color: "green"
  },
  {
    icon: Users,
    title: "Agente de RH",
    description: "Automatize recrutamento, onboarding e gestão de talentos com IA avançada.",
    features: [
      "Triagem de currículos",
      "Agendamento de entrevistas",
      "Onboarding automatizado",
      "FAQ interno 24/7"
    ],
    color: "orange"
  }
];

const colorMap: Record<string, { bg: string; text: string; border: string; shadow: string }> = {
  blue: { 
    bg: "bg-blue-500/10", 
    text: "text-blue-400", 
    border: "border-blue-500/50",
    shadow: "shadow-blue-500/20"
  },
  purple: { 
    bg: "bg-purple-500/10", 
    text: "text-purple-400", 
    border: "border-purple-500/50",
    shadow: "shadow-purple-500/20"
  },
  green: { 
    bg: "bg-green-500/10", 
    text: "text-green-400", 
    border: "border-green-500/50",
    shadow: "shadow-green-500/20"
  },
  orange: { 
    bg: "bg-orange-500/10", 
    text: "text-orange-400", 
    border: "border-orange-500/50",
    shadow: "shadow-orange-500/20"
  }
};

const UseCasesSection = () => {
  return (
    <section className="section-padding bg-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm font-medium mb-4">
            Casos de Uso
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Agentes para Cada Necessidade</h2>
          <p className="text-base text-zinc-400 max-w-3xl mx-auto">
            Desenvolvemos agentes inteligentes customizados para resolver problemas reais do seu negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {useCases.map((useCase, idx) => {
            const Icon = useCase.icon;
            const colors = colorMap[useCase.color];
            
            return (
              <div 
                key={idx}
                className={`group bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-xl p-8 hover:border-${useCase.color}-500/50 transition-all duration-300 hover:shadow-lg hover:${colors.shadow} animate-fade-in`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-xl ${colors.bg} flex items-center justify-center ${colors.text} mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-zinc-100">{useCase.title}</h3>
                <p className="text-zinc-400 mb-6">{useCase.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {useCase.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start">
                      <div className={`w-5 h-5 rounded-full ${colors.bg} ${colors.text} flex items-center justify-center mr-3 mt-0.5 flex-shrink-0`}>
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-zinc-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/contacto"
                  className={`inline-flex items-center ${colors.text} hover:underline font-medium group-hover:translate-x-1 transition-transform`}
                >
                  Agendar Demo
                  <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link 
            to="/contacto"
            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/50 transition-all"
          >
            Ver Todos os Casos de Uso
            <ArrowRight size={20} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
