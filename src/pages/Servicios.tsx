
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
      title: "Implementación Estratégica",
      description: "Diseñamos e integramos sistemas de gestión adaptados a tu negocio, sin complicaciones.",
      icon: Server,
      path: "/servicios/implementacion",
      features: [
        "Análisis de necesidades específicas",
        "Diseño de arquitectura personalizada",
        "Integración sin interrupciones",
        "Capacitación completa del equipo"
      ]
    },
    {
      title: "Mejora Continua",
      description: "Optimizamos procesos y sistemas existentes para que funcionen mejor, con menos esfuerzo.",
      icon: Bot,
      path: "/servicios/mejora-continua",
      features: [
        "Análisis de rendimiento actual",
        "Identificación de oportunidades",
        "Optimización de procesos",
        "Monitoreo y ajustes constantes"
      ]
    },
    {
      title: "Digitalización Inteligente",
      description: "Llevamos tus operaciones al mundo digital, paso a paso y con enfoque práctico.",
      icon: Compass,
      path: "/servicios/digitalizacion",
      features: [
        "Migración gradual y segura",
        "Interfaces intuitivas",
        "Respaldo y recuperación",
        "Capacitación personalizada"
      ]
    },
    {
      title: "Automatización Eficiente",
      description: "Transformamos tareas manuales en flujos automáticos que ahorran tiempo y reducen errores.",
      icon: Lightbulb,
      path: "/servicios/automatizacion",
      features: [
        "Flujos de trabajo automatizados",
        "Reducción significativa de errores",
        "Ahorro sustancial de tiempo",
        "Escalabilidad garantizada"
      ]
    }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Especialistas en Sistemas de Gestión"
        description="Implementamos, mejoramos, digitalizamos y automatizamos sistemas de gestión empresarial para todos los rubros"
        breadcrumbs={[
          { label: "Inicio", path: "/" },
          { label: "Servicios" }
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
            <h2 className="text-3xl font-bold mb-8 text-center">Nuestras Especialidades</h2>
            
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
            <h2 className="text-3xl font-bold mb-6 text-center">¿Cómo Funciona Nuestro Proceso?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
              <ProcesoEtapa 
                number={1}
                title="Consulta Inicial"
                description="Evaluamos sus necesidades actuales y objetivos para desarrollar una estrategia personalizada."
              />
              
              <ProcesoEtapa 
                number={2}
                title="Implementación"
                description="Nuestro equipo de expertos implementa las soluciones diseñadas con mínima interrupción de sus operaciones."
              />
              
              <ProcesoEtapa 
                number={3}
                title="Soporte Continuo"
                description="Proporcionamos capacitación y soporte continuo para garantizar el éxito a largo plazo de su implementación."
              />
            </div>
            
            <div className="bg-zinc-800/50 rounded-xl p-8 border border-zinc-700">
              <h3 className="text-2xl font-bold mb-4 text-center">¿Necesita una solución personalizada?</h3>
              <p className="text-center mb-6">Contáctenos hoy para discutir cómo podemos adaptar nuestros servicios a sus necesidades específicas.</p>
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
