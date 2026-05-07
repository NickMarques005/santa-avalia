import React from "react";
import styles from "./ContentImportableItem.module.scss";
import { ContentImportableItemProps } from "./types";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import {
  getContentDescription,
  getContentIcon,
  getContentLabel,
  getContentTitle,
  isQuestionRequired,
} from "@/features/form-builder/helpers/form/formContent.helper";

const ContentImportableItem: React.FC<ContentImportableItemProps> = ({
  item,
  isSelected,
  onToggle,
}) => {
  // item.data é do tipo FormContent
  const content = item.data;
  const Icon = getContentIcon(content);
  const label = getContentLabel(content);
  const title = getContentTitle(content);
  const description = getContentDescription(content);
  const isRequired = isQuestionRequired(content);
  const handleToggleItem = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onToggle();
  };
  return (
    <div
      className={`${styles.item} ${isSelected ? styles.selected : ""}`}
      onClick={handleToggleItem}
    >
      <div className={styles.iconWrapper}>
        {Icon && <Icon size={16} color="currentColor" />}
      </div>

      <div className={styles.content}>
        <div className={styles.title}>{title || "Item sem título"}</div>
        {description && <div className={styles.description}>{description}</div>}
        <div className={styles.meta}>
          <span className={styles.typeLabel}>{label}</span>
          {isRequired && (
            <span className={styles.requiredBadge}>Obrigatória</span>
          )}
        </div>
      </div>

      <DefaultCheckbox
        id={`content-${item.id}`}
        checked={isSelected}
        onChange={onToggle}
        className={styles.checkbox}
        ariaLabel={`Selecionar item ${title || "Sem título"}`}
        color={"#ef4444"}
      />
    </div>
  );
};

export default ContentImportableItem;
