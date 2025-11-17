import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import AgentCard from "@/components/agentes/AgentCard";
import AgentFilters from "@/components/agentes/AgentFilters";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { agentTypes, AgentCategory } from "@/data/agentTypes";

const Agentes = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<AgentCategory | "all">("all");

  // Filter agents based on search and category
  const filteredAgents = agentTypes.filter((agent) => {
    const matchesSearch =
      agent.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.fullDescription.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || agent.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Handle URL hash for direct navigation
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 100);
    }
  }, []);

  return (
    <PageLayout>
      <PageHeader
        title="Tipos de Agentes IA para Seu Negócio"
        description="Descubra o agente ideal para automatizar e potencializar cada área da sua empresa"
      />

      <section className="section-padding bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="mb-16">
            <AgentFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-zinc-400 text-center">
              {filteredAgents.length === agentTypes.length
                ? `${filteredAgents.length} tipos de agentes disponíveis`
                : `${filteredAgents.length} resultado${filteredAgents.length !== 1 ? "s" : ""} encontrado${filteredAgents.length !== 1 ? "s" : ""}`}
            </p>
          </div>

          {/* Agent Cards Grid */}
          {filteredAgents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              {filteredAgents.map((agent) => (
                <div key={agent.id} id={agent.id} className="scroll-mt-32">
                  <AgentCard agent={agent} variant="expanded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-zinc-400 text-lg mb-4">
                Nenhum agente encontrado com os filtros atuais
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="text-exertion-400 border-exertion-400 hover:bg-exertion-400/10"
              >
                Limpar Filtros
              </Button>
            </div>
          )}

          {/* Popular Combinations Section */}
          <div className="mt-24">
            <div className="text-center mb-8">
              <div className="inline-block mb-3">
                <span className="text-xs font-semibold text-exertion-400 uppercase tracking-wide px-3 py-1.5 bg-exertion-400/10 rounded-full border border-exertion-400/20">
                  <Sparkles className="inline-block w-3.5 h-3.5 mr-1.5" />
                  Combos Populares
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-3">
                Combinações de Agentes Mais Usadas
              </h2>
              <p className="text-base text-zinc-400">
                Potencialize resultados combinando múltiplos agentes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Combo 1: Vendas Completo */}
              <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 hover:border-exertion-400/50 transition-all">
                <div className="text-3xl mb-3">💰📊💸</div>
                <h3 className="text-lg font-bold text-zinc-100 mb-2">
                  Vendas Completo
                </h3>
                <p className="text-zinc-400 text-sm mb-4">
                  Pipeline completo desde prospecção até fechamento e recuperação
                </p>
                <ul className="space-y-1.5 mb-4 text-xs text-zinc-300">
                  <li>• Agente SDR</li>
                  <li>• Agente de Vendas</li>
                  <li>• Agente de Carrinho Abandonado</li>
                </ul>
                <Link to="/contacto">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-sm py-2">
                    Conhecer Combo
                    <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Combo 2: Suporte Total */}
              <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 hover:border-exertion-400/50 transition-all">
                <div className="text-3xl mb-3">📞⚒️😃</div>
                <h3 className="text-lg font-bold text-zinc-100 mb-2">
                  Suporte Total
                </h3>
                <p className="text-zinc-400 text-sm mb-4">
                  Atendimento completo com suporte técnico e sucesso do cliente
                </p>
                <ul className="space-y-1.5 mb-4 text-xs text-zinc-300">
                  <li>• Agente de Atendimento</li>
                  <li>• Agente de Suporte Técnico</li>
                  <li>• Agente de Customer Success</li>
                </ul>
                <Link to="/contacto">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2">
                    Conhecer Combo
                    <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>

              {/* Combo 3: Análise Completa */}
              <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 hover:border-exertion-400/50 transition-all">
                <div className="text-3xl mb-3">📈🔍✍️</div>
                <h3 className="text-lg font-bold text-zinc-100 mb-2">
                  Inteligência Completa
                </h3>
                <p className="text-zinc-400 text-sm mb-4">
                  Análise de dados, pesquisa e criação de conteúdo otimizado
                </p>
                <ul className="space-y-1.5 mb-4 text-xs text-zinc-300">
                  <li>• Agente de Análise de Dados</li>
                  <li>• Agente de Pesquisa de Mercado</li>
                  <li>• Agente de Copywriting</li>
                </ul>
                <Link to="/contacto">
                  <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white text-sm py-2">
                    Conhecer Combo
                    <ArrowRight className="ml-2 w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Custom CTA Section */}
          <div className="mt-16 bg-gradient-to-r from-exertion-500/10 to-blue-600/10 border border-exertion-400/20 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-zinc-100 mb-3">
              Não encontrou o que precisa?
            </h3>
            <p className="text-base text-zinc-300 mb-6 max-w-2xl mx-auto">
              Criamos agentes de IA customizados para necessidades específicas do seu negócio
            </p>
            <Link to="/contacto">
              <Button
                size="lg"
                className="bg-exertion-500 hover:bg-exertion-600 text-white px-6 py-3 text-base"
              >
                Solicitar Agente Customizado
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Agentes;
