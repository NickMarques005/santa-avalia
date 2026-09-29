import { useMemo } from "react";
import { useWatch, type Control, type FieldValues } from "react-hook-form";
import { safeStringify } from "@/shared/utils/serialization/safeStringify";
import {
  useUnsavedChangesGuard,
  UnsavedChangesGuardOptions,
} from "./useUnsavedChangesGuard";

export interface UseFormUnsavedChangesGuardArgs<T extends FieldValues>
  extends Omit<
    UnsavedChangesGuardOptions,
    "hasUnsavedChanges" | "onConfirmDiscard" | "onCloseFallback"
  > {
  control: Control<T>;
  // snapshot dos valores iniciais do form — deve ser um objeto estável
  // (calculado uma única vez), para a comparação funcionar corretamente
  initialValues: T;
  // considera o form "sujo" independente do diff de valores (ex: itens
  // adicionados localmente fora do RHF, como membros ainda não persistidos)
  extraDirty?: boolean;
  onConfirmDiscard: () => void;
  onCloseFallback?: () => void;
}

// Variante de useUnsavedChangesGuard para formulários react-hook-form:
// calcula hasUnsavedChanges comparando um snapshot serializado dos valores
// atuais com os valores iniciais (chaves ordenadas para comparação estável).
export function useFormUnsavedChangesGuard<T extends FieldValues>({
  control,
  initialValues,
  extraDirty = false,
  onConfirmDiscard,
  onCloseFallback,
  ...modalOptions
}: UseFormUnsavedChangesGuardArgs<T>) {
  const currentValues = useWatch({ control });

  const initialSnapshot = useMemo(
    () => safeStringify(initialValues),
    // snapshot fixo — calculado uma única vez, a partir do valor inicial
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const formChanged = useMemo(
    () => safeStringify(currentValues) !== initialSnapshot,
    [currentValues, initialSnapshot],
  );

  const hasUnsavedChanges = formChanged || extraDirty;

  const guard = useUnsavedChangesGuard({
    hasUnsavedChanges,
    onConfirmDiscard,
    onCloseFallback,
    ...modalOptions,
  });

  return { ...guard, hasUnsavedChanges, formChanged };
}
