
import React, { useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import TechStackSection from "@/components/TechStackSection";
import UseCasesSection from "@/components/UseCasesSection";
import ProcessSection from "@/components/ProcessSection";
import InteractiveDemoSection from "@/components/InteractiveDemoSection";
import ContactSection from "@/components/ContactSection";
import TeamSection from "@/components/TeamSection";
import StatsSection from "@/components/StatsSection";
import LatestClientsSection from "@/components/LatestClientsSection";
import VisitCounter from "@/components/VisitCounter";

const Index = () => {
  // Handle scroll animations
  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const isVisible = (rect.top <= window.innerHeight * 0.8);
        
        if (isVisible) {
          el.classList.add('animate-fade-in');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <PageLayout>
      {/* Hero Section */}
      <HeroSection />
      
      {/* TEMPORARIAMENTE OCULTO - Descomentar para reativar */}
      {/* Services Section */}
      {/* <ServicesSection /> */}
      
      {/* Stats Section */}
      {/* <StatsSection /> */}
      
      {/* Tech Stack Section */}
      {/* <TechStackSection /> */}
      
      {/* Use Cases Section */}
      {/* <UseCasesSection /> */}
      
      {/* Process Section */}
      {/* <ProcessSection /> */}
      
      {/* Interactive Demo Section */}
      {/* <InteractiveDemoSection /> */}
      
      {/* Latest Clients Section */}
      {/* <LatestClientsSection /> */}
      
      {/* Team Section */}
      {/* <TeamSection /> */}
      
      {/* Contact Section */}
      <ContactSection />
      
      {/* Visit Counter */}
      <VisitCounter />
    </PageLayout>
  );
};

export default Index;
