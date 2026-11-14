import React from "react";
import { LuCalendar, LuFileText } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import Button from "@/shared/components/controls/toggle/button/Button";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./UsableFormTemplateCard.module.scss";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import TemplateBadge from "../TemplateBadge";

interface UsableFormTemplateCardProps {
  template: EditFormTemplateItem;
  onUse: (template: EditFormTemplateItem) => void;
  onOpenPreview?: (template: EditFormTemplateItem) => void;
}

const UsableFormTemplateCard: React.FC<UsableFormTemplateCardProps> = ({
  template,
  onUse,
  onOpenPreview,
}) => {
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
          onClick={() => onUse(template)}
          className={styles.useButton}
        >
          Usar este
        </Button>
      </div>
    </div>
  );
};

export default UsableFormTemplateCard;
