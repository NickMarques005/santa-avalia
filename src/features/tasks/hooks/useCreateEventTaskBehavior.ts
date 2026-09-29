import { useMemo } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useListTemplateForms } from "@/features/templates/services/form/useListTemplateForms.api";
import { useCreateTask } from "@/features/tasks/services/useCreateTask.api";
import { fromDateInputValue } from "@/features/tasks/helpers/taskDueDateInput.helpers";
import type { AssignedTaskUser, TaskRelated } from "@/features/tasks/types/task.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

const checklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  done: z.boolean(),
});

const createEventTaskSchema = z.object({
  eventId: z.string().min(1, "Selecione um evento"),
  scope: z.enum(["event", "project"]),
  projectId: z.string().optional(),
  title: z.string().min(1, "Informe um título").max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(["low", "medium", "high", "critical"]).optional(),
  dueDate: z.string().optional(),
  checklist: z.array(checklistItemSchema).optional(),
  assignees: z.array(z.custom<AssignedTaskUser>()).optional(),
  relatedType: z.enum(["form", "form-builder"]).optional(),
  relatedId: z.string().optional(),
  relatedLabel: z.string().optional(),
});

export type CreateEventTaskFormValues = z.infer<typeof createEventTaskSchema>;

function defaultValues(eventId: string | null): CreateEventTaskFormValues {
  return {
    eventId: eventId ?? "",
    scope: "event",
    projectId: undefined,
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
    checklist: [],
    assignees: [],
    relatedType: undefined,
    relatedId: undefined,
    relatedLabel: undefined,
  };
}

export interface UseCreateEventTaskBehaviorParams {
  eventId: string | null;
  onDone: () => void;
}

// eventId presente = form nasce com o evento travado (aba de tarefas dentro
// da edição de um evento). Ausente = usuário escolhe o evento no próprio
// form (fluxo cross-evento de EventTasksPage).
export function useCreateEventTaskBehavior({ eventId, onDone }: UseCreateEventTaskBehaviorParams) {
  const { success, error } = useRequestToast();

  const methods = useForm<CreateEventTaskFormValues>({
    resolver: zodResolver(createEventTaskSchema),
    mode: "onBlur",
    defaultValues: defaultValues(eventId),
  });

  const selectedEventId = methods.watch("eventId") || eventId || null;
  const scope = methods.watch("scope");
  const relatedType = methods.watch("relatedType");

  const myEventsQuery = useGetMyEvents({ limit: 100, enabled: !eventId });
  const eventOptions = useMemo(
    () =>
      (myEventsQuery.data?.pages.flatMap((p) => p.data) ?? []).map((e) => ({
        value: e.id,
        label: e.name,
      })),
    [myEventsQuery.data],
  );

  const projectsQuery = useListEventProjects({
    eventId: selectedEventId,
    limit: 100,
    enabled: scope === "project" && !!selectedEventId,
  });
  const projectOptions = useMemo(
    () => (projectsQuery.data?.data ?? []).map((p) => ({ value: p.id, label: p.name })),
    [projectsQuery.data],
  );

  const eventFormsQuery = useListEventForms({
    eventId: selectedEventId,
    limit: 100,
    enabled: relatedType === "form" && !!selectedEventId,
  });
  const formOptions = useMemo(
    () => (eventFormsQuery.data?.data ?? []).map((f) => ({ value: f.id, label: f.title })),
    [eventFormsQuery.data],
  );

  const templateFormsQuery = useListTemplateForms({
    limit: 100,
    enabled: relatedType === "form-builder",
  });
  const templateFormOptions = useMemo(
    () => (templateFormsQuery.data?.data ?? []).map((t) => ({ value: t.id, label: t.title })),
    [templateFormsQuery.data],
  );

  const createMutation = useCreateTask();

  const submit = async (values: CreateEventTaskFormValues) => {
    try {
      const assigneeIds = (values.assignees ?? []).map((a) => a.id);
      const related: TaskRelated | undefined =
        values.relatedType && values.relatedId
          ? { type: values.relatedType, id: values.relatedId, label: values.relatedLabel }
          : undefined;
      const base = {
        title: values.title.trim(),
        eventId: values.eventId,
        description: values.description?.trim() || undefined,
        priority: values.priority,
        dueDate: fromDateInputValue(values.dueDate ?? ""),
        assignees: assigneeIds.length > 0 ? assigneeIds : undefined,
        checklist: values.checklist,
        related,
      };

      if (values.scope === "project" && values.projectId) {
        await createMutation.mutateAsync({ ...base, scope: "project", projectId: values.projectId });
      } else {
        await createMutation.mutateAsync({ ...base, scope: "event" });
      }

      success(`${values.title.trim()} foi adicionada`, "Tarefa criada com sucesso");
      methods.reset(defaultValues(eventId));
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar a tarefa."));
    }
  };

  return {
    methods,
    submit,
    isSubmitting: createMutation.isPending,
    eventOptions,
    isLoadingEvents: myEventsQuery.isLoading,
    projectOptions,
    isLoadingProjects: projectsQuery.isLoading,
    isEventLocked: !!eventId,
    selectedEventId,
    formOptions,
    isLoadingForms: eventFormsQuery.isLoading,
    templateFormOptions,
    isLoadingTemplateForms: templateFormsQuery.isLoading,
  };
}

export default useCreateEventTaskBehavior;
