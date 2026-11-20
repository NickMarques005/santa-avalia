import React from "react";
import clsx from "clsx";
import styles from "./FormSimpleItemCard.module.scss";
import { FormSimpleItemCardProps } from "./types";
import { LuFileQuestion, LuFileText } from "react-icons/lu";
import TemplateBadge from "@/features/templates/components/TemplateBadge";

const FormSimpleItemCard: React.FC<FormSimpleItemCardProps> = ({
  title,
  formSnapshotUrl,
  questionsCount = 0,
  formIcon,
  className,
  isTemplate = false,
}) => {
  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.snapshot}>
        {formSnapshotUrl ? (
          <img
            src={formSnapshotUrl}
            alt="Snapshot do formulário"
            className={styles.snapshotImage}
          />
        ) : (
          <div className={styles.snapshotPlaceholder}>
            <LuFileText size={32} color="#999" />
          </div>
        )}
        {isTemplate && <TemplateBadge size="sm" variant="solid" />}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title} title={title}>
          {title}
        </h3>

        <div className={styles.meta}>
          {formIcon && (
            <div className={styles.formIconWrapper}>{formIcon}</div>
          )}

          <span className={styles.questionsCount}>
            <LuFileQuestion size={14} color="currentColor" />
            {questionsCount} {questionsCount === 1 ? "questão" : "questões"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FormSimpleItemCard;
