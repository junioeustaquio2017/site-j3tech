
import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import { Server, Bot, Compass, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import ServicioDetallado from "@/components/servicios/ServicioDetallado";
import ProcesoEtapa from "@/components/servicios/ProcesoEtapa";

const Servicios = () => {
  const serviciosDetallados = [
    {
      title: "Implementação Estratégica",
      description: "Projetamos e integramos sistemas de gestão adaptados ao seu negócio, sem complicações.",
      icon: Server,
      path: "/servicios/implementacion",
      features: [
        "Análise de necessidades específicas",
        "Design de arquitetura personalizada",
        "Integração sem interrupções",
        "Capacitação completa da equipe"
      ]
    },
    {
      title: "Melhoria Contínua",
      description: "Otimizamos processos e sistemas existentes para que funcionem melhor, com menos esforço.",
      icon: Bot,
      path: "/servicios/mejora-continua",
      features: [
        "Análise de desempenho atual",
        "Identificação de oportunidades",
        "Otimização de processos",
        "Monitoramento e ajustes constantes"
      ]
    },
    {
      title: "Digitalização Inteligente",
      description: "Levamos suas operações ao mundo digital, passo a passo e com abordagem prática.",
      icon: Compass,
      path: "/servicios/digitalizacion",
      features: [
        "Migração gradual e segura",
        "Interfaces intuitivas",
        "Backup e recuperação",
        "Capacitação personalizada"
      ]
    },
    {
      title: "Automação Eficiente",
      description: "Transformamos tarefas manuais em fluxos automáticos que economizam tempo e reduzem erros.",
      icon: Lightbulb,
      path: "/servicios/automatizacion",
      features: [
        "Fluxos de trabalho automatizados",
        "Redução significativa de erros",
        "Economia substancial de tempo",
        "Escalabilidade garantida"
      ]
    }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Especialistas em Sistemas de Gestão"
        description="Implementamos, melhoramos, digitalizamos e automatizamos sistemas de gestão empresarial para todos os segmentos"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Serviços" }
        ]}
      />
      
      {/* Main Services Section */}
      <section className="py-10">
        <ServicesSection />
      </section>
      
      {/* Servicios Detallados */}
      <section className="section-data py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Nossas Especialidades</h2>
            
            <div className="space-y-10">
              {serviciosDetallados.map((servicio, index) => (
                <ServicioDetallado 
                  key={index}
                  title={servicio.title}
                  description={servicio.description}
                  icon={servicio.icon}
                  path={servicio.path}
                  features={servicio.features}
                  reverse={index % 2 === 1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Additional Services Information */}
      <section className="section-main py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Como Funciona Nosso Processo?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <ProcesoEtapa 
                number={1}
                title="Consulta Inicial"
                description="Avaliamos suas necessidades atuais e objetivos para desenvolver uma estratégia personalizada."
              />
              
              <ProcesoEtapa 
                number={2}
                title="Implementação"
                description="Nossa equipe de especialistas implementa as soluções projetadas com mínima interrupção de suas operações."
              />
              
              <ProcesoEtapa 
                number={3}
                title="Suporte Contínuo"
                description="Fornecemos capacitação e suporte contínuo para garantir o sucesso a longo prazo de sua implementação."
              />
            </div>
            
            <div className="bg-zinc-800/50 rounded-xl p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold mb-4 text-center">Precisa de uma solução personalizada?</h3>
              <p className="text-center mb-6">Entre em contato conosco hoje para discutir como podemos adaptar nossos serviços às suas necessidades específicas.</p>
              <div className="flex justify-center">
                <Link 
                  to="/contacto" 
                  className="px-6 py-3 bg-exertion-600 hover:bg-exertion-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  Solicitar Consulta
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Servicios;
