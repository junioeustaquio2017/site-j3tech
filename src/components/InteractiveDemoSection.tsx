import React, { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";

const personas = [
  { 
    id: "atendimento", 
    name: "Agente de Atendimento", 
    prompt: "Como posso ajudar com meu pedido?",
    response: "Olá! Vejo que você tem uma dúvida sobre seu pedido. Posso verificar o status em tempo real e te dar todas as informações. Qual é o número do seu pedido?"
  },
  { 
    id: "vendas", 
    name: "Agente de Vendas", 
    prompt: "Preciso de uma solução para minha empresa",
    response: "Que ótimo! Vamos entender melhor suas necessidades. Qual é o principal desafio que sua empresa enfrenta atualmente? Quantas pessoas na sua equipe usariam a solução?"
  },
  { 
    id: "analise", 
    name: "Agente de Análise", 
    prompt: "Analise este relatório de vendas",
    response: "Analisando o relatório... Identifiquei: ↗️ Crescimento de 23% no trimestre | 🔝 Produto mais vendido: Plano Premium | ⚠️ Região Sul apresenta queda de 8% | 💡 Recomendo: foco em upsell e campanhas regionais."
  }
];

const InteractiveDemoSection = () => {
  const [selectedPersona, setSelectedPersona] = useState(personas[0]);
  const [messages, setMessages] = useState<Array<{ role: string; text: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);

  const handleTryPrompt = () => {
    setIsTyping(true);
    setMessages([{ role: "user", text: selectedPersona.prompt }]);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "assistant", text: selectedPersona.response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <section className="section-padding bg-zinc-900 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-purple-500/20 via-transparent to-transparent rounded-full filter blur-3xl opacity-50"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <span className="inline-block px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-sm font-medium mb-4">
            Demo Interativa
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Veja um Agente IA em Ação</h2>
          <p className="text-lg text-zinc-400 max-w-3xl mx-auto">
            Escolha um tipo de agente e teste como ele responde instantaneamente.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Persona Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {personas.map((persona) => (
              <button
                key={persona.id}
                onClick={() => {
                  setSelectedPersona(persona);
                  setMessages([]);
                }}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedPersona.id === persona.id
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/50"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
                }`}
              >
                {persona.name}
              </button>
            ))}
          </div>

          {/* Chat Interface */}
          <div className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-2xl overflow-hidden shadow-2xl">
            {/* Chat Header */}
            <div className="bg-zinc-800 border-b border-zinc-700 px-6 py-4 flex items-center">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 mr-3">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-100">{selectedPersona.name}</h3>
                <p className="text-xs text-zinc-400">Online • Tempo de resposta: &lt;200ms</p>
              </div>
              <div className="ml-auto">
                <span className="flex items-center text-xs text-green-400">
                  <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  Ativo
                </span>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-80 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <Sparkles className="text-purple-400 mb-4" size={48} />
                  <p className="text-zinc-400 mb-2">Clique no botão abaixo para ver uma demonstração</p>
                  <p className="text-sm text-zinc-500">O agente responderá instantaneamente</p>
                </div>
              ) : (
                <>
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                          msg.role === "user"
                            ? "bg-blue-600 text-white"
                            : "bg-zinc-700 text-zinc-100"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="bg-zinc-700 rounded-2xl px-4 py-3 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                        <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                        <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Chat Input */}
            <div className="bg-zinc-800 border-t border-zinc-700 px-6 py-4">
              <button
                onClick={handleTryPrompt}
                disabled={isTyping}
                className="w-full flex items-center justify-center px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-zinc-700 disabled:text-zinc-500 text-white font-medium rounded-lg transition-all"
              >
                <Send size={18} className="mr-2" />
                {isTyping ? "Agente está digitando..." : "Testar Agente"}
              </button>
              <p className="text-xs text-zinc-500 text-center mt-2">
                Exemplo de prompt: "{selectedPersona.prompt}"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemoSection;
