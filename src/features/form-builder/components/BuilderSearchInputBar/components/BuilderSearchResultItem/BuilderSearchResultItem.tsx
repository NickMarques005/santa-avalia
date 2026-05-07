import React from "react";
import clsx from "clsx";
import styles from "./BuilderSearchResultItem.module.scss";
import { BuilderSearchResultItemProps } from "./types";
import { BUILDER_SEARCH_ITEM_TYPE_ICONS } from "../../constants/item.icons";
import { BUILDER_SEARCH_ITEM_TYPE_LABELS } from "../../constants/item.labels";
import { LuFileText } from "react-icons/lu";

const BuilderSearchResultItem: React.FC<BuilderSearchResultItemProps> = ({
  result,
  onClick,
  isActive = false,
}) => {
  const Icon = BUILDER_SEARCH_ITEM_TYPE_ICONS[result.type] || LuFileText;

  const typeLabel = BUILDER_SEARCH_ITEM_TYPE_LABELS[result.type] || result.type;
  return (
    <button
      type="button"
      className={clsx(styles.resultItem, {
        [styles.active]: isActive,
      })}
      onClick={() => onClick(result)}
      aria-label={`Navegar para ${typeLabel}: ${result.name}`}
      title={`Navegar para ${typeLabel}: ${result.name}`}
    >
      <div className={styles.iconContainer}>
        <Icon size={18} color="currentColor" />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.type}>{typeLabel}</span>
        </div>
        <span className={styles.name}>{result.name}</span>
      </div>
    </button>
  );
};

export default BuilderSearchResultItem;
