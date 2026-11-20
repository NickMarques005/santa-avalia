import React from "react";
import clsx from "clsx";
import { RiFileList3Line } from "react-icons/ri";
import { LuLayers, LuListChecks, LuClock } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { MobileFormTemplateListCardProps } from "./types";
import styles from "./MobileFormTemplateListCard.module.scss";
import TemplateBadge from "@/features/templates/components/TemplateBadge";

const MobileFormTemplateListCard: React.FC<MobileFormTemplateListCardProps> = ({
  formTemplate,
  className,
  onMenuAction,
  actions
}) => {
  const authorName = formTemplate.templateAddedBy?.name ?? "—";
  const updatedLabel = formTemplate.updatedAt
    ? formatRelativeTimeFromNow(formTemplate.updatedAt)
    : "—";

  return (
    <article
      className={clsx(styles.card, className)}
      onClick={() => onMenuAction("view", formTemplate)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        onMenuAction("view", formTemplate);
      }}
      role="button"
      tabIndex={0}
      aria-label={formTemplate.title}
    >
      <div className={styles.coverWrap}>
        <div className={styles.cover}>
          {formTemplate.formSnapshotUrl ? (
            <img
              src={formTemplate.formSnapshotUrl}
              alt=""
              className={styles.coverImage}
            />
          ) : (
            <RiFileList3Line size={20} color="rgba(255,255,255,0.85)" />
          )}
        </div>
        <TemplateBadge size="sm" variant="solid" className={styles.customBadge} />
      </div>

      <div className={styles.body}>
        <div className={styles.mainRow}>
          <div className={styles.infoRow}>
            <h3 className={styles.title} title={formTemplate.title}>
              {formTemplate.title}
            </h3>

            <div className={styles.statsRow}>
              <span className={styles.statItem}>
                <LuLayers size={13} /> {formTemplate.sectionsCount} seções
              </span>
              <span className={styles.statItem}>
                <LuListChecks size={13} /> {formTemplate.fieldCount} perguntas
              </span>
            </div>
          </div>

          <div
            className={styles.actionSection}
            onClick={(e) => e.stopPropagation()}
          >
            <ActionDropdown
              iconOnly
              buttonVariant="ghost"
              buttonSize="xs"
              iconSize={16}
              showChevron={false}
              actions={actions}
              onSelect={(value) => onMenuAction(value as never, formTemplate)}
              ariaLabel={`Ações de ${formTemplate.title}`}
            />
          </div>
        </div>

        <div className={styles.footer}>
          <span className={styles.authorText}>{authorName}</span>
          <span className={styles.metaItem}>
            <LuClock size={13} /> {updatedLabel}
          </span>
        </div>
      </div>
    </article>
  );
};

export default MobileFormTemplateListCard;
