import React, { useState, useMemo } from "react";
import styles from "./FormImportableSection.module.scss";
import { FormImportableSectionProps } from "./types";
import FormTitleContainer from "../container/FormTitleContainer";
import SelectAllContainer from "../container/SelectAllContainer/SelectAllContainer";
import ImportableItemsList from "../ImportableItemsList";

const FormImportableSection: React.FC<FormImportableSectionProps> = ({
  mappedForm,
  selectedItemIds,
  onToggleItem,
  onSelectAllFromForm,
  onSelectAllFromSection,
  isSelected,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Verifica se todos os itens do formulário estão selecionados
  const allItemsSelected = useMemo(() => {
    return mappedForm.items.every((item) => selectedItemIds.has(item.id));
  }, [mappedForm.items, selectedItemIds]);

  // Conta quantos itens estão selecionados
  const selectedCount = useMemo(() => {
    return mappedForm.items.filter((item) => selectedItemIds.has(item.id))
      .length;
  }, [mappedForm.items, selectedItemIds]);

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleSelectAll = (checked: boolean) => {
    onSelectAllFromForm(mappedForm.formId, checked);
  };

  return (
    <div className={styles.formSection}>
      <FormTitleContainer
        formTitle={mappedForm.formTitle}
        formType={mappedForm.formType}
        itemsCount={mappedForm.items.length}
        selectedCount={selectedCount}
        isExpanded={isExpanded}
        onToggleExpand={handleToggleExpand}
      />

      {isExpanded && (
        <div className={styles.formContent}>
          <SelectAllContainer
            allSelected={allItemsSelected}
            onSelectAll={handleSelectAll}
            itemsCount={mappedForm.items.length}
          />

          <ImportableItemsList
            items={mappedForm.items}
            selectedItemIds={selectedItemIds}
            onToggleItem={onToggleItem}
            onSelectAllFromSection={onSelectAllFromSection}
            isSelected={isSelected}
          />
        </div>
      )}
    </div>
  );
};

export default FormImportableSection;
