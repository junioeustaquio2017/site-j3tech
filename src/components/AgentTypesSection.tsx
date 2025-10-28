import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import AgentCard from "@/components/agentes/AgentCard";
import { agentTypes } from "@/data/agentTypes";

const AgentTypesSection: React.FC = () => {
  // Show first 12 agents in compact view
  const displayedAgents = agentTypes.slice(0, 12);

  return (
    <section className="section-padding bg-zinc-900 animate-on-scroll">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-exertion-400 uppercase tracking-wide px-4 py-2 bg-exertion-400/10 rounded-full border border-exertion-400/20">
              🤖 Soluções de IA
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-6">
            Conheça Nossos{" "}
            <span className="text-gradient bg-gradient-to-r from-exertion-400 to-blue-600 bg-clip-text text-transparent">
              Agentes Inteligentes
            </span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
            Soluções personalizadas de IA para cada desafio do seu negócio
          </p>
        </div>

        {/* Grid of Agent Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {displayedAgents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} variant="compact" />
          ))}
        </div>

        {/* CTA to Full Page */}
        <div className="text-center">
          <Link to="/agentes">
            <Button
              size="lg"
              className="bg-exertion-500 hover:bg-exertion-600 text-white px-8 py-6 text-lg group"
            >
              Ver Todos os Tipos de Agentes
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <p className="text-zinc-500 mt-4 text-sm">
            + Soluções customizadas para necessidades específicas
          </p>
        </div>
      </div>
    </section>
  );
};

export default AgentTypesSection;
