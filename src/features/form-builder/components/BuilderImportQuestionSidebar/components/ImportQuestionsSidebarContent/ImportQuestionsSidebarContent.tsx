import React from "react";
import styles from "./ImportQuestionsSidebarContent.module.scss";
import { ImportQuestionsSidebarContentProps } from "./types";
import FormImportableSection from "../_parts/FormImportableSection";

const ImportQuestionsSidebarContent: React.FC<
  ImportQuestionsSidebarContentProps
> = ({
  mappedForms,
  selectedItemIds,
  onToggleItem,
  onSelectAllFromForm,
  onSelectAllFromSection,
  isSelected,
}) => {
  if (mappedForms.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>Nenhum formulário disponível para importação</p>
      </div>
    );
  }

  return (
    <div className={styles.content}>
      {mappedForms.map((mappedForm) => (
        <FormImportableSection
          key={mappedForm.formId}
          mappedForm={mappedForm}
          selectedItemIds={selectedItemIds}
          onToggleItem={onToggleItem}
          onSelectAllFromForm={onSelectAllFromForm}
          isSelected={isSelected}
          onSelectAllFromSection={onSelectAllFromSection}
        />
      ))}
    </div>
  );
};

export default ImportQuestionsSidebarContent;
