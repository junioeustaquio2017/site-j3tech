import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import ContactInfo from "@/components/contacto/ContactInfo";
import ContactBenefits from "@/components/contacto/ContactBenefits";
import ProcessSection from "@/components/ProcessSection";

const Contacto = () => {
  return (
    <PageLayout>
      <PageHeader 
        title="Análise Gratuita"
        description="Descubra como podemos otimizar seus processos e acelerar o crescimento da sua empresa"
        breadcrumbs={[
          { label: "Início", path: "/" },
          { label: "Análise Gratuita" }
        ]}
      />
      
      {/* Contact Info - Single Column */}
      <section className="section-main py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <ContactInfo />
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <ContactBenefits />
      
      {/* Process Section */}
      <ProcessSection />
    </PageLayout>
  );
};

export default Contacto;
