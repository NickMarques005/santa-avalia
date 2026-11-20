import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRequestMutation } from "@/resources/api/useRequestMutation";
import { PUBLIC_CONTACT_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { requestToastService } from "@/resources/toast/requestToastService";

export const contactSchema = z.object({
  name:     z.string().min(2, "Nome deve ter ao menos 2 caracteres").max(120, "Nome deve ter no máximo 120 caracteres"),
  email:    z.string().email("E-mail inválido"),
  category: z.string().min(1, "Selecione uma categoria"),
  subject:  z.string().min(5, "Assunto deve ter ao menos 5 caracteres").max(150, "Assunto deve ter no máximo 150 caracteres"),
  message:  z.string().min(20, "Mensagem deve ter ao menos 20 caracteres").max(5000, "Mensagem deve ter no máximo 5000 caracteres"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const CONTACT_CATEGORIES = [
  "Dúvida sobre formulários",
  "Problema com evento",
  "Configuração de conta",
  "Relatórios e exportação",
  "Colaboração em tempo real",
  "Privacidade e meus dados",
  "Outro",
] as const;

export const PRIVACY_CATEGORY = "Privacidade e meus dados";

export const useContactForm = () => {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);

  const methods = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    // `?categoria=privacidade` (link de Configurações → Termos & Privacidade) já abre com a categoria escolhida.
    defaultValues: searchParams.get("categoria") === "privacidade" ? { category: PRIVACY_CATEGORY } : undefined,
  });

  const { mutateAsync: sendContact } = useRequestMutation<unknown, ContactFormData>({
    requestConfig: (data) => ({ endpoint: PUBLIC_CONTACT_ENDPOINTS.SEND, method: "POST", data }),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await sendContact(data);
      setSubmitted(true);
    } catch (err) {
      requestToastService.error((err as Error).message || "Não foi possível enviar sua mensagem. Tente novamente.");
    }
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