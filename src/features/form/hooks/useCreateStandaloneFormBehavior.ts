import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useCreateStandaloneForm } from "@/features/form/services/useCreateStandaloneForm.api";
import { useCreateStandaloneFormFromTemplate } from "@/features/form/services/useCreateStandaloneFormFromTemplate.api";
import { fetchGoogleFormByIdApi } from "@/resources/api/services/forms/googleForms.api";
import { useGoogleFormCreationPicker } from "@/features/form/hooks/google/useGoogleFormCreationPicker";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import { buildNewFormCreationPayload } from "@/features/form/helpers/buildNewFormCreationPayload.helper";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import {
  eventFormBasicFieldsSchema,
  EventFormBasicFieldsValues,
  DEFAULT_EVENT_FORM_BASIC_FIELDS,
  buildDefaultEventFormBasicFields,
} from "@/features/form/constants/eventFormFieldsSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export type CreateStandaloneFormMode = "blank" | "template" | "google";

export interface UseCreateStandaloneFormBehaviorParams {
  initialMode?: CreateStandaloneFormMode;
  onDone: () => void;
}

// Espelha useCreateEventFormBehavior, sem eventId: cria form avulso
// type:"single" (painel global "Criar Formulário", RDN-3G)
export function useCreateStandaloneFormBehavior({
  initialMode = "blank",
  onDone,
}: UseCreateStandaloneFormBehaviorParams) {
  const navigate = useNavigate();
  const { success, error } = useRequestToast();

  const [mode, setMode] = useState<CreateStandaloneFormMode>(initialMode);

  // ---- modo "Em branco" ----
  const { settings: globalSettings } = useFormGlobalSettings();
  const methods = useForm<EventFormBasicFieldsValues>({
    resolver: zodResolver(eventFormBasicFieldsSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_EVENT_FORM_BASIC_FIELDS,
  });
  // `FormGlobalSettingsProvider` já busca isso 1x por sessão (AppProviderGroup)
  // — na prática já carregado quando o painel abre, esse reset só cobre a
  // primeira sessão/cold start.
  useEffect(() => {
    if (globalSettings) methods.reset(buildDefaultEventFormBasicFields(globalSettings));
  }, [globalSettings, methods]);
  const createBlankMutation = useCreateStandaloneForm();

  const goToBuilder = (formId: string) => {
    onDone();
    navigate(CompleteBuildFormPaths.ROOT.replace(":id", formId));
  };

  const submitBlank = async (values: EventFormBasicFieldsValues) => {
    try {
      const res = await createBlankMutation.mutateAsync({
        title: values.title.trim(),
        description: values.description?.trim() || undefined,
        ...buildNewFormCreationPayload(globalSettings, values),
      });
      if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
      success(`O formulário ${values.title.trim()} foi adicionado à sua biblioteca`, "Formulário criado com sucesso");
      methods.reset(buildDefaultEventFormBasicFields(globalSettings));
      goToBuilder(res.data.id);
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o formulário."));
    }
  };

  // ---- modo "A partir de um template" ----
  const templateSearch = useSearchInput({ debounceMs: 300 });
  const templatesQuery = useTemplateFormService().useList({
    limit: 8,
    search: templateSearch.debouncedSearch || undefined,
  });
  const templates: EditFormTemplateItem[] = useMemo(
    () => (templatesQuery.data?.data ?? []).map(mapFormTemplateToEditFormTemplateItem),
    [templatesQuery.data],
  );

  const createFromTemplateMutation = useCreateStandaloneFormFromTemplate();

  const submitTemplate = async (template: EditFormTemplateItem) => {
    try {
      const res = await createFromTemplateMutation.mutateAsync({
        templateId: template.id,
        payload: {},
      });
      if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
      success(`O formulário foi criado a partir do template "${template.title}"`, "Formulário criado com sucesso");
      goToBuilder(res.data.id);
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o formulário a partir do template."));
    }
  };

  // ---- modo "Google Forms" ----
  const googlePicker = useGoogleFormCreationPicker();
  const [isSubmittingGoogle, setIsSubmittingGoogle] = useState(false);

  const submitGoogle = async () => {
    const picked = googlePicker.pickedForm;
    const accessToken = googlePicker.googleAuth.accessToken;
    if (!picked || !accessToken) return;

    setIsSubmittingGoogle(true);
    try {
      const googleForm = await fetchGoogleFormByIdApi(picked.id, accessToken);
      const res = await createBlankMutation.mutateAsync({
        title: googleForm.title,
        description: googleForm.description,
      });
      if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
      success(`O formulário ${googleForm.title} foi importado do Google Forms`, "Formulário criado com sucesso");
      onDone();
      navigate(CompleteBuildFormPaths.ROOT.replace(":id", res.data.id), {
        state: { pendingGoogleImportSections: googleForm.sections },
      });
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o formulário a partir do Google Forms."));
    } finally {
      setIsSubmittingGoogle(false);
    }
  };

  return {
    mode,
    setMode,
    // em branco
    methods,
    submitBlank,
    isSubmittingBlank: createBlankMutation.isPending,
    // a partir de template
    templateSearch,
    templates,
    isLoadingTemplates: templatesQuery.isLoading,
    submitTemplate,
    isSubmittingTemplate: createFromTemplateMutation.isPending,
    // a partir do Google Forms
    googlePicker,
    submitGoogle,
    isSubmittingGoogle,
  };
}

export default useCreateStandaloneFormBehavior;
