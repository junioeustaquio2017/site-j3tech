import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { TrendingUp, Search, Target, BarChart, Users, CheckCircle } from "lucide-react";

const MejoraContinua = () => {
  const servicios = [
    {
      title: "Análisis de Rendimiento",
      icon: BarChart,
      description: "Evaluamos el estado actual de tus sistemas y procesos para identificar áreas de mejora con el mayor impacto en tu operación.",
      beneficios: [
        "Diagnóstico completo de sistemas",
        "Identificación de cuellos de botella",
        "Métricas de rendimiento claras",
        "Recomendaciones priorizadas"
      ]
    },
    {
      title: "Optimización de Procesos",
      icon: Target,
      description: "Rediseñamos y optimizamos procesos existentes para eliminar ineficiencias y mejorar la productividad general.",
      beneficios: [
        "Reducción de tiempos de proceso",
        "Eliminación de tareas redundantes",
        "Mejora en la calidad de resultados",
        "Mayor satisfacción del equipo"
      ]
    },
    {
      title: "Monitoreo Continuo",
      icon: Search,
      description: "Implementamos sistemas de monitoreo que nos permiten detectar oportunidades de mejora de forma proactiva.",
      beneficios: [
        "Alertas automáticas de problemas",
        "Reportes de rendimiento regulares",
        "Ajustes proactivos",
        "Mejora continua garantizada"
      ]
    },
    {
      title: "Capacitación y Adopción",
      icon: Users,
      description: "Acompañamos a tu equipo en la adopción de mejoras, asegurando que los cambios se implementen correctamente.",
      beneficios: [
        "Capacitación personalizada",
        "Documentación actualizada",
        "Soporte durante la transición",
        "Seguimiento post-implementación"
      ]
    }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Mejora Continua"
        description="Optimizamos procesos y sistemas existentes para que funcionen mejor, con menos esfuerzo"
        breadcrumbs={[
          { label: "Inicio", path: "/" },
          { label: "Servicios", path: "/servicios" },
          { label: "Mejora Continua" }
        ]}
      />
      
      {/* Intro Section */}
      <section className="section-main py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-zinc-800 text-exertion-400 rounded-full flex items-center justify-center">
                <TrendingUp size={32} />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-center">Optimización Continua de Sistemas</h2>
            <p className="text-lg text-zinc-400 text-center mb-12">
              En Exertion Solutions entendemos que la mejora continua es clave para mantenerse competitivo. 
              Analizamos, optimizamos y monitoreamos tus sistemas existentes para asegurar que siempre operen 
              al máximo de su potencial.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {servicios.map((servicio, index) => (
                <div key={index} className="bg-zinc-800 rounded-xl p-6 shadow-md border border-zinc-700 transition-transform hover:shadow-lg hover:-translate-y-1">
                  <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mb-4">
                    <servicio.icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{servicio.title}</h3>
                  <p className="text-zinc-400 mb-4">{servicio.description}</p>
                  <div>
                    <h4 className="font-medium mb-2 text-exertion-400">Beneficios principales:</h4>
                    <ul className="space-y-1">
                      {servicio.beneficios.map((beneficio, idx) => (
                        <li key={idx} className="flex items-start text-zinc-300">
                          <CheckCircle size={16} className="text-exertion-500 mr-2 mt-0.5 flex-shrink-0" />
                          {beneficio}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Metodología */}
            <div className="bg-zinc-800/50 rounded-xl p-8 border border-zinc-700 mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center">Nuestra Metodología de Mejora</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">1</span>
                  </div>
                  <h4 className="font-medium mb-2">Evaluación</h4>
                  <p className="text-sm text-zinc-400">Análisis detallado del estado actual de tus sistemas y procesos</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">2</span>
                  </div>
                  <h4 className="font-medium mb-2">Planificación</h4>
                  <p className="text-sm text-zinc-400">Diseño de estrategias de mejora priorizadas por impacto</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">3</span>
                  </div>
                  <h4 className="font-medium mb-2">Implementación</h4>
                  <p className="text-sm text-zinc-400">Ejecución gradual de mejoras con mínima interrupción</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-bold">4</span>
                  </div>
                  <h4 className="font-medium mb-2">Monitoreo</h4>
                  <p className="text-sm text-zinc-400">Seguimiento continuo y ajustes para optimización constante</p>
                </div>
              </div>
            </div>
            
            {/* CTA */}
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">¿Listo para optimizar tus sistemas?</h3>
              <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
                Descubre cómo podemos ayudarte a mejorar el rendimiento de tus sistemas existentes 
                y maximizar su valor para tu negocio.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href="/contacto" 
                  className="px-6 py-3 bg-exertion-600 hover:bg-exertion-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  Solicitar Evaluación
                </a>
                <a 
                  href="/casos-de-exito" 
                  className="px-6 py-3 bg-zinc-800 border border-zinc-700 hover:border-exertion-600 text-exertion-400 font-medium rounded-lg shadow-sm hover:shadow transition-all"
                >
                  Ver Casos de Éxito
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default MejoraContinua;