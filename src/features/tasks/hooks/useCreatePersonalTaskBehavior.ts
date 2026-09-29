import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateTask } from "@/features/tasks/services/useCreateTask.api";
import { fromDateInputValue } from "@/features/tasks/helpers/taskDueDateInput.helpers";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

const checklistItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  done: z.boolean(),
});

const createPersonalTaskSchema = z.object({
  title: z.string().min(1, "Informe um título").max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(["low", "medium", "high", "critical"]).optional(),
  dueDate: z.string().optional(),
  checklist: z.array(checklistItemSchema).optional(),
});

export type CreatePersonalTaskFormValues = z.infer<typeof createPersonalTaskSchema>;

const DEFAULT_VALUES: CreatePersonalTaskFormValues = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
  checklist: [],
};

export interface UseCreatePersonalTaskBehaviorParams {
  onDone: () => void;
}

export function useCreatePersonalTaskBehavior({ onDone }: UseCreatePersonalTaskBehaviorParams) {
  const { success, error } = useRequestToast();

  const methods = useForm<CreatePersonalTaskFormValues>({
    resolver: zodResolver(createPersonalTaskSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_VALUES,
  });

  const createMutation = useCreateTask();

  const submit = async (values: CreatePersonalTaskFormValues) => {
    try {
      await createMutation.mutateAsync({
        title: values.title.trim(),
        scope: "personal",
        description: values.description?.trim() || undefined,
        priority: values.priority,
        dueDate: fromDateInputValue(values.dueDate ?? ""),
        checklist: values.checklist,
      });
      success(`${values.title.trim()} foi adicionada às suas tarefas`, "Tarefa criada com sucesso");
      methods.reset(DEFAULT_VALUES);
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar a tarefa."));
    }
  };

  return {
    methods,
    submit,
    isSubmitting: createMutation.isPending,
  };
}

export default useCreatePersonalTaskBehavior;
