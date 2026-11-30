import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useCreateEventForm } from "@/features/form/services/useCreateEventForm.api";
import { useCreateEventFormFromTemplate } from "@/features/form/services/useCreateEventFormFromTemplate.api";
import { useAttachOwnFormToEvent } from "@/features/form/services/useAttachOwnFormToEvent.api";
import { fetchGoogleFormByIdApi } from "@/resources/api/services/forms/googleForms.api";
import { useGoogleFormCreationPicker } from "@/features/form/hooks/google/useGoogleFormCreationPicker";
import { useMyFormsService } from "@/features/form/hooks/useMyFormsService";
import { useTemplateFormService } from "@/features/templates/hooks/useTemplateFormService";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import { useFormGlobalSettings } from "@/app/contexts/global/app/form/FormGlobalSettingsContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { buildNewFormCreationPayload } from "@/features/form/helpers/buildNewFormCreationPayload.helper";
import { CompleteBuildFormPaths } from "@/shared/constants/paths/app/form-builder/buildFormSubPaths";
import type { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import type { SingleFormItem } from "@/shared/types/form/form.item.types";
import {
  eventFormBasicFieldsSchema,
  EventFormBasicFieldsValues,
  DEFAULT_EVENT_FORM_BASIC_FIELDS,
  buildDefaultEventFormBasicFields,
} from "@/features/form/constants/eventFormFieldsSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export type CreateEventFormMode = "blank" | "template" | "own" | "google";

export interface UseCreateEventFormBehaviorParams {
  eventId: string | null;
  eventSlug?: string | null;
  initialMode?: CreateEventFormMode;
  onDone: () => void;
}

// Criação de form novo — 2 sub-fluxos no mesmo painel (tabs), diferente de
// Disciplinas (2 painéis separados): "em branco" (título/descrição/tema/3
// configs) e "a partir de um template" (busca + seleção de 1 template,
// título opcional). Os 2 navegam pro form builder ao sucesso.
export function useCreateEventFormBehavior({
  eventId,
  initialMode = "blank",
  onDone,
}: UseCreateEventFormBehaviorParams) {
  const navigate = useNavigate();
  const { success, error } = useRequestToast();

  const [mode, setMode] = useState<CreateEventFormMode>(initialMode);

  // ---- modo "Em branco" ----
  const { settings: globalSettings } = useFormGlobalSettings();
  // Padrões do evento (settings.formBuilder) valem sobre a preferência pessoal nos formulários novos dele.
  const { currentEvent } = useCurrentEditEvent();
  const eventFormBuilder = currentEvent?.event?.settings?.formBuilder;
  const methods = useForm<EventFormBasicFieldsValues>({
    resolver: zodResolver(eventFormBasicFieldsSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_EVENT_FORM_BASIC_FIELDS,
  });
  // `FormGlobalSettingsProvider` já busca isso 1x por sessão (AppProviderGroup)
  // — na prática já carregado quando o painel abre, esse reset só cobre a
  // primeira sessão/cold start.
  useEffect(() => {
    if (globalSettings) methods.reset(buildDefaultEventFormBasicFields(globalSettings, eventFormBuilder));
  }, [globalSettings, eventFormBuilder, methods]);
  const createBlankMutation = useCreateEventForm();

  const goToBuilder = (formId: string) => {
    onDone();
    navigate(CompleteBuildFormPaths.ROOT.replace(":id", formId));
  };

  const submitBlank = async (values: EventFormBasicFieldsValues) => {
    if (!eventId) return;
    try {
      const res = await createBlankMutation.mutateAsync({
        eventId,
        payload: {
          title: values.title.trim(),
          description: values.description?.trim() || undefined,
          ...buildNewFormCreationPayload(globalSettings, values, eventFormBuilder),
        },
      });
      if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
      success(`O formulário ${values.title.trim()} foi adicionado ao evento`, "Formulário criado com sucesso");
      methods.reset(buildDefaultEventFormBasicFields(globalSettings, eventFormBuilder));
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

  const createFromTemplateMutation = useCreateEventFormFromTemplate();

  const submitTemplate = async (template: EditFormTemplateItem) => {
    if (!eventId) return;
    try {
      const res = await createFromTemplateMutation.mutateAsync({
        eventId,
        payload: { templateId: template.id },
      });
      if (!res.data) throw new Error(res.error || res.message || "Falha ao criar formulário");
      success(`O formulário foi criado a partir do template "${template.title}"`, "Formulário criado com sucesso");
      goToBuilder(res.data.id);
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o formulário a partir do template."));
    }
  };

  // ---- modo "A partir dos meus formulários" ----
  // Só forms individuais do PRÓPRIO usuário (scope:"individual"), nunca de
  // outros participantes do evento; excluídos os já vinculados a algum
  // evento (eventId presente) — lista capada, sem "carregar mais", mesmo
  // padrão do picker de templates acima.
  const ownFormSearch = useSearchInput({ debounceMs: 300 });
  const ownFormsService = useMyFormsService({
    scope: "individual",
    search: ownFormSearch.debouncedSearch,
    limit: 8,
  });
  const ownForms = useMemo(
    () => ownFormsService.forms.filter((form): form is SingleFormItem => !("eventId" in form && form.eventId)),
    [ownFormsService.forms],
  );

  const attachOwnFormMutation = useAttachOwnFormToEvent();

  const submitOwnForm = async (form: SingleFormItem) => {
    if (!eventId) return;
    try {
      const res = await attachOwnFormMutation.mutateAsync({
        eventId,
        payload: { sourceFormId: form.id },
      });
      if (!res.data) throw new Error(res.error || res.message || "Falha ao vincular formulário");
      success(`O formulário ${form.title} foi vinculado a este evento`, "Formulário vinculado com sucesso");
      goToBuilder(res.data.id);
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível vincular o formulário ao evento."));
    }
  };

  // ---- modo "Google Forms" ----
  const googlePicker = useGoogleFormCreationPicker();
  const [isSubmittingGoogle, setIsSubmittingGoogle] = useState(false);

  const submitGoogle = async () => {
    const picked = googlePicker.pickedForm;
    const accessToken = googlePicker.googleAuth.accessToken;
    if (!eventId || !picked || !accessToken) return;

    setIsSubmittingGoogle(true);
    try {
      const googleForm = await fetchGoogleFormByIdApi(picked.id, accessToken);
      const res = await createBlankMutation.mutateAsync({
        eventId,
        payload: {
          title: googleForm.title,
          description: googleForm.description,
        },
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
    // a partir dos meus formulários
    ownFormSearch,
    ownForms,
    isLoadingOwnForms: ownFormsService.isLoading,
    submitOwnForm,
    isSubmittingOwnForm: attachOwnFormMutation.isPending,
    // a partir do Google Forms
    googlePicker,
    submitGoogle,
    isSubmittingGoogle,
  };
}

export default useCreateEventFormBehavior;
