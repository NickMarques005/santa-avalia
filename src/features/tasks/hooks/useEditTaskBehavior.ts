import { useMemo } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateTask } from "@/features/tasks/services/useUpdateTask.api";
import { useUpdateTaskStatus } from "@/features/tasks/services/useUpdateTaskStatus.api";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import { useListTemplateForms } from "@/features/templates/services/form/useListTemplateForms.api";
import { toDateInputValue, fromDateInputValue } from "@/features/tasks/helpers/taskDueDateInput.helpers";
import type { AssignedTaskUser, ManualTask, ManualTaskStatus, TaskRelated } from "@/features/tasks/types/task.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

const checklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  done: z.boolean(),
});

const editTaskSchema = z.object({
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

export type EditTaskFormValues = z.infer<typeof editTaskSchema>;

function toFormValues(task: ManualTask): EditTaskFormValues {
  const relatedType =
    task.related?.type === "form" || task.related?.type === "form-builder"
      ? task.related.type
      : undefined;

  return {
    title: task.title,
    description: task.description ?? "",
    priority: task.priority,
    dueDate: toDateInputValue(task.dueDate),
    checklist: task.checklist ?? [],
    assignees: task.assignees ?? [],
    relatedType,
    relatedId: relatedType ? task.related?.id : undefined,
    relatedLabel: relatedType ? task.related?.label : undefined,
  };
}

export interface UseEditTaskBehaviorParams {
  task: ManualTask;
  onDone: () => void;
}

export function useEditTaskBehavior({ task, onDone }: UseEditTaskBehaviorParams) {
  const { success, error } = useRequestToast();

  const methods = useForm<EditTaskFormValues>({
    resolver: zodResolver(editTaskSchema),
    mode: "onBlur",
    defaultValues: toFormValues(task),
  });

  const relatedType = methods.watch("relatedType");

  const eventFormsQuery = useListEventForms({
    eventId: task.eventId ?? null,
    limit: 100,
    enabled: relatedType === "form" && !!task.eventId,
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

  const updateMutation = useUpdateTask();
  const statusMutation = useUpdateTaskStatus();

  const submit = async (values: EditTaskFormValues) => {
    try {
      const related: TaskRelated | null =
        values.relatedType && values.relatedId
          ? { type: values.relatedType, id: values.relatedId, label: values.relatedLabel }
          : null;

      await updateMutation.mutateAsync({
        taskId: task.id,
        scope: task.scope,
        payload: {
          title: values.title.trim(),
          description: values.description?.trim() || undefined,
          priority: values.priority,
          dueDate: fromDateInputValue(values.dueDate ?? ""),
          assignees: values.assignees?.map((a) => a.id),
          checklist: values.checklist,
          related,
        },
      });
      success(`As alterações em ${values.title.trim()} foram salvas`, "Tarefa atualizada com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar a tarefa."));
    }
  };

  const changeStatus = async (status: ManualTaskStatus) => {
    try {
      await statusMutation.mutateAsync({ taskId: task.id, scope: task.scope, status });
      success(`${task.title} foi atualizada`, "Status da tarefa atualizado");
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar o status."));
    }
  };

  return {
    methods,
    submit,
    isSubmitting: updateMutation.isPending,
    changeStatus,
    isChangingStatus: statusMutation.isPending,
    formOptions,
    isLoadingForms: eventFormsQuery.isLoading,
    templateFormOptions,
    isLoadingTemplateForms: templateFormsQuery.isLoading,
  };
}

export default useEditTaskBehavior;
