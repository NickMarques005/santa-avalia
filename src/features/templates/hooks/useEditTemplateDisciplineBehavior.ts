import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import {
  canEditTemplate,
  canPromoteToGlobal,
  canPromoteToShared,
} from "@/features/templates/helpers/templatePermission.helper";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import { TemplateVisibility } from "@/features/templates/types/template-base.types";
import {
  editTemplateDisciplineSchema,
  EditTemplateDisciplineFormValues,
} from "@/features/templates/constants/editTemplateDisciplineSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditTemplateDisciplineBehaviorParams {
  template: TemplateDiscipline;
  onDone: () => void;
}

// Edição de 1 template de disciplina já existente — espelha
// useEditEventDisciplineBehavior, com o acréscimo dos campos de
// TemplateSettings (tags/isEditableByOthers). Visibilidade é PATCH separado
// do updateTemplate (promoção monotônica, própria regra de permissão), mas
// fica local (visibilityDraft) até o Salvar — só dispara junto do submit.
export function useEditTemplateDisciplineBehavior({
  template,
  onDone,
}: UseEditTemplateDisciplineBehaviorParams) {
  const { success, error } = useRequestToast();
  const { user } = useUser();
  const templateDisciplineService = useTemplateDisciplineService();
  const [visibilityDraft, setVisibilityDraft] = useState<TemplateVisibility>(template.visibility);

  const isAdmin = user?.role === "administrador";
  const canEditSettings = canEditTemplate(template, user?.id, isAdmin);
  const canPromoteShared = canPromoteToShared(template, user?.id, isAdmin);
  const canPromoteGlobal = canPromoteToGlobal(template, isAdmin);

  const buildDefaultValues = (
    t: TemplateDiscipline,
  ): EditTemplateDisciplineFormValues => ({
    name: t.name,
    description: t.description ?? "",
    academicResponsibles: t.academicResponsibles ?? [],
    avatarUrl: t.avatarUrl ?? undefined,
    image: t.image ?? null,
    tags: t.tags ?? [],
    isEditableByOthers: t.isEditableByOthers,
  });

  const methods = useForm<EditTemplateDisciplineFormValues>({
    resolver: zodResolver(editTemplateDisciplineSchema),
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
  const submit = async (values: EditTemplateDisciplineFormValues) => {
    try {
      await templateDisciplineService.updateTemplate(template.id, {
        name: values.name.trim(),
        description: values.description?.trim() || undefined,
        academicResponsibles: values.academicResponsibles.map((r) => ({
          id: r.id ?? undefined,
          name: r.name,
          avatarUrl: r.avatarUrl ?? undefined,
          username: r.username ?? undefined,
        })),
        avatarUrl: values.avatarUrl ?? undefined,
        tags: values.tags,
        isEditableByOthers: values.isEditableByOthers,
      });
      if (visibilityDraft !== template.visibility) {
        await templateDisciplineService.setVisibility(template.id, visibilityDraft as "shared" | "global");
      }
      success(`As alterações em ${values.name.trim()} foram salvas`, "Template atualizado com sucesso");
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

export default useEditTemplateDisciplineBehavior;
