
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Settings, Zap, TrendingUp, Users, CheckCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Start animation sequence when component mounts
  useEffect(() => {
    setIsAnimating(true);
  }, []);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      window.scrollTo({
        top: nextSection.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div 
      ref={heroRef}
      className="h-[85vh] relative flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Subtle geometric background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M0,0 L60,0 L60,60 L0,60 Z" stroke="white" strokeWidth="0.5" fill="none" />
              <circle cx="30" cy="30" r="1" fill="white" />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>
      </div>

      {/* Subtle floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, index) => (
          <div 
            key={index}
            className="absolute bg-primary/20 rounded-full opacity-20 animate-pulse"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDuration: (Math.random() * 4 + 3) + 's',
              animationDelay: (Math.random() * 3) + 's'
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-12 flex flex-col lg:flex-row items-center relative z-10">
        {/* Content Section */}
        <div className="lg:w-3/5 text-center lg:text-left mb-8 lg:mb-0 lg:pr-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6 animate-fade-in">
            <CheckCircle size={16} className="mr-2" />
            Especialistas en Sistemas de Gestión Empresarial
          </div>
          
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-5 text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Transformamos tu <span className="text-primary">Gestión Empresarial</span> en tu Ventaja Competitiva
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Ayudamos a empresas de todos los rubros a <span className="text-foreground font-semibold">implementar, mejorar, digitalizar y automatizar</span> sus sistemas de gestión. Desde la primera etapa hasta la optimización total.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-6 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center">
              <TrendingUp size={16} className="mr-2 text-primary" />
              +200% Eficiencia Promedio
            </div>
            <div className="flex items-center">
              <Users size={16} className="mr-2 text-primary" />
              +500 Empresas Transformadas
            </div>
            <div className="flex items-center">
              <Zap size={16} className="mr-2 text-primary" />
              Soporte Humano 24/7
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Link 
              to="/contacto" 
              className="group px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl hover:-translate-y-1 font-semibold"
            >
              <span>Optimizar mi Gestión</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/casos-de-exito" 
              className="group px-6 py-3 bg-transparent border border-border text-foreground rounded-lg hover:bg-muted transition-all duration-300 flex items-center space-x-2 font-medium"
            >
              <Phone size={18} />
              <span>Hablar con un Especialista</span>
            </Link>
          </div>

          {/* Bottom guarantee */}
          <p className="text-sm text-muted-foreground mt-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            ✓ Consulta gratuita de 30 minutos • ✓ Análisis personalizado • ✓ Sin compromisos
          </p>

          {/* Client logos */}
          <div className="mt-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <p className="text-xs text-muted-foreground mb-4 text-center lg:text-left">Confían en nosotros:</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-md lg:max-w-none mx-auto lg:mx-0">
              <div className="group relative bg-white/95 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:scale-105 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=80&q=80" 
                  alt="SG"
                  className="h-10 w-auto mx-auto relative z-10 transition-all duration-300 group-hover:scale-110"
                />
              </div>
              <div className="group relative bg-gradient-to-br from-blue-50/90 to-indigo-50/90 backdrop-blur-sm border border-blue-200/30 rounded-xl p-6 hover:from-blue-50 hover:to-indigo-50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:scale-105 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-indigo-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=80&q=80" 
                  alt="GISA"
                  className="h-10 w-auto mx-auto relative z-10 transition-all duration-300 group-hover:scale-110"
                />
              </div>
              <div className="group relative bg-gradient-to-br from-emerald-50/90 to-green-50/90 backdrop-blur-sm border border-emerald-200/30 rounded-xl p-6 hover:from-emerald-50 hover:to-green-50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:scale-105 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-green-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=80&q=80" 
                  alt="TACKER"
                  className="h-10 w-auto mx-auto relative z-10 transition-all duration-300 group-hover:scale-110"
                />
              </div>
              <div className="group relative bg-gradient-to-br from-purple-50/90 to-pink-50/90 backdrop-blur-sm border border-purple-200/30 rounded-xl p-6 hover:from-purple-50 hover:to-pink-50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:scale-105 shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img 
                  src="https://images.unsplash.com/photo-1568667256549-094345857637?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=80&q=80" 
                  alt="JACWELL"
                  className="h-10 w-auto mx-auto relative z-10 transition-all duration-300 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Visual Section */}
        <div className="lg:w-2/5 h-64 lg:h-80 relative">
          <div className={`w-full h-full relative transition-all duration-1000 transform ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Central management hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-xl flex items-center justify-center z-20">
              <Settings className="text-primary-foreground w-10 h-10" />
            </div>

            {/* Efficiency indicators */}
            <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg flex items-center justify-center animate-pulse" style={{ animationDelay: '0.5s' }}>
              <TrendingUp className="text-white w-7 h-7" />
            </div>

            <div className="absolute top-1/4 right-1/4 w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg flex items-center justify-center animate-pulse" style={{ animationDelay: '1s' }}>
              <Zap className="text-white w-7 h-7" />
            </div>

            <div className="absolute bottom-1/4 left-1/3 w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg flex items-center justify-center animate-pulse" style={{ animationDelay: '1.5s' }}>
              <Users className="text-white w-7 h-7" />
            </div>

            {/* Connection lines */}
            <div className="absolute inset-0 w-full h-full">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" />
                <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" />
                <line x1="50%" y1="50%" x2="40%" y2="75%" stroke="hsl(var(--primary))" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" />
              </svg>
            </div>

            {/* Subtle glow effect */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-primary/10 filter blur-xl animate-pulse" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={scrollToNextSection} className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors group">
          <span className="text-sm mb-1 group-hover:text-primary transition-colors">Descubre más</span>
          <ChevronDown size={20} className="group-hover:text-primary transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
