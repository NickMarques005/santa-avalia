import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export const contactSchema = z.object({
  name:     z.string().min(2, "Nome deve ter ao menos 2 caracteres"),
  email:    z.string().email("E-mail inválido"),
  category: z.string().min(1, "Selecione uma categoria"),
  subject:  z.string().min(5, "Assunto deve ter ao menos 5 caracteres"),
  message:  z.string().min(20, "Mensagem deve ter ao menos 20 caracteres"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const CONTACT_CATEGORIES = [
  "Dúvida sobre formulários",
  "Problema com evento",
  "Configuração de conta",
  "Relatórios e exportação",
  "Colaboração em tempo real",
  "Outro",
] as const;

export const useContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const methods = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // TODO: integrate with backend contact endpoint
    await new Promise((r) => setTimeout(r, 800));
    console.log("Contact form submitted:", data);
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    methods.reset();
  };

  return {
    methods,
    submitted,
    onSubmit,
    resetForm,
    errors: methods.formState.errors,
    isSubmitting: methods.formState.isSubmitting,
  };
};