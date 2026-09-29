import React from "react";
import { LuCalendar, LuFileText } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
  FORM_STATUS_ICON,
} from "@/features/form/constants/formOverview.constants";
import type { SingleFormItem } from "@/features/form/types/form.item.types";
import styles from "./UsableOwnFormCard.module.scss";

interface UsableOwnFormCardProps {
  form: SingleFormItem;
  onUse: (form: SingleFormItem) => void;
}

// Card do modo "A partir dos meus formulários" — mesma composição visual de
// UsableFormTemplateCard, mas pra um form individual já existente do
// próprio usuário (RDN-3G)
const UsableOwnFormCard: React.FC<UsableOwnFormCardProps> = ({ form, onUse }) => {
  return (
    <div className={styles.card}>
      <div className={styles.coverWrap}>
        {form.formSnapshotUrl ? (
          <img src={form.formSnapshotUrl} alt="" className={styles.coverImg} />
        ) : (
          <div className={styles.coverFallback}>
            <LuFileText size={36} className={styles.coverFallbackIcon} />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <h4 className={styles.title} title={form.title}>
          {form.title}
        </h4>

        <div className={styles.metaRow}>
          <EventResourceStatusBadge
            label={FORM_STATUS_LABEL[form.status] ?? form.status}
            variant={FORM_STATUS_VARIANT[form.status] ?? "neutral"}
            icon={FORM_STATUS_ICON[form.status]}
          />
          <span className={styles.metaItem} title={formatRelativeTimeFromNow(form.updatedAt)}>
            <LuCalendar size={12} className={styles.metaIcon} />
            <span className={styles.metaText}>{formatRelativeTimeFromNow(form.updatedAt)}</span>
          </span>
        </div>

        <Button
          variant="outline"
          scheme="primary"
          size="sm"
          onClick={() => onUse(form)}
          className={styles.useButton}
        >
          Usar este
        </Button>
      </div>
    </div>
  );
};

export default UsableOwnFormCard;
