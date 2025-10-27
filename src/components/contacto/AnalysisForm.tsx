import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useAnalysisForm } from "@/hooks/useAnalysisForm";

const AnalysisForm = () => {
  const { formData, errors, isSubmitting, handleChange, handleSubmit } = useAnalysisForm();

  return (
    <div className="bg-card rounded-xl p-8 border">
      <h2 className="text-2xl font-bold mb-4">Solicite sua Análise Gratuita</h2>
      <p className="text-muted-foreground mb-6">
        Preencha o formulário abaixo e nossa equipe entrará em contato para entender melhor suas necessidades.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <Label htmlFor="name">Nome Completo *</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Seu nome completo"
            className="mt-1.5"
          />
          {errors.name && (
            <p className="text-sm text-destructive mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <Label htmlFor="email">E-mail *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="seu@email.com"
            className="mt-1.5"
          />
          {errors.email && (
            <p className="text-sm text-destructive mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <Label htmlFor="phone">Telefone *</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(00) 00000-0000"
            className="mt-1.5"
          />
          {errors.phone && (
            <p className="text-sm text-destructive mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <Label htmlFor="role">Cargo *</Label>
          <Input
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="Seu cargo na empresa"
            className="mt-1.5"
          />
          {errors.role && (
            <p className="text-sm text-destructive mt-1">{errors.role}</p>
          )}
        </div>

        <div>
          <Label htmlFor="company">Empresa</Label>
          <Input
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Nome da empresa"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="challenge">Descreva o principal desafio da sua empresa *</Label>
          <Textarea
            id="challenge"
            name="challenge"
            value={formData.challenge}
            onChange={handleChange}
            placeholder="Conte-nos sobre os principais desafios que sua empresa enfrenta..."
            rows={5}
            className="mt-1.5"
          />
          {errors.challenge && (
            <p className="text-sm text-destructive mt-1">{errors.challenge}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-green-500 hover:bg-green-600 text-white"
          size="lg"
        >
          {isSubmitting ? "Enviando..." : "Solicitar Análise Gratuita"}
        </Button>
      </form>
    </div>
  );
};

export default AnalysisForm;
