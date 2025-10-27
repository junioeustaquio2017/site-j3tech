import React from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const ContactInfo = () => {
  const contactItems = [
    {
      icon: Mail,
      title: "E-mail",
      content: "jcastro@exertionai.com",
      href: "mailto:jcastro@exertionai.com",
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "+54 299 527 1420",
      href: "tel:+542995271420",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: "+55 (31) 98827-2864",
      href: "https://wa.me/5531988272864",
    },
    {
      icon: MapPin,
      title: "Localização",
      content: "Neuquén Capital, Província de Neuquén, Argentina",
      href: null,
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Informações de Contato</h2>
      <p className="text-muted-foreground mb-8">
        Entre em contato conosco através de qualquer um dos canais abaixo. Estamos prontos para ajudar!
      </p>
      
      <div className="space-y-6">
        {contactItems.map((item, index) => {
          const Icon = item.icon;
          const content = item.href ? (
            <a
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-foreground hover:text-green-500 transition-colors"
            >
              {item.content}
            </a>
          ) : (
            <p className="text-foreground">{item.content}</p>
          );

          return (
            <div key={index} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center">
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
