import React from "react";
import clsx from "clsx";
import styles from "./FormSimpleItemCard.module.scss";
import { FormSimpleItemCardProps } from "./types";
import { LuFileQuestion, LuFileText } from "react-icons/lu";
const FormSimpleItemCard: React.FC<FormSimpleItemCardProps> = ({
  title,
  formSnapshotUrl,
  questionsCount = 0,
  formIcon,
  className
}) => {
  const renderFormIcon = () => {
    if (!formIcon) return null;
    if (typeof formIcon === "string") {
      return formIcon && <formIcon size={14} color="currentColor" />;
    }
    return formIcon;
  };
  return <div className={clsx(styles.card, className)}>
      <div className={styles.snapshot}>
        {formSnapshotUrl ? <img src={formSnapshotUrl} alt="" className={styles.snapshotImage} /> : <div className={styles.snapshotPlaceholder}>
            <LuFileText size={32} color="#999" />
          </div>}
      </div>

      <div className={styles.info}>
        <h3 className={styles.title} title={title}>
          {title}
        </h3>

        <div className={styles.meta}>
          {formIcon && <div className={styles.formIconWrapper}>
              {renderFormIcon()}
            </div>}

          <span className={styles.questionsCount}>
            <LuFileQuestion size={14} color="currentColor" />
            {questionsCount} {questionsCount === 1 ? "questão" : "questões"}
          </span>
        </div>
      </div>
    </div>;
};
export default FormSimpleItemCard;