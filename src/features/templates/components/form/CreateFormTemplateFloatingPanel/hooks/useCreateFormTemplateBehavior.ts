import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGetMyForms } from "@/features/form/services/useGetMyForms.api";
import { useCreateTemplateFromForm } from "@/features/form/services/useCreateTemplateFromForm.api";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import {
  createTemplateFormSchema,
  CreateTemplateFormFormValues,
  DEFAULT_CREATE_TEMPLATE_FORM_FIELDS,
} from "@/features/templates/constants/createTemplateFormSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseCreateFormTemplateBehaviorParams {
  onCreated: () => void;
}

// Formulário de origem → template: cria (sempre personal, snapshot do form
// escolhido, POST forms/:id/save-as-template) e, em seguida, aplica os
// metadados escolhidos pelo usuário (título/descrição/tags via PATCH) e,
// se necessário, promove a visibilidade (PATCH .../visibility) — o backend
// não aceita esses campos direto na criação (só personal, sem metadata).
export function useCreateFormTemplateBehavior({ onCreated }: UseCreateFormTemplateBehaviorParams) {
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";
  const { success, error } = useRequestToast();
  const templateFormService = useTemplateFormService();
  const createTemplateFromForm = useCreateTemplateFromForm();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(t);
  }, [search]);

  const [selectedFormId, setSelectedFormId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<CreateTemplateFormFormValues>({
    resolver: zodResolver(createTemplateFormSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_CREATE_TEMPLATE_FORM_FIELDS,
  });

  const formsQuery = useGetMyForms({ scope: "all", search: debouncedSearch, limit: 30 });

  // Só forms elegíveis a virar template — mesma regra do backend
  // (promoteFormToTemplateService): qualquer status, menos archived.
  const forms = useMemo(
    () => (formsQuery.data?.pages.flatMap((page) => page.data) ?? []).filter((f) => f.status !== "archived"),
    [formsQuery.data],
  );

  const selectedForm = useMemo(
    () => forms.find((f) => f.id === selectedFormId) ?? null,
    [forms, selectedFormId],
  );

  const handleSelectForm = (id: string) => {
    if (id === selectedFormId) {
      setSelectedFormId(null);
      return;
    }
    setSelectedFormId(id);
    const form = forms.find((f) => f.id === id);
    if (form) {
      methods.setValue("title", form.title, { shouldDirty: true, shouldValidate: true });
      methods.setValue("description", form.description ?? "", { shouldDirty: true });
    }
  };

  const addTag = (tag: string) => {
    const value = tag.trim();
    const current = methods.getValues("tags");
    if (!value || current.includes(value)) return;
    methods.setValue("tags", [...current, value], { shouldDirty: true });
  };

  const removeTag = (tag: string) => {
    const current = methods.getValues("tags");
    methods.setValue(
      "tags",
      current.filter((t) => t !== tag),
      { shouldDirty: true },
    );
  };

  const reset = () => {
    setSearch("");
    setSelectedFormId(null);
    methods.reset(DEFAULT_CREATE_TEMPLATE_FORM_FIELDS);
  };

  const canSubmit = !!selectedFormId && !isSubmitting;

  const submit = async (values: CreateTemplateFormFormValues) => {
    if (!selectedFormId) return;
    setIsSubmitting(true);
    try {
      const created = await createTemplateFromForm.mutateAsync({ formId: selectedFormId });
      if (!created.data) throw new Error(created.error || created.message || "Falha ao criar o template.");
      await templateFormService.updateTemplate(created.data.id, {
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        tags: values.tags,
      });
      if (values.visibility !== "personal") {
        await templateFormService.setVisibility(created.data.id, values.visibility);
      }
      success(`"${values.title.trim()}" foi criado na biblioteca de templates`, "Template criado com sucesso");
      reset();
      onCreated();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o template."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    search,
    setSearch,
    forms,
    isLoadingForms: formsQuery.isLoading,
    selectedFormId,
    selectedForm,
    handleSelectForm,
    methods,
    addTag,
    removeTag,
    isAdmin,
    canSubmit,
    isSubmitting,
    submit,
    reset,
  } as const;
}

export default useCreateFormTemplateBehavior;
