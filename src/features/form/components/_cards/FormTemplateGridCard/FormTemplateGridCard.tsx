import React, { useState } from "react";
import clsx from "clsx";
import { RiFileList3Line } from "react-icons/ri";
import { LuLayers, LuListChecks, LuClock } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { FormTemplateGridCardProps } from "./types";
import styles from "./FormTemplateGridCard.module.scss";
import TemplateBadge from "@/features/templates/components/TemplateBadge";

const FormTemplateGridCard: React.FC<FormTemplateGridCardProps> = ({
  formTemplate,
  className,
  onOpen,
  actions = [],
  onSelectAction,
}) => {
  const authorName = formTemplate.templateAddedBy?.name ?? "—";
  const updatedLabel = formTemplate.updatedAt
    ? formatRelativeTimeFromNow(formTemplate.updatedAt)
    : "—";
  const hasSnapshot = !!formTemplate.formSnapshotUrl;
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  return (
    <div
      className={clsx(styles.card, className)}
      data-hover-reveal-root
      onClick={() => onOpen?.(formTemplate)}
      role="button"
      tabIndex={0}
    >
      <HoverRevealWrapper
        className={styles.coverWrap}
        visible={actionsMenuOpen}
        reveal={
          actions.length > 0 && (
            <ActionDropdown
              iconOnly
              buttonVariant="filled"
              buttonScheme="white"
              buttonSize="sm"
              iconSize={18}
              showChevron={false}
              actions={actions}
              onSelect={(value) => onSelectAction?.(value)}
              onOpenChange={setActionsMenuOpen}
              ariaLabel={`Ações de ${formTemplate.title}`}
            />
          )
        }
      >
        <div
          className={clsx(
            styles.cover,
            styles.coverFallback,
            !hasSnapshot && styles.coverDraft,
            hasSnapshot && styles.coverDraftSnapshot,
          )}
        >
          {formTemplate.formSnapshotUrl ? (
            <img
              src={formTemplate.formSnapshotUrl}
              alt={formTemplate.title}
              className={styles.coverImage}
            />
          ) : (
            <RiFileList3Line size={32} />
          )}
          <TemplateBadge size="md" variant="solid" />
        </div>
      </HoverRevealWrapper>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <h3 className={styles.title}>{formTemplate.title}</h3>
          <div className={styles.badges}>
            <CustomBadge
              label="Template"
              color="#bf4b6c"
              bgColor="#f9ecee"
              size="sm"
            />
          </div>

          <div className={styles.statsRow}>
            <span className={styles.statItem}>
              <LuLayers size={13} /> {formTemplate.sectionsCount} seções
            </span>
            <span className={styles.statItem}>
              <LuListChecks size={13} /> {formTemplate.fieldCount} perguntas
            </span>
          </div>
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <span className={styles.authorText}>{authorName}</span>
            <span className={styles.metaItem}>
              <LuClock size={13} /> {updatedLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormTemplateGridCard;
