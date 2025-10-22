import { useCallback, useEffect, useMemo, useRef } from "react";
import { useWatch } from "react-hook-form";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { FiAlertTriangle } from "react-icons/fi";
import type { UseFormReturn } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

type UseCancelEventCreationBehaviorArgs = {
  methods: UseFormReturn<CreateEventFormValues>;
  initialValues: CreateEventFormValues;
  localMembersAdded?: { id: string }[];
  handleRemoveLocalMember?: (id: string) => void;
  resetForm?: () => void;
  onConfirmDiscard: () => void; // executa reset e fecha
  onCloseFallback?: () => void; // fechar sem confirmação (opcional)
};

const stableStringify = (v: any) => {
  // Serialização simples e estável suficiente para dados de formulário comuns.
  try {
    return JSON.stringify(v, Object.keys(v || {}).sort());
  } catch {
    // fallback simples
    return JSON.stringify(v);
  }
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
  const { openModal, closeModal, updateModal } = useModalManager();
  const modalIdRef = useRef<string | null>(null);

  // observa todos os valores do form (watch full object)
  const currentValues = useWatch({ control: methods.control });

  // compara deep (stringify simples). Se precisar de isEqual mais robusto, substitua.
  const formChanged = useMemo(() => {
    // Normaliza undefined/null -> "" para campos string se desejar; aqui deixamos direto.
    return stableStringify(currentValues) !== stableStringify(initialValues);
  }, [currentValues, initialValues]);

  const hasLocalMembers = useMemo(() => {
    return Array.isArray(localMembersAdded) && localMembersAdded.length > 0;
  }, [localMembersAdded]);

  const hasUnsavedChanges = useMemo(() => {
    return formChanged || hasLocalMembers;
  }, [formChanged, hasLocalMembers]);

  const performClose = useCallback(() => {
    try {
      // preferir resetForm se passado (garante mesma lógica do provider)
      if (typeof resetForm === "function") resetForm();
      else methods.reset();
      // limpar membros locais, se for o caso
      if (Array.isArray(localMembersAdded) && localMembersAdded.length > 0 && typeof handleRemoveLocalMember === "function") {
        localMembersAdded.forEach((m) => handleRemoveLocalMember(m.id));
      }
    } catch (e) {
      console.warn("performClose reset failed", e);
    }

    if (typeof onCloseFallback === "function") onCloseFallback();
  }, [methods, resetForm, localMembersAdded, handleRemoveLocalMember, onCloseFallback]);

  const openConfirmModal = useCallback(() => {
    if (modalIdRef.current) {
      updateModal(modalIdRef.current, {});
      return;
    }

    const id = openModal({
      type: "CONFIRM_DIALOG",
      props: {
        titleMessage: "Tem certeza que deseja sair?",
        description:
          "Você tem alterações não salvas. Se fechar agora, tudo será descartado e perderá suas informações para criar o evento.",
        cancelText: "Continuar criação",
        confirmText: "Sim, descartar",
        icon: <FiAlertTriangle />,
        iconColor: "#666",
        onCancel: () => {
          if (modalIdRef.current) {
            closeModal(modalIdRef.current);
            modalIdRef.current = null;
          }
        },
        onConfirm: () => {
          if (modalIdRef.current) {
            closeModal(modalIdRef.current);
            modalIdRef.current = null;
          }
          // callback que realiza o reset e fecha (fornecido pelo provider)
          onConfirmDiscard();
        },
      },
      options: {
        isBlocking: true,
        onClose: () => {
          modalIdRef.current = null;
        },
      },
    });

    modalIdRef.current = id;
  }, [openModal, closeModal, updateModal, onConfirmDiscard]);

  const handleRequestClose = useCallback(() => {
    if (hasUnsavedChanges) {
      openConfirmModal();
    } else {
      performClose();
    }
  }, [hasUnsavedChanges, openConfirmModal, performClose]);

  const handleExited = useCallback(() => {
    // optional: reset após animação
    try {
      if (typeof resetForm === "function") resetForm();
    } catch (err) {
      console.warn("resetForm erro:", err);
    }
  }, [resetForm]);

  useEffect(() => {
    return () => {
      if (modalIdRef.current) {
        try {
          closeModal(modalIdRef.current);
        } catch (e) {
          console.warn("cleanup closeModal falhou: ", e);
        }
        modalIdRef.current = null;
      }
    };
  }, [closeModal]);

  return {
    handleRequestClose,
    handleExited,
    hasUnsavedChanges,
    formChanged,
  };
};