import React, { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import BaseForm from "@/shared/components/form/BaseForm";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import { useImageHandling } from "@/shared/hooks/ui/image/useImageHandling";
import { useEventInfoUpdateService } from "@/features/events/hooks/useEventInfoUpdateService";
import { useEventLifecycleService } from "@/features/events/hooks/useEventLifecycleService";
import { useEventShare } from "@/features/events/hooks/useEventShare";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import type { UpdateEventInfoPayload } from "@/features/events/types/event.update.types";
import {
  LuX,
  LuImagePlus,
  LuTrash,
  LuCopy,
  LuArchive,
  LuShare2,
} from "react-icons/lu";
import styles from "./ManageMyEventInlineFloatingPanel.module.scss";
import { ManageMyEventInlineFloatingPanelProps } from "./types";

const manageMyEventInlineSchema = z.object({
  name: z.string().min(3, "Nome muito curto").max(120, "Nome muito longo"),
});

type ManageMyEventInlineFormValues = z.infer<typeof manageMyEventInlineSchema>;

const ManageMyEventInlineFloatingPanel: React.FC<
  ManageMyEventInlineFloatingPanelProps
> = ({ event, isOpen, onClose }) => {
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const { success: toastSuccess, error: toastError } = useRequestToast();
  const { show: showInfo } = useInfoToast();
  const { confirmAndRun, confirmationProps } = useConfirmAction();
  const { openEventEditRootInNewTab } = useEventNavigation();
  const { shareEvent } = useEventShare();
  const [isSaving, setIsSaving] = useState(false);

  const { updateInfo } = useEventInfoUpdateService({
    id: event.id,
  });
  const { archiveEvent, duplicateEvent, isArchiving, isDuplicating } =
    useEventLifecycleService({ id: event.id });

  const methods = useForm<ManageMyEventInlineFormValues>({
    resolver: zodResolver(manageMyEventInlineSchema),
    mode: "onChange",
    defaultValues: { name: event.name },
  });
  const {
    control,
    reset,
    formState: { errors, isDirty: isNameDirty },
  } = methods;

  const {
    previewUrl,
    imageId,
    uploading: imageUploading,
    handleSelectImage,
    handleRemoveImage,
    reset: resetImageHandling,
  } = useImageHandling({
    context: "event",
    initialUrl: event.imageUrl ?? null,
    initialImageId: null, // MyEventItem só tem a url — a listagem não carrega o imageId
  });

  // reabre sempre a partir do estado mais recente do card (não fica com um
  // valor "preso" de uma sessão anterior de edição do mesmo card)
  useEffect(() => {
    if (!isOpen) return;
    reset({ name: event.name });
    resetImageHandling(event.imageUrl ?? null, null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handlePickImage = () => imageInputRef.current?.click();

  const isImageDirty =
    imageId !== null || previewUrl !== (event.imageUrl ?? null);
  const isDirty = isNameDirty || isImageDirty;

  const handleSave = async (values: ManageMyEventInlineFormValues) => {
    const payload: UpdateEventInfoPayload = {};
    if (values.name !== event.name) payload.name = values.name;

    if (isImageDirty) {
      const hasCurrentImage = Boolean(previewUrl && imageId);
      const hadInitialImage = Boolean(event.imageUrl);
      if (hasCurrentImage) {
        payload.image = {
          url: previewUrl as string,
          imageId: imageId as string,
        };
      } else if (hadInitialImage) {
        payload.image = null;
      }
    }

    if (Object.keys(payload).length === 0) {
      onClose();
      return;
    }

    setIsSaving(true);
    try {
      await updateInfo(payload);
      toastSuccess("Evento atualizado.");
      onClose();
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "Erro ao atualizar o evento.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleShareClick = () => {
    void shareEvent({ id: event.id, slug: event.slug, isPublished: event.isPublished, name: event.name });
  };

  const handleDuplicateClick = async () => {
    try {
      const duplicated = await duplicateEvent();
      if (!duplicated?.id) return;
      openEventEditRootInNewTab(duplicated.id);
      toastSuccess(`"${duplicated.name}" criado em uma nova aba.`);
      onClose();
    } catch (err) {
      toastError(
        err instanceof Error ? err.message : "Erro ao duplicar o evento.",
      );
    }
  };

  const handleArchiveClick = () => {
    void confirmAndRun(
      async () => {
        try {
          await archiveEvent();
          toastSuccess("Evento arquivado.");
          onClose();
        } catch (err) {
          if (err instanceof DefaultRequestError && err.status === 409) {
            showInfo("Este evento já está arquivado.");
            return;
          }
          toastError(
            err instanceof Error ? err.message : "Erro ao arquivar o evento.",
          );
        }
      },
      {
        title: "Arquivar evento?",
        description:
          "O evento fica somente leitura e sai das listagens ativas até ser desarquivado.",
        confirmText: "Arquivar",
        cancelText: "Cancelar",
        icon: LuArchive,
        keepOpenWhileRunning: true,
      },
    );
  };

  const isBusy = isSaving || imageUploading;

  return (
    <>
      <BaseFloatingPanel
        isOpen={isOpen}
        onClose={isBusy ? undefined : onClose}
        size="sm"
        hasOverlay
        overlayDismissible={!isBusy}
      >
        <div className={styles.container}>
          <div className={styles.header}>
            <h3 className={styles.headerTitle}>Editar evento</h3>
            <IconToggleButton
              icon={LuX}
              ariaLabel="Fechar"
              disabled={isBusy}
              onClick={onClose}
              scheme="neutral"
              variant="ghost"
              iconSize={20}
            />
          </div>

          <BaseForm<ManageMyEventInlineFormValues>
            methods={methods}
            onSubmit={handleSave}
            className={styles.form}
          >
            <div className={styles.formContentWrapper}>
              <div className={styles.imageBox}>
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Imagem do evento"
                    className={styles.image}
                  />
                ) : (
                  <div
                    className={styles.placeholderOverlay}
                    onClick={handlePickImage}
                  >
                    <div className={styles.iconContainer}>
                      {imageUploading ? (
                        <BaseLoader color="#9CA3AF" size={22} />
                      ) : (
                        <LuImagePlus size={28} color="#9CA3AF" />
                      )}
                    </div>
                    <span className={styles.placeholderText}>
                      {imageUploading ? "Enviando..." : "Adicionar imagem"}
                    </span>
                  </div>
                )}

                {previewUrl && (
                  <div
                    className={styles.imageOverlay}
                    onClick={handlePickImage}
                  />
                )}

                {previewUrl && (
                  <div className={styles.imageActions}>
                    <button
                      type="button"
                      className={styles.circleButton}
                      onClick={() => void handleRemoveImage()}
                      disabled={imageUploading}
                      aria-label="Remover imagem"
                    >
                      <LuTrash size={16} color="#fff" />
                    </button>
                  </div>
                )}

                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className={styles.hiddenFileInput}
                  onChange={handleSelectImage}
                />
              </div>

              <Controller
                control={control}
                name="name"
                render={({ field }) => (
                  <FormInputField
                    ref={field.ref}
                    id="manage-my-event-name"
                    value={field.value}
                    onChange={(e) => field.onChange(e?.target?.value ?? e)}
                    onBlur={field.onBlur}
                    placeholder="Nome do evento"
                    theme="default"
                    title="Nome"
                    showTitle
                    showErrorBalloon={false}
                    errorMessage={errors.name?.message}
                  />
                )}
              />

              <BaseDivider margin="0.25rem 0" />

              <div className={styles.quickActionsRow}>
                <Button
                  type="button"
                  leftIcon={LuShare2}
                  variant="outline"
                  scheme="neutral"
                  size="sm"
                  onClick={handleShareClick}
                  disabled={isBusy}
                >
                  Compartilhar
                </Button>
                <Button
                  type="button"
                  leftIcon={LuCopy}
                  variant="outline"
                  scheme="neutral"
                  size="sm"
                  onClick={handleDuplicateClick}
                  disabled={isBusy || isDuplicating}
                  loading={isDuplicating}
                >
                  Duplicar
                </Button>
                <Button
                  type="button"
                  leftIcon={LuArchive}
                  variant="glass"
                  scheme="warning"
                  size="sm"
                  onClick={handleArchiveClick}
                  disabled={isBusy || isArchiving}
                  loading={isArchiving}
                >
                  Arquivar
                </Button>
              </div>
            </div>

            <div className={styles.actions}>
              <Button
                type="button"
                onClick={onClose}
                disabled={isBusy}
                size="md"
                radius="pill"
                scheme="neutral"
                variant="outline"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={isBusy || !isDirty}
                loading={isSaving}
                loadingText="Salvando..."
                size="md"
                radius="pill"
                scheme="primary"
                variant="filled"
              >
                Salvar
              </Button>
            </div>
          </BaseForm>
        </div>
      </BaseFloatingPanel>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default ManageMyEventInlineFloatingPanel;
