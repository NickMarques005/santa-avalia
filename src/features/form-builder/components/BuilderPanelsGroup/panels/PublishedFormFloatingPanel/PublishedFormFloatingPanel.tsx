import React, { useCallback, useState } from "react";
import { LuX, LuGlobeLock } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import Button from "@/shared/components/controls/toggle/button/Button";
import DefaultSection from "@/shared/components/composition/section/DefaultSection";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useBuilderMainMenu } from "@/features/form-builder/contexts/BuilderMainMenuContext";
import { useFormRevision } from "@/features/form-builder/hooks/revision/useFormRevision";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
  FORM_STATUS_ICON,
} from "@/features/form/constants/formOverview.constants";
import styles from "./PublishedFormFloatingPanel.module.scss";
import { PublishedFormFloatingPanelProps } from "./types";

const PublishedFormFloatingPanel: React.FC<PublishedFormFloatingPanelProps> = ({
  isOpen,
  onClose,
  formId,
}) => {
  const formData = useFormBuilderStore((s) => s.formData);
  const { unpublishCurrentForm, isUnpublishing } = useBuilderMainMenu();
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Com revisão aberta o form segue publicado, mas despublicar deixaria o rascunho da revisão órfão (o back recusa: FORM_REVISION_OPEN).
  const { isRevisionOpen } = useFormRevision();

  const isEventForm = formData?.type === "event";
  const publishedByName = formData?.publishedBy?.name;

  const handleClose = useCallback(() => {
    if (isUnpublishing) return;
    setSubmitError(null);
    onClose();
  }, [isUnpublishing, onClose]);

  const handleUnpublish = useCallback(async () => {
    if (!formId || isUnpublishing || isRevisionOpen) return;
    setSubmitError(null);
    try {
      await unpublishCurrentForm(formId);
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      setSubmitError(
        message ||
          "Não foi possível despublicar o formulário. Tente novamente.",
      );
    }
  }, [formId, isRevisionOpen, isUnpublishing, unpublishCurrentForm]);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={handleClose}
      size="sm"
      maxHeight="85vh"
      className={styles.customPanel}
      contentClassName={styles.customPanelContent}
      overlayDismissible={!isUnpublishing}
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.titleContainer}>
            <h2 className={styles.title}>Formulário publicado</h2>
            <p className={styles.subtitle}>
              {isEventForm
                ? "A estrutura está travada e os avaliadores designados já podem responder."
                : "A estrutura está travada para edição."}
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

        <div className={styles.content}>
          <DefaultSection title="Status" icon={FORM_STATUS_ICON.published}>
            <div className={styles.statusRow}>
              <EventResourceStatusBadge
                label={FORM_STATUS_LABEL.published}
                variant={FORM_STATUS_VARIANT.published}
                icon={FORM_STATUS_ICON.published}
              />
              {publishedByName && (
                <span className={styles.statusMeta}>por {publishedByName}</span>
              )}
            </div>
            <p className={styles.statusDescription}>
              {isEventForm
                ? "Os avaliadores designados já podem enviar respostas — é isso que permite o evento avançar para as próximas etapas."
                : "Este formulário é individual: publicá-lo não libera acesso de terceiros. Hoje esse status ainda não desbloqueia nenhuma ação além de travar a estrutura — o preenchimento avulso pelo dono é um recurso futuro."}
            </p>
          </DefaultSection>

          <DefaultSection title="Despublicar" icon={LuGlobeLock}>
            {isRevisionOpen && (
              <InfoMessage
                variant="warning"
                title="Revisão em andamento"
                description="Não é possível despublicar com uma revisão aberta. Publique ou descarte a revisão antes."
                dismissible={false}
                compact
              />
            )}
            <p className={styles.warningMessage}>
              {isEventForm
                ? "O formulário volta a ficar em rascunho, editável, e os avaliadores deixam de conseguir enviar novas respostas. Respostas já recebidas são mantidas."
                : "O formulário volta a ficar em rascunho, editável."}
              {isEventForm &&
                " Bloqueado enquanto este formulário estiver vinculado a um projeto já publicado — despublique o projeto antes. Com o evento em andamento não é possível despublicar: para alterar perguntas ou pontuação, abra uma revisão."}
            </p>
            {submitError && <p className={styles.submitError}>{submitError}</p>}
          </DefaultSection>
        </div>

        <div className={styles.footer}>
          <Button
            scheme="neutral"
            variant="ghost"
            onClick={handleClose}
            disabled={isUnpublishing}
            size="md"
            radius="pill"
            className="theme-secondary-btn"
          >
            Fechar
          </Button>

          {!isRevisionOpen && (
            <Button
              scheme="danger"
              variant="filled"
              onClick={handleUnpublish}
              disabled={isUnpublishing}
              size="md"
              radius="pill"
            >
              <LuGlobeLock size={16} />
              {isUnpublishing ? "Despublicando..." : "Despublicar"}
            </Button>
          )}
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default PublishedFormFloatingPanel;
