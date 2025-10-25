
import React from "react";
import { 
  Settings, 
  TrendingUp, 
  Smartphone, 
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const servicesData = [
  {
    title: "Implementação Estratégica",
    description: "Projetamos e integramos sistemas de gestão adaptados ao seu negócio, sem complicações.",
    icon: Settings,
    color: "from-blue-500 to-purple-500",
    features: ["Análise de necessidades", "Integração sem interrupções", "Capacitação completa"]
  },
  {
    title: "Melhoria Contínua",
    description: "Otimizamos processos e sistemas existentes para que funcionem melhor, com menos esforço.",
    icon: TrendingUp,
    color: "from-green-500 to-teal-500",
    features: ["Análise de desempenho", "Otimização de processos", "Monitoramento constante"]
  },
  {
    title: "Digitalização Inteligente",
    description: "Levamos suas operações ao mundo digital, passo a passo e com foco prático.",
    icon: Smartphone,
    color: "from-orange-500 to-amber-500",
    features: ["Migração gradual", "Interfaces intuitivas", "Backup completo"]
  },
  {
    title: "Automação Eficiente",
    description: "Transformamos tarefas manuais em fluxos automáticos que economizam tempo e reduzem erros.",
    icon: Zap,
    color: "from-red-500 to-pink-500",
    features: ["Fluxos automatizados", "Redução de erros", "Economia de tempo"]
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 right-0 w-72 h-72 bg-exertion-100 dark:bg-exertion-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 -left-20 w-80 h-80 bg-gray-100 dark:bg-gray-800/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <span className="inline-block px-3 py-1 bg-exertion-100 dark:bg-exertion-900/30 text-exertion-600 dark:text-exertion-400 rounded-full text-sm font-medium mb-4">
            Nossas Especialidades
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Especialistas em Sistemas de Gestão Empresarial</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Ajudamos empresas de todos os setores a implementar, melhorar, digitalizar e automatizar seus sistemas de gestão.
            Desde a primeira etapa até a otimização total, projetamos soluções sob medida para que sua operação seja mais eficiente, escalável e competitiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <div 
              key={index}
              className="service-card bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${service.color}`}></div>
              <div className="p-6">
                <div className="mb-4 relative">
                  <div className={`w-14 h-14 rounded-lg flex items-center justify-center bg-gradient-to-br ${service.color} text-white transition-transform group-hover:scale-110`}>
                    <service.icon size={24} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                      <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-2`}></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 pt-0 mt-auto">
                <Link 
                  to="/contacto" 
                  className="text-exertion-600 dark:text-exertion-400 font-medium hover:text-exertion-700 dark:hover:text-exertion-300 transition-colors text-sm"
                >
                  Saiba Mais →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
