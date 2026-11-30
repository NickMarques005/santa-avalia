import React from "react";
import { LuCalendar, LuFilePlus2, LuFileText } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import Button from "@/shared/components/controls/toggle/button/Button";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./UsableFormTemplateCard.module.scss";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import TemplateBadge from "../TemplateBadge";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useConfirmAction } from "@/shared/hooks/confirmation/useConfirmAction";

interface UsableFormTemplateCardProps {
  template: EditFormTemplateItem;
  onUse: (template: EditFormTemplateItem) => void | Promise<unknown>;
  onOpenPreview?: (template: EditFormTemplateItem) => void;
  /** Onde o formulário novo vai parar; o padrão fala da biblioteca. */
  useConfirmDescription?: string;
}

const DEFAULT_USE_DESCRIPTION =
  "Um novo formulário é criado na sua biblioteca com as mesmas seções, perguntas e configurações do template, e o editor abre em seguida. O template não é alterado.";

const UsableFormTemplateCard: React.FC<UsableFormTemplateCardProps> = ({
  template,
  onUse,
  onOpenPreview,
  useConfirmDescription = DEFAULT_USE_DESCRIPTION,
}) => {
  const { confirmAndRun, confirmationProps } = useConfirmAction();

  const handleUse = () =>
    confirmAndRun(() => onUse(template), {
      title: `Usar "${template.title}"?`,
      description: useConfirmDescription,
      confirmText: "Criar formulário",
      cancelText: "Cancelar",
      danger: false,
      icon: LuFilePlus2,
      keepOpenWhileRunning: true,
    });

  return (
    <div className={styles.card}>
      <button
        type="button"
        className={styles.coverWrap}
        onClick={() => onOpenPreview?.(template)}
        aria-label={`Pré-visualizar ${template.title}`}
      >
        {template.formSnapshotUrl ? (
          <img
            src={template.formSnapshotUrl}
            alt=""
            className={styles.coverImg}
          />
        ) : (
          <div className={styles.coverFallback}>
            <LuFileText size={36} className={styles.coverFallbackIcon} />
          </div>
        )}

        <TemplateBadge size="lg" variant="gradient" />
      </button>

      <div className={styles.body}>
        <h4
          className={styles.title}
          title={template.title}
          aria-label={template.title}
        >
          {template.title}
        </h4>

        <div className={styles.metaRow}>
          {template.templateAddedBy && (
            <span
              className={styles.metaItem}
              title={template.templateAddedBy.name}
            >
              <FaRegUser size={12} className={styles.metaIcon} />
              <span className={styles.metaText}>
                {template.templateAddedBy.name}
              </span>
            </span>
          )}
          {template.createdAt && (
            <span
              className={styles.metaItem}
              title={formatRelativeTimeFromNow(template.createdAt)}
            >
              <LuCalendar size={12} className={styles.metaIcon} />
              <span className={styles.metaText}>
                {formatRelativeTimeFromNow(template.createdAt)}
              </span>
            </span>
          )}
        </div>

        <Button
          variant="outline"
          scheme="primary"
          size="sm"
          onClick={handleUse}
          className={styles.useButton}
        >
          Usar este
        </Button>
      </div>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default UsableFormTemplateCard;
