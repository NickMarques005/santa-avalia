import { useMemo, useState } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import {
  useCreateManyEventDisciplines,
  type CreateManyEventDisciplinesResult,
} from "@/features/disciplines/services/useCreateManyEventDisciplines.api";
import type { CreateEventDisciplineDto } from "@/features/disciplines/services/useCreateEventDiscipline.api";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import {
  createEventDisciplinesBatchSchema,
  CreateEventDisciplinesBatchValues,
  DisciplineDraft,
  makeBlankDisciplineDraft,
} from "../constants/disciplineDraftSchema";

/** Outro dono das disciplinas (ex.: apresentação) — sem isso, o lote vai para o evento `eventId`. */
export interface DisciplineDraftsTarget {
  createMany: (items: CreateEventDisciplineDto[]) => Promise<CreateManyEventDisciplinesResult | undefined>;
  isSubmitting: boolean;
  /** Complemento do toast: "ao evento", "à apresentação". */
  contextLabel: string;
}

export interface UseDisciplineDraftsBehaviorParams {
  eventId: string | null;
  onDone: () => void;
  target?: DisciplineDraftsTarget;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

// Estado compartilhado de "rascunhos de disciplina" num único react-hook-form
// (field array) — usado tanto pela criação em lote (CreateEventDisciplineFloatingPanel)
// quanto pela adição a partir de templates (AddDisciplineTemplatesFloatingPanel).
// Permite adicionar rascunhos por nome avulso (quick add) ou a partir de
// templates selecionados, e envia tudo de uma vez pra useCreateManyEventDisciplines.
export function useDisciplineDraftsBehavior({ eventId, onDone, target }: UseDisciplineDraftsBehaviorParams) {
  const { success, error } = useRequestToast();
  const createManyMutation = useCreateManyEventDisciplines();

  const methods = useForm<CreateEventDisciplinesBatchValues>({
    resolver: zodResolver(createEventDisciplinesBatchSchema),
    mode: "onChange",
    defaultValues: { disciplines: [] },
  });
  const { control } = methods;
  const { fields, append, remove, update } = useFieldArray({ control, name: "disciplines" });

  // `fields` do useFieldArray só muda em operações estruturais (append/
  // remove/...) — não reflete o que o usuário está digitando agora nos
  // campos. Mescla com useWatch pra lista mestre (nome/avatar/inválido)
  // acompanhar em tempo real o que está sendo configurado no detalhe.
  const watchedDisciplines = useWatch({ control, name: "disciplines" });
  const liveFields = useMemo(
    () => fields.map((f, i) => ({ ...f, ...(watchedDisciplines ?? [])[i] })),
    [fields, watchedDisciplines],
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [stagedNames, setStagedNames] = useState<string[]>([]);

  const existingLower = useMemo(
    () => new Set(liveFields.map((f) => (f.name || "").toLowerCase())),
    [liveFields],
  );

  const addStagedName = (raw: string) => {
    const t = raw.trim();
    if (!t) return;
    if (stagedNames.some((s) => s.toLowerCase() === t.toLowerCase())) return;
    setStagedNames((s) => [...s, t]);
  };

  const removeStagedName = (idx: number) => setStagedNames((s) => s.filter((_, i) => i !== idx));

  const commitStagedNames = () => {
    const toAdd = stagedNames.filter((n) => !existingLower.has(n.toLowerCase()));
    toAdd.forEach((n) => {
      const id = generateFakeId();
      append(makeBlankDisciplineDraft(n, { id }));
    });
    setStagedNames([]);
  };

  const addTemplates = (templates: TemplateDiscipline[]) => {
    templates.forEach((tpl) => {
      if (existingLower.has(tpl.name.toLowerCase())) return;
      const id = generateFakeId();
      const description = tpl.description ?? "";
      const academicResponsibles = tpl.academicResponsibles ?? [];
      const avatarUrl = tpl.avatarUrl;
      append(
        makeBlankDisciplineDraft(tpl.name, {
          id,
          description,
          academicResponsibles,
          avatarUrl,
          image: tpl.image ?? null,
          templateId: tpl.id,
          // guarda os valores originais do template — permite saber depois
          // se o rascunho ainda "é o template" ou já foi editado (ver
          // disciplineDraftMatchesTemplate, usado pelo card pra
          // mostrar/esconder o badge de cubo).
          templateSnapshot: {
            name: tpl.name,
            description,
            avatarUrl,
            academicResponsibles,
          },
        }),
      );
    });
  };

  // `fields` (do useFieldArray) tem seu próprio `.id` interno gerado pela lib
  // (sempre um uuid novo, mesmo que o dado já tenha um `id`) — não é o id de
  // negócio do rascunho. Por isso comparações com `selectedId`/`id` (que vêm
  // de `liveFields`, já mesclado com os valores reais do form) precisam usar
  // `liveFields`, não `fields`.
  const removeDraft = (id: string) => {
    const idx = liveFields.findIndex((f) => f.id === id);
    if (idx < 0) return;
    remove(idx);
    if (selectedId === id) setSelectedId(null);
  };

  const selectedIndex = liveFields.findIndex((f) => f.id === selectedId);
  const selectedDraft = selectedIndex >= 0 ? liveFields[selectedIndex] : null;

  // Confirma os valores editados localmente no EditDisciplinePanelSidebar de
  // volta pro rascunho mestre — só chamado quando o usuário clica em
  // "Concluído" (ver EditDisciplinePanelSidebar); fechar sem confirmar
  // simplesmente descarta o form local, sem tocar aqui.
  const commitDraft = (id: string, values: DisciplineDraft) => {
    const idx = liveFields.findIndex((f) => f.id === id);
    if (idx < 0) return;
    update(idx, { ...values, id });
  };

  const invalidIds = useMemo(() => {
    const map: Record<string, boolean> = {};
    liveFields.forEach((f) => {
      if (!f.name || !f.name.trim()) map[f.id] = true;
    });
    return map;
  }, [liveFields]);

  const submitAll = async (values: CreateEventDisciplinesBatchValues) => {
    if ((!eventId && !target) || values.disciplines.length === 0) return;

    // O rascunho aceita null em avatarUrl/academicResponsibles.* (espelhando o
    // que o backend persiste — ver disciplineDraftSchema) mas o payload de
    // criação só aceita string | undefined — normaliza null -> undefined
    // aqui, na borda de saída, em vez de afrouxar o DTO.
    const items = values.disciplines.map((d) => ({
      name: d.name.trim(),
      description: d.description?.trim() || undefined,
      academicResponsibles: d.academicResponsibles.map((r) => ({
        id: r.id ?? undefined,
        name: r.name,
        avatarUrl: r.avatarUrl ?? undefined,
        username: r.username ?? undefined,
      })),
      avatarUrl: d.avatarUrl ?? undefined,
      image: d.image,
      templateId: d.templateId,
    }));

    try {
      const result = target
        ? await target.createMany(items)
        : (await createManyMutation.mutateAsync({ eventId: eventId!, items })).data;
      if (!result) return;
      const contextLabel = target?.contextLabel ?? "ao evento";

      if (result.failed.length === 0) {
        success(
          result.created.length === 1
            ? `A disciplina ${result.created[0].name} foi adicionada ${contextLabel}`
            : `${result.created.length} disciplinas foram adicionadas ${contextLabel}`,
          result.created.length === 1 ? "Disciplina criada com sucesso" : "Disciplinas criadas com sucesso",
        );
        onDone();
        return;
      }

      // Sucesso parcial: remove do form só os rascunhos que foram criados —
      // usa remove(indices[]) de uma vez (não em loop) pra não desalinhar os
      // índices a cada remoção. Os que falharam ficam no painel pro usuário
      // corrigir (ex: nome duplicado) e reenviar.
      const createdNamesLower = new Set(result.created.map((d) => d.name.toLowerCase()));
      const currentDrafts = methods.getValues("disciplines");
      const indexesToRemove = currentDrafts
        .map((d, idx) => (createdNamesLower.has(d.name.trim().toLowerCase()) ? idx : -1))
        .filter((idx) => idx !== -1);
      if (indexesToRemove.length > 0) remove(indexesToRemove);

      error(
        `${result.created.length} criada(s), ${result.failed.length} falharam: ${result.failed
          .map((f) => f.name)
          .join(", ")}`,
      );
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível criar as disciplinas."));
    }
  };

  return {
    methods,
    fields: liveFields,
    selectedId,
    setSelectedId,
    selectedIndex,
    selectedDraft,
    stagedNames,
    addStagedName,
    removeStagedName,
    commitStagedNames,
    addTemplates,
    removeDraft,
    commitDraft,
    invalidIds,
    isSubmitting: target ? target.isSubmitting : createManyMutation.isPending,
    submitAll,
  };
}

export default useDisciplineDraftsBehavior;
