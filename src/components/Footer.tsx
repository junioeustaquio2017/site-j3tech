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
      <div className="container mx-auto px-4">
        {/* Top section with newsletter */}
        <FooterNewsletter />
        
        {/* Main footer content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Company info */}
          
          
          {/* TEMPORARIAMENTE OCULTO - Descomentar para reativar */}
          {/* Service Links */}
          {/* <FooterLinks title="Serviços" links={footerLinks.services} /> */}
          
          {/* Company Links */}
          {/* <FooterLinks title="Empresa" links={footerLinks.company} /> */}
        </div>
        
        {/* Bottom bar */}
        <div className="py-6 border-t border-zinc-800 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-zinc-500 dark:text-zinc-500 text-sm mb-4 md:mb-0">
              © {currentYear} Exertion Solutions. Todos os direitos reservados.
            </div>
            
            <FooterSocial />
            
            <FooterLegal links={footerLinks.legal} />
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;