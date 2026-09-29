import { useCallback } from "react";
import type { UseFormReturn } from "react-hook-form";
import { CreateEventFormValues } from "@/features/events/constants/createEventSchema";
import { useFormUnsavedChangesGuard } from "@/shared/hooks/confirmation/useFormUnsavedChangesGuard";

type UseCancelEventCreationBehaviorArgs = {
  methods: UseFormReturn<CreateEventFormValues>;
  initialValues: CreateEventFormValues;
  localMembersAdded?: { id: string }[];
  handleRemoveLocalMember?: (id: string) => void;
  resetForm?: () => void;
  onConfirmDiscard: () => void;
  onCloseFallback?: () => void;
};

export const useCancelEventCreationBehavior = ({
  methods,
  initialValues,
  localMembersAdded = [],
  handleRemoveLocalMember,
  resetForm,
  onConfirmDiscard,
  onCloseFallback,
}: UseCancelEventCreationBehaviorArgs) => {
  // cleanup de membros locais extraído para evitar duplicação
  const cleanupLocalMembers = useCallback(() => {
    if (
      localMembersAdded.length > 0 &&
      typeof handleRemoveLocalMember === "function"
    ) {
      localMembersAdded.forEach((m) => handleRemoveLocalMember(m.id));
    }
  }, [localMembersAdded, handleRemoveLocalMember]);

  const performClose = useCallback(() => {
    try {
      if (typeof resetForm === "function") resetForm();
      else methods.reset();
      cleanupLocalMembers();
    } catch (e) {
      console.warn("[useCancelEventCreationBehavior] performClose falhou:", e);
    }
    onCloseFallback?.();
  }, [methods, resetForm, cleanupLocalMembers, onCloseFallback]);

  const { requestClose: handleRequestClose, hasUnsavedChanges, formChanged } =
    useFormUnsavedChangesGuard({
      control: methods.control,
      initialValues,
      extraDirty: localMembersAdded.length > 0,
      onConfirmDiscard,
      onCloseFallback: performClose,
      description:
        "Você tem alterações não salvas. Se fechar agora, tudo será descartado e perderá suas informações para criar o evento.",
      cancelText: "Continuar criação",
    });

  const handleExited = useCallback(() => {
    try {
      if (typeof resetForm === "function") resetForm();
    } catch (err) {
      console.warn(
        "[useCancelEventCreationBehavior] handleExited falhou:",
        err,
      );
    }
  }, [resetForm]);

  return {
    handleRequestClose,
    handleExited,
    hasUnsavedChanges,
    formChanged,
  };
};
