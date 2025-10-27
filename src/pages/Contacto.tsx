import React from "react";
import PageLayout from "@/components/layout/PageLayout";
import PageHeader from "@/components/layout/PageHeader";
import ContactInfo from "@/components/contacto/ContactInfo";
import AnalysisForm from "@/components/contacto/AnalysisForm";
import ContactBenefits from "@/components/contacto/ContactBenefits";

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
      
      {/* Two Column Layout - Form and Contact Info */}
      <section className="section-main py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <AnalysisForm />
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <ContactBenefits />
    </PageLayout>
  );
};

export default Contacto;
