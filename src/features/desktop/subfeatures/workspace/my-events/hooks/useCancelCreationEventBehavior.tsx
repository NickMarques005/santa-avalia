import { useCallback, useEffect, useMemo, useRef } from "react";
import { useWatch } from "react-hook-form";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import { FiAlertTriangle } from "react-icons/fi";
import type { UseFormReturn } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";
import { safeStringify } from "@/shared/utils/serialization/safeStringify";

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
  const { openModal, closeModal, updateModal } = useModalManager(); // contexto de modais para abrir o modal de confirmação
  const modalIdRef = useRef<string | null>(null); // ref para armazenar o ID do modal aberto, permitindo fechá-lo programaticamente

  const currentValues = useWatch({ control: methods.control });

  // safeStringify com chaves ordenadas garante comparação estável
  // independente da ordem em que o RHF retorna os campos
  const initialSnapshot = useMemo(
    () => safeStringify(initialValues),
    // snapshot fixo — calculado uma única vez na montagem
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const formChanged = useMemo(
    () => safeStringify(currentValues) !== initialSnapshot,
    [currentValues, initialSnapshot],
  );

  // Verifica se há mudanças não salvas comparando o snapshot inicial com os valores atuais do formulário
  const hasUnsavedChanges = formChanged;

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

  const closeConfirmModal = useCallback(() => {
    if (modalIdRef.current) {
      closeModal(modalIdRef.current);
      modalIdRef.current = null;
    }
  }, [closeModal]);

  const openConfirmModal = useCallback(() => {
    // se já existe modal aberto, apenas traz para foco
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
        onCancel: closeConfirmModal,
        onConfirm: () => {
          closeConfirmModal();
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
  }, [openModal, closeConfirmModal, updateModal, onConfirmDiscard]);

  const handleRequestClose = useCallback(() => {
    if (hasUnsavedChanges) {
      openConfirmModal();
    } else {
      performClose();
    }
  }, [hasUnsavedChanges, openConfirmModal, performClose]);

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

  // garante que o modal de confirmação fecha se o hook for desmontado
  useEffect(() => {
    return () => {
      if (modalIdRef.current) {
        try {
          closeModal(modalIdRef.current);
        } catch (e) {
          console.warn(
            "[useCancelEventCreationBehavior] cleanup closeModal falhou:",
            e,
          );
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
