import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Smartphone, Database, Shield, Cloud, Users, CheckCircle } from "lucide-react";

const Digitalizacion = () => {
  const servicios = [
    {
      title: "Migración de Datos",
      icon: Database,
      description: "Transferimos tus datos de sistemas físicos o legacy a plataformas digitales modernas, garantizando integridad y disponibilidad.",
      beneficios: [
        "Migración segura y completa",
        "Validación de integridad de datos",
        "Respaldo automático",
        "Acceso mejorado a la información"
      ]
    },
    {
      title: "Interfaces Digitales",
      icon: Smartphone,
      description: "Creamos interfaces intuitivas y accesibles que facilitan la adopción digital por parte de tu equipo.",
      beneficios: [
        "Diseño centrado en el usuario",
        "Interfaces responsivas",
        "Navegación intuitiva",
        "Adaptación a diferentes dispositivos"
      ]
    },
    {
      title: "Seguridad Digital",
      icon: Shield,
      description: "Implementamos protocolos de seguridad robustos para proteger tu información en el entorno digital.",
      beneficios: [
        "Encriptación de datos",
        "Control de acceso granular",
        "Auditoría de actividades",
        "Respaldo y recuperación"
      ]
    },
    {
      title: "Integración Cloud",
      icon: Cloud,
      description: "Conectamos tus sistemas digitalizados con soluciones en la nube para mayor flexibilidad y escalabilidad.",
      beneficios: [
        "Acceso desde cualquier lugar",
        "Escalabilidad automática",
        "Reducción de costos de infraestructura",
        "Actualizaciones automáticas"
      ]
    }
  ];

  const fases = [
    {
      numero: 1,
      titulo: "Diagnóstico",
      descripcion: "Evaluamos tus procesos actuales y definimos la estrategia de digitalización más adecuada"
    },
    {
      numero: 2,
      titulo: "Preparación",
      descripcion: "Preparamos la infraestructura digital y planificamos la migración paso a paso"
    },
    {
      numero: 3,
      titulo: "Migración",
      descripcion: "Ejecutamos la digitalización gradual con validación continua y respaldos de seguridad"
    },
    {
      numero: 4,
      titulo: "Optimización",
      descripcion: "Refinamos y optimizamos los procesos digitales para máximo rendimiento"
    }
  ];

  return (
    <PageLayout>
      <PageHeader 
        title="Digitalización Inteligente"
        description="Llevamos tus operaciones al mundo digital, paso a paso y con enfoque práctico"
        breadcrumbs={[
          { label: "Inicio", path: "/" },
          { label: "Servicios", path: "/servicios" },
          { label: "Digitalización" }
        ]}
      />
      
      {/* Intro Section */}
      <section className="section-main py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-zinc-800 text-exertion-400 rounded-full flex items-center justify-center">
                <Smartphone size={32} />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-center">Transformación Digital Práctica</h2>
            <p className="text-lg text-zinc-400 text-center mb-12">
              La digitalización no tiene por qué ser compleja. En Exertion Solutions aplicamos un enfoque 
              gradual y práctico que permite a tu empresa adoptar tecnologías digitales a su propio ritmo, 
              sin interrumpir las operaciones críticas.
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
            
            {/* Proceso de Digitalización */}
            <div className="bg-zinc-800/50 rounded-xl p-8 border border-zinc-700 mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center">Nuestro Proceso de Digitalización</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {fases.map((fase, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="font-bold">{fase.numero}</span>
                    </div>
                    <h4 className="font-medium mb-2">{fase.titulo}</h4>
                    <p className="text-sm text-zinc-400">{fase.descripcion}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Beneficios de la Digitalización */}
            <div className="mb-16">
              <h3 className="text-2xl font-bold mb-8 text-center">Beneficios de la Digitalización</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-700">
                  <h4 className="font-semibold mb-2 text-lg text-exertion-400">Acceso Universal</h4>
                  <p className="text-zinc-400 text-sm">Accede a tu información desde cualquier lugar y dispositivo, facilitando el trabajo remoto y la colaboración.</p>
                </div>
                <div className="bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-700">
                  <h4 className="font-semibold mb-2 text-lg text-exertion-400">Reducción de Costos</h4>
                  <p className="text-zinc-400 text-sm">Elimina costos de almacenamiento físico, impresión y mantenimiento de sistemas obsoletos.</p>
                </div>
                <div className="bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-700">
                  <h4 className="font-semibold mb-2 text-lg text-exertion-400">Mayor Seguridad</h4>
                  <p className="text-zinc-400 text-sm">Protege tu información con respaldos automáticos y controles de acceso avanzados.</p>
                </div>
                <div className="bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-700">
                  <h4 className="font-semibold mb-2 text-lg text-exertion-400">Escalabilidad</h4>
                  <p className="text-zinc-400 text-sm">Los sistemas digitales crecen con tu negocio sin necesidad de inversiones en infraestructura física.</p>
                </div>
                <div className="bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-700">
                  <h4 className="font-semibold mb-2 text-lg text-exertion-400">Mejores Decisiones</h4>
                  <p className="text-zinc-400 text-sm">Accede a datos en tiempo real para tomar decisiones más informadas y oportunas.</p>
                </div>
                <div className="bg-zinc-800 p-6 rounded-lg shadow-sm border border-zinc-700">
                  <h4 className="font-semibold mb-2 text-lg text-exertion-400">Competitividad</h4>
                  <p className="text-zinc-400 text-sm">Mantente al día con las tendencias del mercado y ofrece experiencias modernas a tus clientes.</p>
                </div>
              </div>
            </div>
            
            {/* CTA */}
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">¿Listo para digitalizar tu empresa?</h3>
              <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
                Comienza tu viaje hacia la digitalización con un socio que entiende tus necesidades 
                y te acompaña en cada paso del proceso.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a 
                  href="/contacto" 
                  className="px-6 py-3 bg-exertion-600 hover:bg-exertion-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  Solicitar Consulta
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

export default Digitalizacion;