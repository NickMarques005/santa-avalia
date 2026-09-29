import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMyEventsSearch } from "@/features/events/hooks/useMyEventsSearch";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { useSaveDisciplineAsTemplate } from "@/features/disciplines/services/useSaveDisciplineAsTemplate.api";
import { useTemplateDisciplineService } from "@/features/templates/hooks/useTemplateDisciplineService";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import {
  createTemplateDisciplineSchema,
  CreateTemplateDisciplineFormValues,
  DEFAULT_CREATE_TEMPLATE_DISCIPLINE_FIELDS,
} from "@/features/templates/constants/createTemplateDisciplineSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseCreateDisciplineTemplateBehaviorParams {
  onCreated: () => void;
}

// Disciplina de origem -> template: 2 passos (evento, depois disciplina
// dentro dele) — ao contrário de forms (useGetMyForms({scope:"all"}) já
// agrega "meus formulários" entre eventos numa lista só), disciplina só
// existe dentro de um evento e não tem endpoint agregado
// (DISCIPLINE_ENDPOINTS só tem LIST por eventId). Cria sempre personal
// (POST events/:eventId/disciplines/:id/save-as-template) e em seguida
// aplica os metadados escolhidos (PATCH) e, se necessário, promove a
// visibilidade (PATCH .../visibility) — mesmo padrão de
// useCreateFormTemplateBehavior.
export function useCreateDisciplineTemplateBehavior({
  onCreated,
}: UseCreateDisciplineTemplateBehaviorParams) {
  const { user } = useUser();
  const isAdmin = user?.role === "administrador";
  const { success, error } = useRequestToast();
  const templateDisciplineService = useTemplateDisciplineService();
  const saveAsTemplate = useSaveDisciplineAsTemplate();

  const eventSearch = useMyEventsSearch({ limit: 12 });
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const selectedEvent = useMemo(
    () => eventSearch.events.find((e) => e.id === selectedEventId) ?? null,
    [eventSearch.events, selectedEventId],
  );

  const [disciplineSearch, setDisciplineSearch] = useState("");
  const [debouncedDisciplineSearch, setDebouncedDisciplineSearch] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedDisciplineSearch(disciplineSearch), 500);
    return () => clearTimeout(t);
  }, [disciplineSearch]);

  const disciplinesQuery = useListEventDisciplines({
    eventId: selectedEventId,
    search: debouncedDisciplineSearch,
    limit: 30,
    enabled: !!selectedEventId,
  });
  const disciplines = useMemo(() => disciplinesQuery.data?.data ?? [], [disciplinesQuery.data]);

  const [selectedDisciplineId, setSelectedDisciplineId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<CreateTemplateDisciplineFormValues>({
    resolver: zodResolver(createTemplateDisciplineSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_CREATE_TEMPLATE_DISCIPLINE_FIELDS,
  });

  const selectedDiscipline = useMemo(
    () => disciplines.find((d) => d.id === selectedDisciplineId) ?? null,
    [disciplines, selectedDisciplineId],
  );

  const handleSelectEvent = (id: string) => {
    const next = id === selectedEventId ? null : id;
    setSelectedEventId(next);
    // Troca de evento invalida a disciplina escolhida antes (era de outro escopo).
    setSelectedDisciplineId(null);
    setDisciplineSearch("");
  };

  const handleSelectDiscipline = (id: string) => {
    if (id === selectedDisciplineId) {
      setSelectedDisciplineId(null);
      return;
    }
    setSelectedDisciplineId(id);
    const discipline = disciplines.find((d) => d.id === id);
    if (discipline) {
      methods.setValue("name", discipline.name, { shouldDirty: true, shouldValidate: true });
      methods.setValue("description", discipline.description ?? "", { shouldDirty: true });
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
    setSelectedEventId(null);
    setSelectedDisciplineId(null);
    setDisciplineSearch("");
    eventSearch.setSearch("");
    methods.reset(DEFAULT_CREATE_TEMPLATE_DISCIPLINE_FIELDS);
  };

  const canSubmit = !!selectedEventId && !!selectedDisciplineId && !isSubmitting;

  const submit = async (values: CreateTemplateDisciplineFormValues) => {
    if (!selectedEventId || !selectedDisciplineId) return;
    setIsSubmitting(true);
    try {
      const created = await saveAsTemplate.mutateAsync({
        eventId: selectedEventId,
        disciplineId: selectedDisciplineId,
      });
      if (!created.data) throw new Error(created.error || created.message || "Falha ao criar o template.");
      await templateDisciplineService.updateTemplate(created.data.id, {
        name: values.name.trim(),
        description: values.description?.trim() || undefined,
        tags: values.tags,
      });
      if (values.visibility !== "personal") {
        await templateDisciplineService.setVisibility(created.data.id, values.visibility);
      }
      success(`"${values.name.trim()}" foi criado na biblioteca de templates`, "Template criado com sucesso");
      reset();
      onCreated();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o template."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    eventSearch,
    selectedEventId,
    selectedEvent,
    handleSelectEvent,
    disciplineSearch,
    setDisciplineSearch,
    disciplines,
    isLoadingDisciplines: disciplinesQuery.isLoading,
    selectedDisciplineId,
    selectedDiscipline,
    handleSelectDiscipline,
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

export default useCreateDisciplineTemplateBehavior;
