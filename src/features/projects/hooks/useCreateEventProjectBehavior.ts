import { useCallback, useMemo } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventProject } from "@/features/projects/services/useCreateEventProject.api";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import { useFormUnsavedChangesGuard } from "@/shared/hooks/confirmation/useFormUnsavedChangesGuard";
import {
  projectBasicFieldsSchema,
  DEFAULT_PROJECT_BASIC_FIELDS,
} from "@/features/projects/constants/projectFieldsSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

const createProjectSchema = projectBasicFieldsSchema.extend({
  disciplineIds: z.array(z.string()).optional(),
});

export type CreateProjectFormValues = z.infer<typeof createProjectSchema>;

const DEFAULT_CREATE_PROJECT_VALUES: CreateProjectFormValues = {
  ...DEFAULT_PROJECT_BASIC_FIELDS,
  disciplineIds: [],
};

export interface UseCreateEventProjectBehaviorParams {
  eventId: string | null;
  // evento já publicado: o projeto novo nasce como rascunho e só entra na avaliação quando for publicado
  isEventPublished?: boolean;
  // fecha o painel (chamado após criar com sucesso, ou ao descartar)
  onClose: () => void;
}

// Criação de projeto novo — sem tabs (projeto não tem "a partir de
// template").
export function useCreateEventProjectBehavior({
  eventId,
  isEventPublished = false,
  onClose,
}: UseCreateEventProjectBehaviorParams) {
  const { success, error } = useRequestToast();

  const methods = useForm<CreateProjectFormValues>({
    resolver: zodResolver(createProjectSchema),
    mode: "onBlur",
    defaultValues: DEFAULT_CREATE_PROJECT_VALUES,
  });

  const disciplinesQuery = useListEventDisciplines({ eventId, limit: 200 });
  const disciplines = useMemo(() => disciplinesQuery.data?.data ?? [], [disciplinesQuery.data]);

  const createMutation = useCreateEventProject();

  // reseta o form e fecha o painel — usado tanto após criar com sucesso
  // quanto ao confirmar o descarte das alterações
  const performClose = useCallback(() => {
    methods.reset(DEFAULT_CREATE_PROJECT_VALUES);
    onClose();
  }, [methods, onClose]);

  // centraliza a detecção de alterações não salvas e a confirmação de saída
  const { requestClose, hasUnsavedChanges } = useFormUnsavedChangesGuard({
    control: methods.control,
    initialValues: DEFAULT_CREATE_PROJECT_VALUES,
    onConfirmDiscard: performClose,
    onCloseFallback: performClose,
    description:
      "Você tem alterações não salvas neste projeto. Se fechar agora, tudo será descartado.",
    cancelText: "Continuar criação",
  });

  const submit = async (values: CreateProjectFormValues) => {
    if (!eventId) return;
    try {
      await createMutation.mutateAsync({
        eventId,
        payload: {
          name: values.name.trim(),
          description: values.description?.trim() || undefined,
          avatarUrl: values.avatarUrl ?? undefined,
          image: values.image,
          groupMembers: values.groupMembers,
          disciplineIds: values.disciplineIds?.length ? values.disciplineIds : undefined,
        },
      });
      success(
        isEventPublished
          ? `O projeto ${values.name.trim()} foi adicionado como rascunho. Vincule formulários e publique-o para que seja avaliado.`
          : `O projeto ${values.name.trim()} foi adicionado ao evento`,
        "Projeto criado com sucesso",
      );
      performClose();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar o projeto."));
    }
  };

  // Validação (ex: "adicione ao menos um membro") não tem UI de erro
  // própria em nenhum lugar do form — sem isto o clique em "Criar projeto"
  // fica em silêncio quando o form é inválido.
  const onInvalid = () => {
    const firstError = Object.values(methods.formState.errors)[0] as
      | { message?: string }
      | undefined;
    error(firstError?.message || "Verifique os campos obrigatórios antes de continuar.");
  };

  return {
    methods,
    submit,
    onInvalid,
    isSubmitting: createMutation.isPending,
    disciplines,
    isLoadingDisciplines: disciplinesQuery.isLoading,
    requestClose,
    hasUnsavedChanges,
  };
}

export default useCreateEventProjectBehavior;
