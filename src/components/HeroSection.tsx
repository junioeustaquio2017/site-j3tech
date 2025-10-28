
import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Bot, Sparkles, TrendingUp, Brain, CheckCircle, Zap } from "lucide-react";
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
      className="min-h-[90vh] relative flex items-center overflow-hidden bg-zinc-950"
    >
      {/* AI-themed background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-purple-950/20 to-zinc-950"></div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow-2"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-500/5 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div className="text-center lg:text-left space-y-6">
            <span className="inline-block px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-sm font-medium animate-fade-in">
              Softhouse Especializada em IA • Agentes Inteligentes
            </span>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight animate-fade-in">
              Construímos{" "}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
                Agentes Inteligentes
              </span>
              {" "}que Revolucionam seu Negócio
            </h1>
            
            <p className="text-base text-zinc-400 leading-relaxed animate-fade-in">
              Desenvolvemos agentes de IA customizados que automatizam processos, analisam dados e tomam decisões inteligentes. Do atendimento ao cliente até análise de documentos complexos, nossa tecnologia trabalha 24/7 para você.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start animate-fade-in">
              <div className="flex items-center">
                <Brain className="text-blue-400 mr-2" size={20} />
                <span className="text-sm text-zinc-300">+50 Agentes IA Criados</span>
              </div>
              <div className="flex items-center">
                <TrendingUp className="text-purple-400 mr-2" size={20} />
                <span className="text-sm text-zinc-300">100% Automação Possível</span>
              </div>
              <div className="flex items-center">
                <Zap className="text-green-400 mr-2" size={20} />
                <span className="text-sm text-zinc-300">Deploy em 48h</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in">
              <Link 
                to="/contacto"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/50 transition-all inline-flex items-center justify-center group"
              >
                Agendar Demo de Agente IA
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/contacto"
                className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-600 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center"
              >
                Ver Casos de Uso
              </Link>
            </div>
            
            <p className="text-sm text-zinc-500 animate-fade-in">
              Demo gratuita de 30 minutos • Análise de viabilidade • Prova de conceito em 48h
            </p>

            {/* Tech Badges */}
            <div className="pt-4 animate-fade-in">
              <p className="text-sm text-zinc-400 mb-4">Tecnologias que usamos</p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <span className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-zinc-300">OpenAI GPT</span>
                <span className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-zinc-300">Google Gemini</span>
                <span className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-zinc-300">LangChain</span>
                <span className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-zinc-300">React</span>
                <span className="px-4 py-2 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-zinc-300">Python</span>
              </div>
            </div>
          </div>

          {/* Visual Section - AI Agent Visualization */}
          <div className="relative h-96 lg:h-[500px]">
            <div className={`w-full h-full relative transition-all duration-1000 transform ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              {/* Central AI Bot */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-2xl shadow-blue-500/50 flex items-center justify-center z-20 animate-pulse-soft">
                <Bot className="text-white w-14 h-14" />
              </div>

              {/* Orbiting nodes */}
              <div className="absolute top-1/4 left-1/4 w-20 h-20 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/30 flex items-center justify-center animate-float" style={{ animationDelay: '0s' }}>
                <CheckCircle className="text-white w-10 h-10" />
              </div>

              <div className="absolute top-1/4 right-1/4 w-20 h-20 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 shadow-lg shadow-purple-500/30 flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <Sparkles className="text-white w-10 h-10" />
              </div>

              <div className="absolute bottom-1/4 left-1/3 w-20 h-20 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg shadow-blue-500/30 flex items-center justify-center animate-float" style={{ animationDelay: '2s' }}>
                <TrendingUp className="text-white w-10 h-10" />
              </div>

              <div className="absolute bottom-1/3 right-1/4 w-20 h-20 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 shadow-lg shadow-orange-500/30 flex items-center justify-center animate-float" style={{ animationDelay: '1.5s' }}>
                <Brain className="text-white w-10 h-10" />
              </div>

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                <line x1="50%" y1="50%" x2="25%" y2="25%" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" />
                <line x1="50%" y1="50%" x2="75%" y2="25%" stroke="url(#gradient2)" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
                <line x1="50%" y1="50%" x2="40%" y2="75%" stroke="url(#gradient3)" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" style={{ animationDelay: '1s' }} />
                <line x1="50%" y1="50%" x2="75%" y2="65%" stroke="url(#gradient4)" strokeWidth="2" strokeDasharray="4,4" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
                  </linearGradient>
                  <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Glow effects */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-blue-500/20 filter blur-3xl animate-pulse-slow" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-purple-500/10 filter blur-3xl animate-pulse-slow-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <button onClick={scrollToNextSection} className="flex flex-col items-center text-zinc-400 hover:text-zinc-100 transition-colors group">
          <span className="text-sm mb-1 group-hover:text-blue-400 transition-colors">Descubra mais</span>
          <ChevronDown size={20} className="group-hover:text-blue-400 transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
