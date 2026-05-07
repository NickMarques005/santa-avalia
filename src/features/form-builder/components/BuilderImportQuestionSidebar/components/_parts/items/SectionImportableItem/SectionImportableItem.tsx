import React from "react";
import styles from "./SectionImportableItem.module.scss";
import { SectionImportableItemProps } from "./types";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import { FormSection } from "@/shared/types/features/form/form.types";

const SectionImportableItem: React.FC<SectionImportableItemProps> = ({
  item,
  isSelected,
  onToggle,
  onSelectAllFromSection,
}) => {
  const itemSection = item.data as FormSection;

  const handleToggleSectionItem = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onToggle();
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();

    if (onSelectAllFromSection) {
      console.log(
        `[SectionItem] Duplo clique - selecionando todos os itens da seção: ${item.id}`,
      );
      onSelectAllFromSection(item.id, item.formId);
    }
  };

  return (
    <div
      className={`${styles.item} ${isSelected ? styles.selected : ""}`}
      onClick={handleToggleSectionItem}
      onDoubleClick={handleDoubleClick}
    >
      <div className={styles.content}>
        <div className={styles.title}>
          Seção: {itemSection.title || "Seção sem título"}
        </div>
        {itemSection.description && (
          <div className={styles.description}>{itemSection.description}</div>
        )}
      </div>

      <DefaultCheckbox
        id={`section-${item.id}`}
        checked={isSelected}
        onChange={onToggle}
        className={styles.checkbox}
        ariaLabel={`Selecionar seção ${itemSection.title || "Sem título"}`}
        color={"#ef4444"}
      />
    </div>
  );
};

export default SectionImportableItem;
