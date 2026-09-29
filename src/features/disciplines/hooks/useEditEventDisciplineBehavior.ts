import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateEventDiscipline } from "@/features/disciplines/services/useUpdateEventDiscipline.api";
import type { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";
import {
  editDisciplineFormSchema,
  EditDisciplineFormValues,
} from "../constants/disciplineDraftSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditEventDisciplineBehaviorParams {
  eventId: string | null;
  discipline: EditDisciplineItem;
  onDone: () => void;
}

// Edição de 1 disciplina já existente no evento. Criação de novas
// disciplinas (1 ou várias) usa useDisciplineDraftsBehavior.
export function useEditEventDisciplineBehavior({
  eventId,
  discipline,
  onDone,
}: UseEditEventDisciplineBehaviorParams) {
  const { success, error } = useRequestToast();
  const updateMutation = useUpdateEventDiscipline();

  const buildDefaultValues = (d: EditDisciplineItem): EditDisciplineFormValues => ({
    id: d.id,
    name: d.name,
    description: d.description ?? "",
    academicResponsibles: d.academicResponsibles ?? [],
    // API devolve null (não undefined) quando não há avatar — o schema do
    // form só aceita string|undefined, então null aqui falhava a validação
    // silenciosamente (sem input/erro visível pra avatarUrl) e o submit
    // nunca disparava: "Salvar" parecia não fazer nada.
    avatarUrl: d.avatarUrl ?? undefined,
    image: d.image ?? null,
  });

  const methods = useForm<EditDisciplineFormValues>({
    resolver: zodResolver(editDisciplineFormSchema),
    mode: "onBlur",
    defaultValues: buildDefaultValues(discipline),
  });

  // Reseta o form se os dados da MESMA disciplina forem atualizados enquanto
  // o painel está aberto (ex: refetch em background) — defaultValues do
  // useForm só é aplicado na montagem; sem isso o form ficaria mostrando
  // valores stale mesmo com dado novo disponível.
  useEffect(() => {
    methods.reset(buildDefaultValues(discipline));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [discipline.id, discipline.updatedAt]);

  const submit = async (values: EditDisciplineFormValues) => {
    if (!eventId) return;
    try {
      await updateMutation.mutateAsync({
        eventId,
        disciplineId: discipline.id,
        payload: {
          name: values.name.trim(),
          description: values.description?.trim() || undefined,
          // normaliza null -> undefined na saída (o form aceita null pra
          // espelhar o que o backend persiste, ver disciplineDraftSchema).
          academicResponsibles: values.academicResponsibles.map((r) => ({
            id: r.id ?? undefined,
            name: r.name,
            avatarUrl: r.avatarUrl ?? undefined,
            username: r.username ?? undefined,
          })),
          avatarUrl: values.avatarUrl ?? undefined,
          image: values.image,
        },
      });
      success(`As alterações em ${values.name.trim()} foram salvas`, "Disciplina atualizada com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar a disciplina."));
    }
  };

  return {
    methods,
    isSubmitting: updateMutation.isPending,
    submit,
  };
}

export default useEditEventDisciplineBehavior;
