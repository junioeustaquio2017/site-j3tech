
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const ContactFAQ = () => {
  const faqItems: FAQItem[] = [
    {
      question: "Quanto tempo leva para implementar uma solução completa?",
      answer: "O tempo de implementação varia de acordo com a complexidade do projeto, mas geralmente oscila entre 4-12 semanas. Realizamos uma avaliação detalhada no início para fornecer um cronograma preciso."
    },
    {
      question: "Vocês oferecem serviços de capacitação para nossa equipe?",
      answer: "Sim, fornecemos capacitação completa para garantir que sua equipe possa utilizar efetivamente os sistemas implementados. Isso inclui sessões presenciais e recursos online."
    },
    {
      question: "Suas soluções se integram com os sistemas existentes?",
      answer: "Absolutamente. Projetamos nossas soluções para se integrar perfeitamente com seus sistemas existentes, minimizando interrupções e maximizando o retorno de seu investimento tecnológico atual."
    },
    {
      question: "Que tipo de suporte vocês oferecem após a implementação?",
      answer: "Oferecemos vários níveis de suporte pós-implementação, desde suporte técnico básico até manutenção e otimização contínuas. Podemos personalizar um plano de suporte que se adapte às suas necessidades específicas."
    }
  ];
  
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">Perguntas Frequentes</h2>
      
      <div className="space-y-4">
        {faqItems.map((item, index) => (
          <div key={index} className="bg-zinc-800 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-2">{item.question}</h3>
            <p className="text-zinc-300">{item.answer}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link 
          to="/servicios" 
          className="text-exertion-400 font-medium hover:text-exertion-300 flex items-center justify-center"
        >
          <span>Ver mais perguntas frequentes</span>
          <ChevronRight size={16} className="ml-1" />
        </Link>
      </div>
    </div>
  );
};

export default ContactFAQ;
