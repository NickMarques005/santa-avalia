// src/features/desktop/.../hooks/useEventCreationValidation.ts
import { useCallback } from "react";
import { UseFormReturn, FieldPath } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { validateEventPeriod } from "@/features/events/helpers/eventPeriodValidation";

export interface EventCreationValidationResult {
  isValid: boolean;
  // erros bloqueantes já setados via setError, prontos para focar/exibir
  blockingFieldPaths: FieldPath<CreateEventFormValues>[];
}

// Agrega validações de domínio que o Zod (zodResolver) não cobre — hoje
// apenas period, mas é o lugar certo para futuras checagens cruzadas entre
// seções (ex: conflito de datas entre period e projects, limites de membros
// por plano, etc). Roda DEPOIS do zodResolver já ter passado (chamado dentro
// do onValid do handleSubmit), então aqui assume-se que a forma dos dados
// já está correta — só validação semântica/negócio.
export function useEventCreationValidation(
  methods: UseFormReturn<CreateEventFormValues>,
) {
  const { setError, clearErrors } = methods;

  const validate = useCallback(
    (data: CreateEventFormValues): EventCreationValidationResult => {
      const blockingFieldPaths: FieldPath<CreateEventFormValues>[] = [];

      // limpa erros de validação de negócio de uma tentativa anterior —
      // erros de campo "normais" (formato, required) já são geridos pelo
      // próprio RHF/zodResolver a cada reavaliação, não precisam de clear manual
      clearErrors("period.slots" as FieldPath<CreateEventFormValues>);
      clearErrors("period.startDate" as FieldPath<CreateEventFormValues>);
      clearErrors("period.endDate" as FieldPath<CreateEventFormValues>);

      const periodIssues = validateEventPeriod(
        data.period?.slots ?? [],
        data.period?.startDate,
        data.period?.endDate,
      );

      // apenas "error" bloqueia submit — "warning" é informativo e já
      // aparece no ComputeSummary, não impede criar o evento
      const periodErrors = periodIssues.filter((i) => i.level === "error");

      if (periodErrors.length > 0) {
        // primeiro erro geral do período (sem slotIndex) aponta pro campo de
        // data; erros com slotIndex apontam pro campo de slots como grupo,
        // já que não há um Controller individual por slot registrado
        // separadamente para essa finalidade
        const firstError = periodErrors[0];
        const targetPath: FieldPath<CreateEventFormValues> =
          firstError.slotIndex !== undefined
            ? ("period.slots" as FieldPath<CreateEventFormValues>)
            : ("period.startDate" as FieldPath<CreateEventFormValues>);

        setError(targetPath, {
          type: "manual",
          message: firstError.message,
        });

        blockingFieldPaths.push(targetPath);
      }

      return {
        isValid: blockingFieldPaths.length === 0,
        blockingFieldPaths,
      };
    },
    [setError, clearErrors],
  );

  return { validate };
}