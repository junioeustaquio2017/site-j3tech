import React from "react";
import { CheckCircle } from "lucide-react";

const ContactBenefits = () => {
  const benefits = [
    {
      title: "Análise Detalhada",
      description: "Avaliação completa dos seus processos atuais",
    },
    {
      title: "Roadmap Personalizado",
      description: "Plano estratégico de automação para sua empresa",
    },
    {
      title: "Estimativa de ROI",
      description: "Projeção dos resultados e retorno do investimento",
    },
    {
      title: "Consultoria Especializada",
      description: "Sessão de 45 minutos com nosso especialista",
    },
  ];

  return (
    <div className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            O que você receberá
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactBenefits;
