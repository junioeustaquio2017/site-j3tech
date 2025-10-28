import React from "react";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { AgentCategory, agentCategories } from "@/data/agentTypes";

interface AgentFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: AgentCategory | "all";
  setSelectedCategory: (category: AgentCategory | "all") => void;
}

const AgentFilters: React.FC<AgentFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}) => {
  const categories: Array<{ key: AgentCategory | "all"; label: string; color: string }> = [
    { key: "all", label: "Todos", color: "text-zinc-400" },
    ...Object.entries(agentCategories).map(([key, value]) => ({
      key: key as AgentCategory,
      label: value.label,
      color: value.color,
    })),
  ];

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
        <input
          type="text"
          placeholder="Buscar tipo de agente..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-exertion-400 focus:ring-2 focus:ring-exertion-400/20 transition-all"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <Badge
            key={category.key}
            variant={selectedCategory === category.key ? "default" : "outline"}
            className={`cursor-pointer px-4 py-2 transition-all ${
              selectedCategory === category.key
                ? "bg-exertion-500 text-white border-exertion-500"
                : `${category.color} border-current hover:bg-zinc-700`
            }`}
            onClick={() => setSelectedCategory(category.key)}
          >
            {category.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default AgentFilters;
