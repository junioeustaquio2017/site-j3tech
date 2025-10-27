
import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Clock, Users, Target, MapPin, Trophy, Building } from "lucide-react";

const CompanyStats = () => {
  const stats = [
    { value: "15+", label: "Anos de Experiência", icon: Clock },
    { value: "500+", label: "Funcionários de Clientes Satisfeitos", icon: Users },
    { value: "4+", label: "Províncias", icon: MapPin },
    { value: "98%", label: "Taxa de Retenção", icon: Target }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
      {stats.map((stat, index) => (
        <div key={index} className="bg-zinc-800 rounded-xl p-4 text-center shadow-sm">
          <div className="w-12 h-12 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-3">
            <stat.icon size={24} />
          </div>
          <div className="text-3xl font-bold text-zinc-100 mb-1">{stat.value}</div>
          <div className="text-sm text-zinc-400">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

const CompanyValues = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="bg-zinc-800 rounded-xl p-6 text-center">
        <div className="w-16 h-16 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <Trophy size={32} />
        </div>
        <h3 className="text-xl font-semibold mb-3">Excelência</h3>
        <p className="text-zinc-300">
          Nos esforçamos para alcançar os mais altos padrões em cada projeto e solução que desenvolvemos.
        </p>
      </div>
      
      <div className="bg-zinc-800 rounded-xl p-6 text-center">
        <div className="w-16 h-16 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <Building size={32} />
        </div>
        <h3 className="text-xl font-semibold mb-3">Integridade</h3>
        <p className="text-zinc-300">
          Agimos com honestidade, transparência e responsabilidade em todas as nossas relações comerciais.
        </p>
      </div>
      
      <div className="bg-zinc-800 rounded-xl p-6 text-center">
        <div className="w-16 h-16 bg-zinc-700 text-exertion-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <Users size={32} />
        </div>
        <h3 className="text-xl font-semibold mb-3">Colaboração</h3>
        <p className="text-zinc-300">
          Trabalhamos estreitamente com nossos clientes para entender suas necessidades e criar soluções que superem suas expectativas.
        </p>
      </div>
    </div>
  );
};

const SobreNos = () => {
  return (
    <PageLayout>
      <PageHeader 
        title="Sobre Nós"
        description="Conheça nossa história, visão e a equipe por trás da Exertion Solutions"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Sobre Nós" }
        ]}
      />
      
      {/* Company Overview */}
      <section className="section-main py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="md:flex items-center gap-12 mb-12">
              <div className="md:w-1/2 mb-8 md:mb-0">
                {/* Misión image with effects */}
                <div className="relative overflow-hidden rounded-xl shadow-lg group">
                  <img 
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80" 
                    alt="Oficina da Exertion Solutions"
                    className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-exertion-900/10 to-exertion-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950/80 to-transparent h-1/3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold mb-6">Nossa Missão</h2>
                <p className="text-zinc-300 mb-6 leading-relaxed">
                  Na Exertion Solutions, nos dedicamos a transformar a forma como as empresas operam mediante a implementação de sistemas de gestão empresarial e soluções de automação personalizadas que otimizam processos, reduzem custos e aumentam a eficiência.
                </p>
                <p className="text-zinc-300 leading-relaxed">
                  Nosso compromisso é oferecer soluções tecnológicas inovadoras e acessíveis que permitam às organizações de todos os tamanhos aproveitar ao máximo seus recursos e alcançar seus objetivos de negócio.
                </p>
              </div>
            </div>
            
            <div className="md:flex items-center gap-12">
              <div className="md:w-1/2 md:order-2 mb-8 md:mb-0">
                {/* Visión image with effects */}
                <div className="relative overflow-hidden rounded-xl shadow-lg perspective-1000">
                  <img 
                    src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80" 
                    alt="Visão da Exertion Solutions"
                    className="w-full h-80 object-cover animate-pulse-slow"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-purple-600/40 mix-blend-overlay"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/10 to-zinc-950/30 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
              
              <div className="md:w-1/2 md:order-1">
                <h2 className="text-3xl font-bold mb-6">Nossa Visão</h2>
                <p className="text-zinc-300 mb-6 leading-relaxed">
                  Aspiramos a ser líderes globais na transformação digital de empresas, reconhecidos por nossa excelência técnica, inovação constante e o impacto positivo que geramos no sucesso de nossos clientes.
                </p>
                <p className="text-zinc-300 leading-relaxed">
                  Buscamos criar um futuro onde a tecnologia empresarial seja acessível, eficiente e um verdadeiro impulsionador de valor para organizações de todos os setores e tamanhos.
                </p>
              </div>
            </div>
            
            {/* Company Stats */}
            <CompanyStats />
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="section-main py-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Nossos Valores</h2>
            <CompanyValues />
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default SobreNos;
