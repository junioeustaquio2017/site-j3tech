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
        className="group relative bg-zinc-800 border border-zinc-700 rounded-xl p-5 hover:border-zinc-600 transition-all duration-300 hover:shadow-lg hover:shadow-exertion-400/10 hover:-translate-y-1"
      >
        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
          {agent.emoji}
        </div>
        <h3 className="text-base font-semibold text-zinc-100 mb-1.5 group-hover:text-exertion-400 transition-colors">
          {agent.title}
        </h3>
        <p className="text-xs text-zinc-400 line-clamp-2">
          {agent.shortDescription}
        </p>
        <div className={`absolute top-3 right-3 w-2 h-2 rounded-full bg-gradient-to-r ${agent.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
      </Link>
    );
  }

  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-xl p-5 hover:border-zinc-600 transition-all duration-300 hover:shadow-lg hover:shadow-exertion-400/10">
      <div className="flex items-start gap-4 mb-4">
        <div className="text-4xl">{agent.emoji}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <h3 className="text-lg font-bold text-zinc-100">{agent.title}</h3>
            <Badge variant="outline" className={`${agentCategories[agent.category].color} border-current text-xs`}>
              {agentCategories[agent.category].label}
            </Badge>
          </div>
          <p className="text-zinc-300 text-sm leading-relaxed">{agent.fullDescription}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2">
            Funcionalidades Principais
          </h4>
          <ul className="space-y-1.5">
            {agent.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-zinc-300 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-zinc-900/50 rounded-lg p-3 border border-zinc-700">
          <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-1.5">
            Benefícios Mensuráveis
          </h4>
          <ul className="space-y-1">
            {agent.benefits.map((benefit, idx) => (
              <li key={idx} className="text-zinc-300 text-xs flex items-center gap-2">
                <span className="text-exertion-400">•</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Link to="/contacto" className="flex-1">
            <Button className="w-full bg-exertion-500 hover:bg-exertion-600 text-white text-sm py-2">
              Agendar Demo
              <ArrowRight className="ml-2 w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
