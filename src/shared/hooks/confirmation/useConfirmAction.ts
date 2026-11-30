// src/shared/hooks/confirmation/useConfirmAction.ts
import { useCallback, useRef, useState } from "react";
import { IconType } from "react-icons";

export interface ConfirmActionOptions {
  title?: string;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  // Texto exibido no botão de confirmar durante a execução — só aparece
  // quando `showLoadingText` é true. Default: spinner (BaseLoader).
  loadingText?: string;
  showLoadingText?: boolean;
  icon?: IconType;
  iconSize?: number;
  // Substitui o círculo de ícone padrão por um conteúdo customizado (ex:
  // imagem do evento com fallback). Quando presente, `icon`/`iconSize`/
  // `danger` deixam de afetar essa área — ver ConfirmationFloatingPanel.
  visual?: React.ReactNode;
  // Mantém o painel de confirmação aberto (com loading) durante a execução
  // da ação, em vez de fechar imediatamente ao confirmar. Default false.
  keepOpenWhileRunning?: boolean;
  // Exige digitar `validationValue` (ex: nome do evento) para habilitar a
  // confirmação — mesmo padrão do GitHub ao excluir um repositório.
  requireValidation?: boolean;
  validationValue?: string;
  validationInputTitle?: string;
  validationInputPlaceholder?: string;
  validationErrorMessage?: string;
  // Checkbox de ciência obrigatório antes de confirmar (ação que apaga dados).
  acknowledgementLabel?: string;
}

interface PendingConfirmation {
  options: ConfirmActionOptions;
}

// Hook genérico para exigir confirmação antes de executar uma ação. Por
// padrão o painel fecha assim que o usuário confirma, e o feedback de
// progresso fica a cargo da UI que fica visível depois (ex: botão de trás).
// Passando keepOpenWhileRunning, o painel permanece aberto com isLoading
// ativo até a ação terminar — útil quando não há outro botão visível para
// mostrar o progresso.
export function useConfirmAction() {
  const [pending, setPending] = useState<PendingConfirmation | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const resolverRef = useRef<((confirmed: boolean) => void) | null>(null);

  const requestConfirmation = useCallback(
    (options: ConfirmActionOptions): Promise<boolean> => {
      return new Promise((resolve) => {
        resolverRef.current = resolve;
        setPending({ options });
      });
    },
    [],
  );

  const handleClose = useCallback(() => {
    resolverRef.current?.(false);
    resolverRef.current = null;
    setPending(null);
  }, []);

  // Sempre resolve a promise pendente; só fecha o painel aqui quando a
  // opção não pede para mantê-lo aberto durante a execução da ação.
  const handleConfirm = useCallback(() => {
    const keepOpen = pending?.options.keepOpenWhileRunning ?? false;
    resolverRef.current?.(true);
    resolverRef.current = null;
    if (!keepOpen) {
      setPending(null);
    }
  }, [pending]);

  // Pede confirmação e, se aceita, executa a ação. Quando
  // keepOpenWhileRunning é true, isRunning fica ativo durante a execução e
  // o painel só fecha ao final (sucesso ou erro).
  const confirmAndRun = useCallback(
    async <T,>(
      action: () => Promise<T> | T,
      options: ConfirmActionOptions,
    ): Promise<T | undefined> => {
      const confirmed = await requestConfirmation(options);
      if (!confirmed) return undefined;

      if (!options.keepOpenWhileRunning) {
        return await action();
      }

      setIsRunning(true);
      try {
        return await action();
      } finally {
        setIsRunning(false);
        setPending(null);
      }
    },
    [requestConfirmation],
  );

  return {
    confirmAndRun,
    confirmationProps: {
      isOpen: pending !== null,
      onClose: handleClose,
      onConfirm: handleConfirm,
      isLoading: isRunning,
      title: pending?.options.title,
      description: pending?.options.description,
      confirmText: pending?.options.confirmText,
      cancelText: pending?.options.cancelText,
      danger: pending?.options.danger,
      loadingText: pending?.options.loadingText,
      showLoadingText: pending?.options.showLoadingText,
      icon: pending?.options.icon,
      iconSize: pending?.options.iconSize,
      visual: pending?.options.visual,
      requireValidation: pending?.options.requireValidation,
      validationValue: pending?.options.validationValue,
      validationInputTitle: pending?.options.validationInputTitle,
      validationInputPlaceholder: pending?.options.validationInputPlaceholder,
      validationErrorMessage: pending?.options.validationErrorMessage,
      acknowledgementLabel: pending?.options.acknowledgementLabel,
    },
  };
}