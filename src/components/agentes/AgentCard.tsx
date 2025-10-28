import React from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AgentType, agentCategories } from "@/data/agentTypes";

interface AgentCardProps {
  agent: AgentType;
  variant?: "compact" | "expanded";
}

const AgentCard: React.FC<AgentCardProps> = ({ agent, variant = "compact" }) => {
  if (variant === "compact") {
    return (
      <Link
        to={`/agentes#${agent.id}`}
        className="group relative bg-zinc-800 border border-zinc-700 rounded-xl p-6 hover:border-zinc-600 transition-all duration-300 hover:shadow-lg hover:shadow-exertion-400/10 hover:-translate-y-1"
      >
        <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {agent.emoji}
        </div>
        <h3 className="text-lg font-semibold text-zinc-100 mb-2 group-hover:text-exertion-400 transition-colors">
          {agent.title}
        </h3>
        <p className="text-sm text-zinc-400 line-clamp-2">
          {agent.shortDescription}
        </p>
        <div className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-gradient-to-r ${agent.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
      </Link>
    );
  }

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-8 hover:border-zinc-600 transition-all duration-300 hover:shadow-lg hover:shadow-exertion-400/10">
      <div className="flex items-start gap-6 mb-6">
        <div className="text-6xl">{agent.emoji}</div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-2xl font-bold text-zinc-100">{agent.title}</h3>
            <Badge variant="outline" className={`${agentCategories[agent.category].color} border-current`}>
              {agentCategories[agent.category].label}
            </Badge>
          </div>
          <p className="text-zinc-300 text-lg">{agent.fullDescription}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-3">
            Funcionalidades Principais
          </h4>
          <ul className="space-y-2">
            {agent.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-zinc-300">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-zinc-900/50 rounded-lg p-4 border border-zinc-700">
          <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-2">
            Benefícios Mensuráveis
          </h4>
          <ul className="space-y-1">
            {agent.benefits.map((benefit, idx) => (
              <li key={idx} className="text-zinc-300 text-sm flex items-center gap-2">
                <span className="text-exertion-400">•</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 pt-4">
          <Link to="/contacto" className="flex-1">
            <Button className="w-full bg-exertion-500 hover:bg-exertion-600 text-white">
              Agendar Demo
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
