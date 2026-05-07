import React from "react";
import styles from "./FormTitleContainer.module.scss";
import { FormTitleContainerProps } from "./types";
import { LuChevronDown, LuChevronRight } from "react-icons/lu";

const FormTitleContainer: React.FC<FormTitleContainerProps> = ({
  formTitle,
  itemsCount,
  selectedCount,
  isExpanded,
  onToggleExpand,
}) => {
  const handleSelectedCountLabel = () => {
    if (selectedCount === 0) {
      return `Nenhum selecionado`;
    }
    if (selectedCount === itemsCount) {
      return `Todos selecionados`;
    }
    const selectedCountLabel = `(${selectedCount})`;
    return `${selectedCountLabel} selecionado${selectedCount !== 1 ? "s" : ""}`;
  };
  return (
    <button className={styles.titleContainer} onClick={onToggleExpand}>
      <div className={styles.expandIcon}>
        {isExpanded ? (
          <LuChevronDown color="currentColor" />
        ) : (
          <LuChevronRight color="currentColor" />
        )}
      </div>

      <div className={styles.formInfo}>
        <div className={styles.titleRow}>
          <h4 className={styles.formTitle}>{formTitle}</h4>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.itemsCount}>
            {itemsCount} {itemsCount === 1 ? "item" : "itens"}
          </span>
          {selectedCount > 0 && (
            <>
              <span className={styles.separator}>•</span>
              <span className={styles.selectedCount}>
                {handleSelectedCountLabel()}
              </span>
            </>
          )}
        </div>
      </div>
    </button>
  );
};

export default FormTitleContainer;
