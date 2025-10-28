import React, { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const ContactInfo = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const contactItems = [
    {
      icon: Mail,
      title: "E-mail",
      content: "jcastro@exertionai.com",
      href: "mailto:jcastro@exertionai.com",
      color: "blue" as const,
      copyable: false,
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "+54 299 527 1420",
      href: "tel:+542995271420",
      color: "purple" as const,
      copyable: true,
      copyValue: "+542995271420",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "+55 (31) 98827-2864",
      href: "https://wa.me/5531988272864?text=Olá,%20gostaria%20de%20mais%20informações%20sobre%20os%20serviços",
      color: "green" as const,
      copyable: true,
      copyValue: "+5531988272864",
      tooltip: "Se o link não funcionar, copie o número e adicione manualmente no WhatsApp",
    },
    {
      icon: MapPin,
      title: "Localização",
      content: "Neuquén Capital, Província de Neuquén, Argentina",
      href: null,
      color: "orange" as const,
      copyable: false,
    },
  ];

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      toast.success("Número copiado!");
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  const colorMap = {
    blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500" },
    purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500" },
    green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500" },
    orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500" },
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Informações de Contato</h2>
      <p className="text-muted-foreground mb-8">
        Entre em contato conosco através de qualquer um dos canais abaixo. Estamos prontos para ajudar!
      </p>
      
      <div className="space-y-6">
        {contactItems.map((item, index) => {
          const Icon = item.icon;
          const colors = colorMap[item.color];
          const isCopied = copiedIndex === index;
          
          const content = item.href ? (
            <div className="flex items-center gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className={`text-foreground hover:${colors.text} transition-colors`}
                    >
                      {item.content}
                    </a>
                  </TooltipTrigger>
                  {item.tooltip && (
                    <TooltipContent>
                      <p className="max-w-xs">{item.tooltip}</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
              {item.copyable && item.copyValue && (
                <button
                  onClick={() => handleCopy(item.copyValue!, index)}
                  className={`p-1.5 rounded-md transition-colors ${colors.bg} hover:${colors.text} border border-transparent hover:border-current`}
                  title="Copiar número"
                >
                  {isCopied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              )}
            </div>
          ) : (
            <p className="text-foreground">{item.content}</p>
          );

          return (
            <div key={index} className="flex items-start gap-4">
              <div className={`flex-shrink-0 w-14 h-14 ${colors.bg} ${colors.text} border-2 ${colors.border} rounded-full flex items-center justify-center`}>
                <Icon size={24} />
              </div>
              <div className="pt-2 flex-1">
                <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                {content}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ContactInfo;
