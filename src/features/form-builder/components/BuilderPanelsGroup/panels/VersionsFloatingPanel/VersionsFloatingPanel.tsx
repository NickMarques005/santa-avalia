import React, { useCallback, useMemo, useState } from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import {
  LuX,
  LuGitBranch,
  LuRotateCcw,
  LuFilePlus2,
  LuSave,
  LuRocket,
  LuClock,
  LuTrash2,
  LuLogOut,
} from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import { useFormBuilderVersions } from "@/features/form-builder/hooks/versions/useFormBuilderVersions";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import useCreateStandaloneForm from "@/features/form/services/useCreateStandaloneForm.api";
import {
  fetchFormVersionApi,
  patchFormApi,
  deleteFormVersionApi,
  clearFormVersionsApi,
} from "@/resources/api/services/forms/formBuilder.api";
import useFormBuilderNavigation from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type { FormBuilderVersionTrigger } from "@/features/form-builder/types/form-builder-version.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./VersionsFloatingPanel.module.scss";
import { VersionsFloatingPanelProps } from "./types";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";

const TRIGGER_LABELS: Record<FormBuilderVersionTrigger, string> = {
  publish: "Publicação",
  periodic: "Automático",
  manual: "Manual",
  leave: "Ao sair",
};

// Ícone do iconWrap de cada card — dá pra identificar de relance a origem
// da versão (publicação, snapshot automático, salvamento manual ou ao sair
// do builder) sem precisar ler o texto do meta.
const TRIGGER_ICONS: Record<FormBuilderVersionTrigger, IconType> = {
  publish: LuRocket,
  periodic: LuClock,
  manual: LuSave,
  leave: LuLogOut,
};

type VersionEntryAction = "fork" | "restore" | "delete";

// Compartilhado entre o dropdown mobile/tablet (isTabletDown) e a leitura
// humana das ações — descrição aparece no próprio item do dropdown, então
// documenta o efeito de cada ação sem precisar abrir a confirmação primeiro.
const VERSION_ENTRY_ACTIONS: ActionDropdownOption<VersionEntryAction>[] = [
  {
    value: "fork",
    label: "Criar novo",
    description:
      "Cria um formulário separado",
    icon: LuFilePlus2,
  },
  {
    value: "restore",
    label: "Restaurar",
    description: "Substitui o conteúdo atual do formulário",
    icon: LuRotateCcw,
    variant: "danger",
  },
  {
    value: "delete",
    label: "Excluir versão",
    description: "Remove permanentemente esta versão do histórico",
    icon: LuTrash2,
    variant: "danger",
  },
];

const VersionsFloatingPanel: React.FC<VersionsFloatingPanelProps> = ({
  isOpen,
  onClose,
  formId,
}) => {
  const formData = useFormBuilderStore((s) => s.formData);
  const eventId = useMemo(
    () => (formData?.type === "event" ? (formData.eventId ?? null) : null),
    [formData],
  );

  const {
    entries,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useFormBuilderVersions(isOpen ? formId : null, eventId);

  const restoreVersion = useFormBuilderStore((s) => s.restoreVersion);
  const captureVersionSnapshot = useFormBuilderStore(
    (s) => s.captureVersionSnapshot,
  );
  const createStandaloneForm = useCreateStandaloneForm();
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();
  const { isTabletDown } = useResponsive();
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const [busyVersionId, setBusyVersionId] = useState<string | null>(null);
  const [isSavingVersion, setIsSavingVersion] = useState(false);
  const [isClearingHistory, setIsClearingHistory] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const isBusyGlobally = !!busyVersionId || isSavingVersion || isClearingHistory;

  const handleClose = useCallback(() => {
    if (busyVersionId) return;
    setActionError(null);
    onClose();
  }, [busyVersionId, onClose]);

  const handleSaveVersion = useCallback(() => {
    if (!formId || isBusyGlobally) return;

    confirmAndRun(
      async () => {
        setActionError(null);
        setIsSavingVersion(true);
        try {
          const created = await captureVersionSnapshot("manual", { force: true });
          if (!created) {
            setActionError("Não foi possível salvar uma versão agora.");
            return;
          }
          await refetch();
        } finally {
          setIsSavingVersion(false);
        }
      },
      {
        title: "Salvar versão atual?",
        description:
          "Cria uma nova entrada no histórico com o estado atual do formulário (título, seções, tema, configurações e pontuação). Você poderá restaurar esse ponto depois, se precisar.",
        confirmText: "Salvar versão",
        cancelText: "Cancelar",
        danger: false,
        icon: LuSave,
        keepOpenWhileRunning: true,
      },
    );
  }, [formId, isBusyGlobally, captureVersionSnapshot, refetch, confirmAndRun]);

  const handleRestore = useCallback(
    (versionId: string) => {
      if (!formId || isBusyGlobally) return;

      confirmAndRun(
        async () => {
          setActionError(null);
          setBusyVersionId(versionId);
          try {
            await restoreVersion(versionId);
            onClose();
          } catch (error) {
            const message = error instanceof Error ? error.message : "";
            setActionError(
              message || "Não foi possível restaurar esta versão.",
            );
          } finally {
            setBusyVersionId(null);
          }
        },
        {
          title: "Restaurar esta versão?",
          description:
            "Substitui o conteúdo atual do formulário — título, seções, tema, configurações e pontuação — pelo estado salvo nesta versão. As demais versões do histórico continuam disponíveis.",
          confirmText: "Restaurar versão",
          cancelText: "Cancelar",
          danger: true,
          icon: LuRotateCcw,
          keepOpenWhileRunning: true,
        },
      );
    },
    [formId, isBusyGlobally, restoreVersion, onClose, confirmAndRun],
  );

  const handleDelete = useCallback(
    (versionId: string) => {
      if (!formId || isBusyGlobally) return;

      confirmAndRun(
        async () => {
          setActionError(null);
          setBusyVersionId(versionId);
          try {
            await deleteFormVersionApi(formId, versionId, eventId);
            await refetch();
          } catch (error) {
            const message = error instanceof Error ? error.message : "";
            setActionError(message || "Não foi possível excluir esta versão.");
          } finally {
            setBusyVersionId(null);
          }
        },
        {
          title: "Excluir esta versão?",
          description:
            "Remove permanentemente esta entrada do histórico. Essa ação não pode ser desfeita.",
          confirmText: "Excluir versão",
          cancelText: "Cancelar",
          danger: true,
          icon: LuTrash2,
          keepOpenWhileRunning: true,
        },
      );
    },
    [formId, eventId, isBusyGlobally, refetch, confirmAndRun],
  );

  const handleClearHistory = useCallback(() => {
    if (!formId || isBusyGlobally) return;

    confirmAndRun(
      async () => {
        setActionError(null);
        setIsClearingHistory(true);
        try {
          await clearFormVersionsApi(formId, eventId);
          await refetch();
        } catch (error) {
          const message = error instanceof Error ? error.message : "";
          setActionError(message || "Não foi possível limpar o histórico.");
        } finally {
          setIsClearingHistory(false);
        }
      },
      {
        title: "Limpar todo o histórico?",
        description:
          "Remove permanentemente todas as versões salvas deste formulário — sem reter nenhuma. Essa ação não pode ser desfeita.",
        confirmText: "Limpar histórico",
        cancelText: "Cancelar",
        danger: true,
        icon: LuTrash2,
        keepOpenWhileRunning: true,
      },
    );
  }, [formId, eventId, isBusyGlobally, refetch, confirmAndRun]);

  const handleFork = useCallback(
    (versionId: string) => {
      if (!formId || isBusyGlobally) return;

      confirmAndRun(
        async () => {
          setActionError(null);
          setBusyVersionId(versionId);
          try {
            const { snapshot } = await fetchFormVersionApi(
              formId,
              versionId,
              eventId,
            );

            const createdRes = await createStandaloneForm.mutateAsync({
              title: `${snapshot.title} (a partir do histórico)`,
              theme: snapshot.theme?.color
                ? { color: snapshot.theme.color }
                : undefined,
              settings: snapshot.settings,
            });
            if (!createdRes.data) {
              throw new Error(
                createdRes.error ||
                  createdRes.message ||
                  "Falha ao criar formulário",
              );
            }
            const created = createdRes.data;

            await patchFormApi(created.id, {
              scoring: snapshot.scoring,
              sections: snapshot.sections,
              header: snapshot.header,
            });

            onClose();
            navigateToBuildFormRoot(created.id);
          } catch (error) {
            const message = error instanceof Error ? error.message : "";
            setActionError(
              message ||
                "Não foi possível criar um novo formulário a partir desta versão.",
            );
          } finally {
            setBusyVersionId(null);
          }
        },
        {
          title: "Criar novo formulário a partir desta versão?",
          description:
            "Cria um formulário separado com o conteúdo desta versão — o formulário atual não é alterado. Você será redirecionado para o novo formulário.",
          confirmText: "Criar novo formulário",
          cancelText: "Cancelar",
          danger: false,
          icon: LuFilePlus2,
          keepOpenWhileRunning: true,
        },
      );
    },
    [
      formId,
      eventId,
      isBusyGlobally,
      createStandaloneForm,
      onClose,
      navigateToBuildFormRoot,
      confirmAndRun,
    ],
  );

  const handleEntryActionSelect = useCallback(
    (versionId: string, action: VersionEntryAction) => {
      if (action === "fork") {
        handleFork(versionId);
      } else if (action === "delete") {
        handleDelete(versionId);
      } else {
        handleRestore(versionId);
      }
    },
    [handleFork, handleDelete, handleRestore],
  );

  return (
    <>
      <BaseFloatingPanel
        isOpen={isOpen}
        onClose={handleClose}
        size="sm"
        maxHeight="85vh"
        minHeight="400px"
        className={styles.customPanel}
        contentClassName={styles.customPanelContent}
        overlayDismissible={!busyVersionId}
      >
          <header className={styles.header}>
            <div className={styles.titleContainer}>
              <h2 className={styles.title}>Histórico de Versões</h2>
              <p className={styles.subtitle}>
                Restaure uma versão anterior ou crie um novo formulário a partir
                dela
              </p>
            </div>
            <IconToggleButton
              icon={LuX}
              iconSize={20}
              ariaLabel="Fechar"
              onClick={handleClose}
              variant="glass"
              radius="circle"
            />
          </header>

          <FloatingPanelContent className={styles.customContent}>
            {actionError && <p className={styles.actionError}>{actionError}</p>}

            <div className={styles.list}>
              {isLoading && (
                <div className={styles.loadingState}>
                  <BaseLoaderBox
                    showLabel
                    label="Carregando histórico"
                    color="#dc2626"
                    size={36}
                    labelFontSize={14}
                  />
                </div>
              )}

              {!isLoading && isError && (
                <div className={styles.emptyState}>
                  <LuGitBranch size={28} color="#9aa0a6" />
                  <p>Não foi possível carregar o histórico de versões agora.</p>
                </div>
              )}

              {!isLoading && !isError && entries.length === 0 && (
                <div className={styles.emptyState}>
                  <LuGitBranch size={28} color="#9aa0a6" />
                  <p>Nenhuma versão salva ainda.</p>
                </div>
              )}

              {entries.map((entry) => {
                const isBusy = busyVersionId === entry.id;
                const EntryIcon = TRIGGER_ICONS[entry.trigger];
                return (
                  <div
                    key={entry.id}
                    className={clsx(
                      styles.entryRow,
                      `theme-${entry.theme?.color ?? "red"}`,
                    )}
                  >
                    <div className={clsx(styles.entryIconWrap, "theme-badge-soft")}>
                      {entry.formSnapshot?.url ? (
                        <img
                          src={entry.formSnapshot.url}
                          alt=""
                          className={styles.entryThumb}
                        />
                      ) : (
                        <EntryIcon size={16} />
                      )}
                    </div>
                    <div className={styles.entryContent}>
                      <p className={styles.entryTitle}>
                        {entry.title || "Sem título"}
                      </p>
                      <span className={styles.entryMeta}>
                        {TRIGGER_LABELS[entry.trigger]} · {entry.createdBy.name}{" "}
                        · {formatCompactRelativeTime(entry.createdAt)}
                      </span>
                    </div>
                    <div className={styles.entryActions}>
                      {isTabletDown ? (
                        <ActionDropdown
                          actions={VERSION_ENTRY_ACTIONS}
                          onSelect={(action) =>
                            handleEntryActionSelect(entry.id, action)
                          }
                          iconSize={18}
                          ariaLabel="Ações da versão"
                          showChevron={false}
                          buttonVariant="ghost"
                          buttonScheme="neutral"
                          dropdownMaxWidth={300}
                          disabled={isBusyGlobally}
                        />
                      ) : (
                        <>
                          <Button
                            scheme="neutral"
                            variant="ghost"
                            size="sm"
                            radius="pill"
                            disabled={isBusyGlobally}
                            onClick={() => handleFork(entry.id)}
                          >
                            <LuFilePlus2 size={14} />
                            {isBusy ? "..." : "Criar novo"}
                          </Button>
                          <Button
                            scheme="neutral"
                            variant="ghost"
                            size="sm"
                            radius="pill"
                            disabled={isBusyGlobally}
                            onClick={() => handleRestore(entry.id)}
                          >
                            <LuRotateCcw size={14} />
                            {isBusy ? "..." : "Restaurar"}
                          </Button>
                          <IconToggleButton
                            icon={LuTrash2}
                            iconSize={14}
                            ariaLabel="Excluir versão"
                            scheme="danger"
                            variant="ghost"
                            disabled={isBusyGlobally}
                            onClick={() => handleDelete(entry.id)}
                          />
                        </>
                      )}
                    </div>
                  </div>
                );
              })}

              {hasNextPage && (
                <Button
                  scheme="neutral"
                  variant="ghost"
                  onClick={() => fetchNextPage()}
                  disabled={isFetchingNextPage}
                  size="sm"
                  radius="pill"
                  className={styles.loadMoreButton}
                >
                  {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
                </Button>
              )}
            </div>
          </FloatingPanelContent>

          <FloatingPanelFooter alignment="between">
            <Button
              scheme="danger"
              variant="filled"
              size="sm"
              radius="pill"
              disabled={!formId || isBusyGlobally || entries.length === 0}
              onClick={handleClearHistory}
            >
              <LuTrash2 size={14} />
              {isClearingHistory ? "Limpando..." : "Limpar histórico"}
            </Button>
            <Button
              scheme="primary"
              variant="outline"
              size="sm"
              radius="pill"
              disabled={!formId || isBusyGlobally}
              onClick={handleSaveVersion}
            >
              <LuSave size={14} />
              {isSavingVersion ? "Salvando..." : "Salvar versão atual"}
            </Button>
          </FloatingPanelFooter>
      </BaseFloatingPanel>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default VersionsFloatingPanel;
