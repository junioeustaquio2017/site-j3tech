
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';

interface ClientPost {
  id: string;
  title: string;
  description: string;
  content: React.ReactNode;
  image: string;
  company: string;
  industry: string;
  tags: string[];
  isNew?: boolean;
}

const clientPosts: ClientPost[] = [
  {
    id: "ci-sa",
    title: "Bienvenida a CI-SA: Nuevo cliente, nuevo paso hacia la transformación digital",
    description: "Desde Exertion Solutions damos la bienvenida a CI-SA Construcciones Industriales S.A., una empresa con más de 25 años de trayectoria en obras civiles e industriales.",
    content: (
      <div className="space-y-4 text-zinc-300">
        <p className="leading-relaxed">
          Desde Exertion Solutions damos la bienvenida a CI-SA Construcciones Industriales S.A., una empresa con más de 25 años de trayectoria en obras civiles e industriales, que ha confiado en nosotros para dar un paso clave en su evolución: la digitalización completa de sus documentos y procesos.
        </p>
        <p className="leading-relaxed">
          CI-SA, con fuerte presencia en el sector OIL & GAS, opera en puntos estratégicos del país como Neuquén, Añelo y Cipolletti, y presta servicios de alto nivel a compañías líderes como YPF, Halliburton, Techint, GE y TGS.
        </p>
        <div className="bg-zinc-800/50 rounded-lg p-4 border-l-4 border-primary">
          <h3 className="text-lg font-semibold text-zinc-100 mb-2">🔍 ¿Qué estamos haciendo?</h3>
          <p className="leading-relaxed">
            En Exertion Solutions hemos comenzado a digitalizar su documentación operativa y administrativa, acompañando a CI-SA en su compromiso con la excelencia, la eficiencia y la anticipación a los cambios que traerá la nueva norma ISO 9001:2026.
          </p>
          <p className="leading-relaxed mt-2">
            Este proceso no solo mejora la trazabilidad y reduce el uso de papel, sino que abre la puerta a una gestión más ágil, segura y alineada con los estándares internacionales.
          </p>
        </div>
        <div className="bg-zinc-800/50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-zinc-100 mb-2">🌐 Sumate al cambio</h3>
          <p className="leading-relaxed">
            La transformación digital ya no es una opción: es un paso necesario para empresas que quieren liderar su industria. Desde Exertion Solutions ayudamos a nuestros clientes a dar ese salto con herramientas flexibles, eficientes y adaptadas a sus procesos reales.
          </p>
          <p className="leading-relaxed font-medium text-zinc-100 mt-2">
            CI-SA ya empezó el camino. ¿Y vos?
          </p>
        </div>
        <p className="leading-relaxed font-medium text-zinc-100">
          📩 Contactanos hoy y descubrí cómo podés digitalizar tu empresa con visión de futuro.
        </p>
      </div>
    ),
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    company: "CI-SA",
    industry: "Construcciones Industriales S.A.",
    tags: ["OIL & GAS", "Obras Civiles", "25+ años"],
    isNew: true
  },
  {
    id: "logistica-total",
    title: "¡Impulsamos la Excelencia e Innovación en Logística Total SRL!",
    description: "En Exertion Solutions estamos entusiasmados de iniciar un ciclo transformador junto a Logística Total SRL, la distribuidora líder de la cervecería nacional más grande.",
    content: (
      <div className="space-y-4 text-zinc-300">
        <p className="leading-relaxed">
          En Exertion Solutions estamos entusiasmados de iniciar un ciclo transformador junto a Logística Total SRL, la distribuidora líder de la cervecería nacional más grande. A través de consultoría, capacitación y acompañamiento, estamos optimizando, digitalizando y automatizando su sistema de gestión empresarial, siguiendo los lineamientos S&H en seguridad, auditorías internas, gestión documental y cumplimiento normativo.
        </p>
        <p className="leading-relaxed font-medium text-zinc-100">
          ¡Esta alianza fortalece la eficiencia operativa, moderniza procesos y marca la diferencia en el crecimiento regional!
        </p>
        <p className="leading-relaxed">
          Si tu empresa busca mejorar, implementar o transformar su sistema de gestión empresarial, ¡únete a nosotros y eleva tus estándares de calidad!
        </p>
      </div>
    ),
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    company: "Logística Total SRL",
    industry: "Distribución & Cargas",
    tags: ["Logística", "Distribución", "Cervecería"],
    isNew: false
  }
];

const LatestClientsSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  const scrollTo = (index: number) => {
    if (emblaApi) emblaApi.scrollTo(index);
  };

  React.useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  const togglePost = (postId: string) => {
    setExpandedPost(expandedPost === postId ? null : postId);
  };
  return (
    <section className="section-padding bg-zinc-900 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-zinc-800/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-zinc-800/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-zinc-800/80 text-zinc-300 rounded-full text-sm font-medium mb-4">
            Últimos Clientes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Casos de Éxito</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Descubre cómo estamos transformando empresas con soluciones digitales innovadoras
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-xl" ref={emblaRef}>
            <div className="flex">
              {clientPosts.map((post, index) => (
                <div key={post.id} className="flex-[0_0_100%] min-w-0">
                  <div className="mx-4">
                    <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
                      {/* Content Column */}
                      <div className="lg:w-7/12 animate-fade-in">
                        {post.isNew && (
                          <span className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium mb-4">
                            🆕 Nuevo Cliente
                          </span>
                        )}
                        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-zinc-100">
                          {post.title}
                        </h3>
                        
                        {/* Preview Content */}
                        <div className="mb-6">
                          <p className="text-zinc-300 leading-relaxed">
                            {post.description}
                          </p>
                        </div>

                        {/* Expanded Content */}
                        {expandedPost === post.id && (
                          <div className="mb-6 animate-fade-in">
                            {post.content}
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex flex-wrap gap-4">
                          <Button
                            onClick={() => togglePost(post.id)}
                            variant="outline"
                            className="border-zinc-600 text-zinc-200 hover:bg-zinc-700"
                          >
                            {expandedPost === post.id ? 'Ver menos' : 'Leer más'}
                            <ExternalLink className="ml-2" size={16} />
                          </Button>
                          <Button 
                            className="bg-zinc-800 hover:bg-zinc-700 text-zinc-100"
                            asChild
                          >
                            <a href="/contacto">
                              Contáctanos <ArrowRight className="ml-2" size={16} />
                            </a>
                          </Button>
                        </div>
                      </div>
                      
                      {/* Image Column */}
                      <div className="lg:w-5/12 mt-8 lg:mt-0">
                        <div className="relative bg-zinc-800 rounded-xl p-8 shadow-xl animate-float">
                          <img 
                            src={post.image}
                            alt={post.company}
                            className="w-full h-auto max-w-md mx-auto"
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900/80 via-transparent to-transparent rounded-xl opacity-30"></div>
                          
                          <div className="mt-6 text-center">
                            <h4 className="text-xl font-semibold text-zinc-100">{post.company}</h4>
                            <p className="text-zinc-400 text-sm mb-3">{post.industry}</p>
                            <div className="flex flex-wrap justify-center gap-2">
                              {post.tags.map((tag, tagIndex) => (
                                <span key={tagIndex} className="text-xs bg-zinc-700 text-zinc-300 px-2 py-1 rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={scrollPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-zinc-800/90 hover:bg-zinc-700 text-zinc-100 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105"
            aria-label="Anterior"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-zinc-800/90 hover:bg-zinc-700 text-zinc-100 rounded-full p-3 shadow-lg transition-all duration-200 hover:scale-105"
            aria-label="Siguiente"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center mt-8 gap-2">
          {clientPosts.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                selectedIndex === index 
                  ? 'bg-primary scale-110' 
                  : 'bg-zinc-600 hover:bg-zinc-500'
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestClientsSection;
