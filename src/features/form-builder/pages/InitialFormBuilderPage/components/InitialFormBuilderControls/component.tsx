import React from "react";
import styles from "./InitialFormBuilderControls.module.scss";
import { FormBuilderControlsProps } from "./types";
import FormTypeFilter from "../FormTypeFilter";
import ActionButton from "@/shared/components/toggle/button/ActionButton";

const FormBuilderControls: React.FC<FormBuilderControlsProps> = ({
  filterOptions,
  selectedFilter,
  setSelectedFilter,
  className = "",
  onCreateForm,
}) => {
  return (
    <div className={`${styles.controlsSection} ${className}`}>
      <div className={styles.controlsWrapper}>
        <div className={styles.filterSection}>
          <FormTypeFilter
            options={filterOptions}
            selected={selectedFilter}
            onSelect={setSelectedFilter}
          />
        </div>

        <div className={styles.actionSection}>
          <ActionButton
            nameIcon="FaPlus"
            iconSize={16}
            content="Criar Formulário"
            onClick={onCreateForm}
            ariaLabel="Criar novo formulário"
            variant="red-accent"
          />
        </div>
      </div>
    </div>
  );
};

export default FormBuilderControls;