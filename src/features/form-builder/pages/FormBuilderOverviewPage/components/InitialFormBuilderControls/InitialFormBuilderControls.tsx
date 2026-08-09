import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./InitialFormBuilderControls.module.scss";
import { FormBuilderControlsProps } from "./types";
import FormTypeFilter from "../FormTypeFilter";
import { LuPlus } from "react-icons/lu";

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
          <Button
            leftIcon={LuPlus}
            aria-label="Criar novo formulário"
            onClick={onCreateForm}
          >
            Criar Formulário
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FormBuilderControls;
