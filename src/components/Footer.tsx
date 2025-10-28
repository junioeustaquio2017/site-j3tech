import React from "react";
import FooterNewsletter from "./footer/FooterNewsletter";
import FooterContactInfo from "./footer/FooterContactInfo";
import FooterLinks from "./footer/FooterLinks";
import FooterSocial from "./footer/FooterSocial";
import FooterLegal from "./footer/FooterLegal";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  // TEMPORARIAMENTE OCULTO - Descomentar para reativar
  const footerLinks = {
    // services: [
    //   { name: "Implementação de Sistemas", path: "/servicios/implementacion" },
    //   { name: "Automação de Processos", path: "/servicios/automatizacion" },
    //   { name: "Consultoria Empresarial", path: "/servicios/consultoria" },
    //   { name: "Transformação Digital", path: "/servicios/transformacion" }
    // ],
    // company: [
    //   { name: "Sobre Nós", path: "/sobre-nos" },
    //   { name: "Casos de Sucesso", path: "/casos-de-exito" },
    //   { name: "Depoimentos", path: "/testimonios" }
    // ],
    legal: [{
      name: "Política de Privacidade",
      path: "/legal/privacidad"
    }, {
      name: "Termos de Serviço",
      path: "/legal/terminos"
    }, {
      name: "Política de Cookies",
      path: "/legal/cookies"
    }, {
      name: "Conformidade LGPD",
      path: "/legal/gdpr"
    }, {
      name: "Acessibilidade",
      path: "/legal/accesibilidad"
    }]
  };
  return <footer className="bg-zinc-900 dark:bg-zinc-950 border-t border-zinc-800 dark:border-zinc-800">
      
    </footer>;
};
export default Footer;