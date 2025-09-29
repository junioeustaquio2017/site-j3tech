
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
    title: "Implementación Estratégica",
    description: "Diseñamos e integramos sistemas de gestión adaptados a tu negocio, sin complicaciones.",
    icon: Settings,
    color: "from-blue-500 to-purple-500",
    features: ["Análisis de necesidades", "Integración sin interrupciones", "Capacitación completa"]
  },
  {
    title: "Mejora Continua",
    description: "Optimizamos procesos y sistemas existentes para que funcionen mejor, con menos esfuerzo.",
    icon: TrendingUp,
    color: "from-green-500 to-teal-500",
    features: ["Análisis de rendimiento", "Optimización de procesos", "Monitoreo constante"]
  },
  {
    title: "Digitalización Inteligente",
    description: "Llevamos tus operaciones al mundo digital, paso a paso y con enfoque práctico.",
    icon: Smartphone,
    color: "from-orange-500 to-amber-500",
    features: ["Migración gradual", "Interfaces intuitivas", "Respaldo completo"]
  },
  {
    title: "Automatización Eficiente",
    description: "Transformamos tareas manuales en flujos automáticos que ahorran tiempo y reducen errores.",
    icon: Zap,
    color: "from-red-500 to-pink-500",
    features: ["Flujos automatizados", "Reducción de errores", "Ahorro de tiempo"]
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
            Nuestras Especialidades
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Especialistas en Sistemas de Gestión Empresarial</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Ayudamos a empresas de todos los rubros a implementar, mejorar, digitalizar y automatizar sus sistemas de gestión.
            Desde la primera etapa hasta la optimización total, diseñamos soluciones a medida para que tu operación sea más eficiente, escalable y competitiva.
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
                  Saber Más →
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
