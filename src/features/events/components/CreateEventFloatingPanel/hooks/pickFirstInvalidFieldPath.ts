// src/features/desktop/.../hooks/pickFirstInvalidFieldPath.ts
import { FieldErrors, FieldPath } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

// Ordem de prioridade — hoje só "name" é required de fato, mas a lista já
// fica pronta para crescer conforme mais campos ganharem validação
// bloqueante (period.*, disciplines, etc). Adicionar o prefixo aqui na
// ordem desejada de foco quando isso acontecer.
const FIELD_PRIORITY_PREFIXES = ["name", "period", "root"];

export function pickFirstInvalidFieldPath(
  errors: FieldErrors<CreateEventFormValues>,
): FieldPath<CreateEventFormValues> | undefined {
  const errorPaths = Object.keys(errors);
  if (errorPaths.length === 0) return undefined;

  for (const prefix of FIELD_PRIORITY_PREFIXES) {
    const match = errorPaths.find(
      (p) => p === prefix || p.startsWith(`${prefix}.`),
    );
    if (match) return match as FieldPath<CreateEventFormValues>;
  }

  return errorPaths[0] as FieldPath<CreateEventFormValues>;
}