import React, { useEffect, useState } from "react";
import { LuX, LuLink, LuCopy, LuRefreshCw, LuTrash2 } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useCreateFormViewLink } from "@/features/form/services/useCreateFormViewLink.api";
import { useRegenerateFormViewLink } from "@/features/form/services/useRegenerateFormViewLink.api";
import { useRevokeFormViewLink } from "@/features/form/services/useRevokeFormViewLink.api";
import { CompleteFormBuilderPaths } from "@/shared/constants/paths/app/form-builder/formBuilderPaths";
import styles from "./ShareFormViewLinkFloatingPanel.module.scss";
import { ShareFormViewLinkFloatingPanelProps } from "./types";

function buildViewLinkUrl(viewToken: string): string {
  return `${window.location.origin}${CompleteFormBuilderPaths.VIEW_BY_TOKEN}/${viewToken}`;
}

const ShareFormViewLinkFloatingPanel: React.FC<ShareFormViewLinkFloatingPanelProps> = ({
  isOpen,
  onClose,
  formId,
}) => {
  const { success, error } = useRequestToast();
  const { show: showInfo } = useInfoToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const [viewToken, setViewToken] = useState<string | null>(null);

  const createLink = useCreateFormViewLink();
  const regenerateLink = useRegenerateFormViewLink();
  const revokeLink = useRevokeFormViewLink();

  useEffect(() => {
    if (!isOpen || !formId) return;
    createLink.mutate(formId, {
      onSuccess: (res) => setViewToken(res.viewToken),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, formId]);

  useEffect(() => {
    if (!isOpen) setViewToken(null);
  }, [isOpen]);

  const handleCopy = async () => {
    if (!viewToken) return;
    try {
      await navigator.clipboard.writeText(buildViewLinkUrl(viewToken));
      showInfo("Link copiado.");
    } catch {
      error("Não foi possível copiar o link.");
    }
  };

  const handleRegenerate = () => {
    if (!formId) return;

    confirmAndRun(
      () =>
        new Promise<void>((resolve) => {
          regenerateLink.mutate(formId, {
            onSuccess: (res) => {
              setViewToken(res.viewToken);
              success("O link anterior foi invalidado", "Novo link gerado com sucesso");
              resolve();
            },
            onError: () => {
              error("Não foi possível gerar um novo link.");
              resolve();
            },
          });
        }),
      {
        title: "Gerar novo link?",
        description:
          "Isso vai invalidar o link atual imediatamente — quem tiver o link antigo perde o acesso.",
        confirmText: "Gerar novo link",
        cancelText: "Cancelar",
        icon: LuRefreshCw,
        keepOpenWhileRunning: true,
      },
    );
  };

  const handleRevoke = () => {
    if (!formId) return;

    confirmAndRun(
      () =>
        new Promise<void>((resolve) => {
          revokeLink.mutate(formId, {
            onSuccess: () => {
              setViewToken(null);
              success("Quem tiver o link antigo perde o acesso", "Link desativado com sucesso");
              onClose();
              resolve();
            },
            onError: () => {
              error("Não foi possível desativar o link.");
              resolve();
            },
          });
        }),
      {
        title: "Desativar link?",
        description:
          "Isso impede qualquer acesso por ele até você gerar um novo.",
        confirmText: "Desativar link",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
        keepOpenWhileRunning: true,
      },
    );
  };

  const isLoading = createLink.isPending || createLink.isIdle;
  const isBusy = regenerateLink.isPending || revokeLink.isPending;
  // `createLink` pode terminar com sucesso mas sem `viewToken` (resposta
  // inesperada do servidor, ex. shape diferente do contrato) — sem esse
  // fallback o painel não cai nem no estado de erro nem no de sucesso e
  // renderiza em branco
  const hasUnexpectedEmptyResponse =
    !isLoading && createLink.isSuccess && !viewToken;

  return (
    <>
      <BaseFloatingPanel
        isOpen={isOpen}
        onClose={onClose}
        size="sm"
        maxHeight="60vh"
        className={styles.customPanel}
        contentClassName={styles.customPanelContent}
      >
        <div className={styles.container}>
          <header className={styles.header}>
            <div className={styles.titleContainer}>
              <h2 className={styles.title}>Link de Visualização</h2>
              <p className={styles.subtitle}>
                Quem tiver o link pode ver a estrutura do formulário (somente
                leitura, precisa estar logado) — não cria vínculo de
                colaborador.
              </p>
            </div>
            <IconToggleButton
              icon={LuX}
              iconSize={20}
              ariaLabel="Fechar"
              onClick={onClose}
              variant="glass"
              radius="circle"
            />
          </header>

          <div className={styles.content}>
            {isLoading && (
              <div className={styles.loadingState}>
                <BaseLoaderBox
                  showLabel
                  label="Gerando link"
                  color="#dc2626"
                  size={36}
                  labelFontSize={14}
                />
              </div>
            )}

            {!isLoading && (createLink.isError || hasUnexpectedEmptyResponse) && (
              <p className={styles.stateMessage}>
                O link de visualização ainda não está disponível.
              </p>
            )}

            {!isLoading && viewToken && (
              <>
                <div className={styles.linkRow}>
                  <LuLink size={16} color="#5f6368" />
                  <span className={styles.linkText}>
                    {buildViewLinkUrl(viewToken)}
                  </span>
                </div>

                <div className={styles.actions}>
                  <Button
                    scheme="neutral"
                    variant="outline"
                    leftIcon={LuCopy}
                    onClick={handleCopy}
                    size="sm"
                    radius="pill"
                  >
                    Copiar link
                  </Button>
                  <Button
                    scheme="neutral"
                    variant="outline"
                    leftIcon={LuRefreshCw}
                    onClick={handleRegenerate}
                    disabled={isBusy}
                    size="sm"
                    radius="pill"
                  >
                    Gerar novo link
                  </Button>
                  <Button
                    scheme="danger"
                    variant="outline"
                    leftIcon={LuTrash2}
                    onClick={handleRevoke}
                    disabled={isBusy}
                    size="sm"
                    radius="pill"
                  >
                    Desativar link
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </BaseFloatingPanel>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default ShareFormViewLinkFloatingPanel;
