import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { sendContactEmail } from "@/services/emailService";

interface AnalysisFormData {
  name: string;
  email: string;
  phone: string;
  role: string;
  company: string;
  challenge: string;
}

interface AnalysisFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  role?: string;
  challenge?: string;
}

export const useAnalysisForm = () => {
  const [formData, setFormData] = useState<AnalysisFormData>({
    name: "",
    email: "",
    phone: "",
    role: "",
    company: "",
    challenge: "",
  });

  const [errors, setErrors] = useState<AnalysisFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: AnalysisFormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nome completo é obrigatório";
    }

    if (!formData.email.trim()) {
      newErrors.email = "E-mail é obrigatório";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "E-mail inválido";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Telefone é obrigatório";
    }

    if (!formData.role.trim()) {
      newErrors.role = "Cargo é obrigatório";
    }

    if (!formData.challenge.trim()) {
      newErrors.challenge = "Descreva o principal desafio";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof AnalysisFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Erro de validação",
        description: "Por favor, preencha todos os campos obrigatórios.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const message = `
Nome: ${formData.name}
E-mail: ${formData.email}
Telefone: ${formData.phone}
Cargo: ${formData.role}
Empresa: ${formData.company || "Não informado"}

Desafio Principal:
${formData.challenge}
      `;

      const success = await sendContactEmail({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: "Solicitação de Análise Gratuita",
        company: formData.company,
        message: message,
      });

      if (success) {
        toast({
          title: "Solicitação enviada!",
          description: "Em breve nossa equipe entrará em contato.",
        });

        setFormData({
          name: "",
          email: "",
          phone: "",
          role: "",
          company: "",
          challenge: "",
        });
      } else {
        throw new Error("Falha no envio");
      }
    } catch (error) {
      toast({
        title: "Erro ao enviar",
        description: "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
  };
};
