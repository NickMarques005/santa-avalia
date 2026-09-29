import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import {
  canEditTemplate,
  canPromoteToGlobal,
  canPromoteToShared,
} from "@/features/templates/helpers/templatePermission.helper";
import { FormTemplate } from "@/features/templates/types/template-form.types";
import { TemplateVisibility } from "@/features/templates/types/template-base.types";
import {
  editTemplateFormSchema,
  EditTemplateFormFormValues,
} from "@/features/templates/constants/editTemplateFormSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditTemplateFormBehaviorParams {
  template: FormTemplate;
  onDone: () => void;
}

// Edição de 1 template de formulário já existente — espelha
// useEditTemplateDisciplineBehavior: metadados (título/descrição/tags/
// isEditableByOthers) + visibilidade, staged em visibilityDraft até o
// Salvar (o PATCH de promoção é disparado dentro de submit, não na hora
// que o usuário mexe na pill).
export function useEditTemplateFormBehavior({ template, onDone }: UseEditTemplateFormBehaviorParams) {
  const { success, error } = useRequestToast();
  const { user } = useUser();
  const templateFormService = useTemplateFormService();
  const [visibilityDraft, setVisibilityDraft] = useState<TemplateVisibility>(template.visibility);

  const isAdmin = user?.role === "administrador";
  const canEditSettings = canEditTemplate(template, user?.id, isAdmin);
  const canPromoteShared = canPromoteToShared(template, user?.id, isAdmin);
  const canPromoteGlobal = canPromoteToGlobal(template, isAdmin);

  const buildDefaultValues = (t: FormTemplate): EditTemplateFormFormValues => ({
    title: t.title,
    description: t.description ?? "",
    tags: t.tags ?? [],
    isEditableByOthers: t.isEditableByOthers,
  });

  const methods = useForm<EditTemplateFormFormValues>({
    resolver: zodResolver(editTemplateFormSchema),
    mode: "onBlur",
    defaultValues: buildDefaultValues(template),
  });

  useEffect(() => {
    methods.reset(buildDefaultValues(template));
    setVisibilityDraft(template.visibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [template.id, template.updatedAt]);

  // Visibilidade fica de fora do schema/DTO de update (promoção é PATCH
  // separado, monotônico) — mas só dispara junto do Salvar, não mais assim
  // que o usuário clica na pill, pra tudo ficar local até a confirmação.
  const submit = async (values: EditTemplateFormFormValues) => {
    try {
      await templateFormService.updateTemplate(template.id, {
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        tags: values.tags,
        isEditableByOthers: values.isEditableByOthers,
      });
      if (visibilityDraft !== template.visibility) {
        await templateFormService.setVisibility(template.id, visibilityDraft as "shared" | "global");
      }
      success(`As alterações em ${values.title.trim()} foram salvas`, "Template atualizado com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar o template."));
    }
  };

  return {
    methods,
    submit,
    isSubmitting: methods.formState.isSubmitting,
    canEditSettings,
    canPromoteShared,
    canPromoteGlobal,
    visibilityDraft,
    setVisibilityDraft,
  };
}

export default useEditTemplateFormBehavior;
