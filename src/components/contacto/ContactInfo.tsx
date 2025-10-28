import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const ContactInfo = () => {
  const contactItems = [
    {
      icon: Mail,
      title: "E-mail",
      content: "jcastro@exertionai.com",
      href: "mailto:jcastro@exertionai.com",
      color: "blue" as const,
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "+54 299 527 1420",
      href: "tel:+542995271420",
      color: "purple" as const,
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "+55 (31) 98827-2864",
      href: "https://wa.me/5531988272864",
      color: "green" as const,
    },
    {
      icon: MapPin,
      title: "Localização",
      content: "Neuquén Capital, Província de Neuquén, Argentina",
      href: null,
      color: "orange" as const,
    },
  ];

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
          const content = item.href ? (
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`text-foreground hover:${colors.text} transition-colors`}
            >
              {item.content}
            </a>
          ) : (
            <p className="text-foreground">{item.content}</p>
          );

          return (
            <div key={index} className="flex items-start gap-4">
              <div className={`flex-shrink-0 w-14 h-14 ${colors.bg} ${colors.text} border-2 ${colors.border} rounded-full flex items-center justify-center`}>
                <Icon size={24} />
              </div>
              <div className="pt-2">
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
