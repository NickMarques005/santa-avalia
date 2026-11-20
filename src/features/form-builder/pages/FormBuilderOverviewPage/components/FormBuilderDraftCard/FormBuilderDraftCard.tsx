import React from "react";
import { LuFileText, LuClock, LuChevronRight } from "react-icons/lu";
import { FORM_REVISION_BADGE } from "@/features/form/constants/formOverview.constants";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./FormBuilderDraftCard.module.scss";
import { FormBuilderDraftItem } from "../../types/form-builder-overview.types";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
  FORM_STATUS_ICON,
} from "@/features/form/constants/formOverview.constants";
import FormPaperFallback from "../FormPaperFallback";

interface FormBuilderDraftCardProps {
  draft: FormBuilderDraftItem;
  onContinue: (draft: FormBuilderDraftItem) => void;
}

const FormBuilderDraftCard: React.FC<FormBuilderDraftCardProps> = ({
  draft,
  onContinue,
}) => {
  const statusLabel = FORM_STATUS_LABEL[draft.status] ?? draft.status;
  const statusVariant = FORM_STATUS_VARIANT[draft.status] ?? "neutral";
  const statusIcon = FORM_STATUS_ICON[draft.status];

  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onContinue(draft)}
    >
      <div className={styles.paperWrap}>
        <div className={styles.paper}>
          {draft.formSnapshotUrl ? (
            <img
              src={draft.formSnapshotUrl}
              alt=""
              className={styles.paperImage}
            />
          ) : (
            <FormPaperFallback />
          )}
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.badges}>
          <EventResourceStatusBadge label={statusLabel} variant={statusVariant} icon={statusIcon} />
          {draft.inRevision && (
            <EventResourceStatusBadge {...FORM_REVISION_BADGE} />
          )}
        </div>
        <h4
          className={styles.title}
          title={draft.title}
          aria-label={draft.title}
        >
          {draft.title}
        </h4>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <LuFileText size={13} /> {draft.fieldCount} perguntas
          </span>
          <span className={styles.metaItem}>
            <LuClock size={13} /> {formatRelativeTimeFromNow(draft.updatedAt)}
          </span>
        </div>

        <span className={styles.continueLabel}>
          Continuar editando <LuChevronRight size={14} />
        </span>
      </div>
    </button>
  );
};

export default FormBuilderDraftCard;
