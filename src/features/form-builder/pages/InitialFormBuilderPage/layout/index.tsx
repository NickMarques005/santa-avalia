import { useState, useMemo } from "react";
import baseStyles from "@shared-styles/sections/_desktop-section.module.scss";
import styles from "./InitialFormBuilderLayout.module.scss";
import FormBuilderHeader from "../components/InitialFormBuilderHeader";
import type { Form, FormType } from "@/shared/types/features/form/form.types";
import FormBuilderControls from "../components/InitialFormBuilderControls";
import FormBuilderGrid from "../components/LatestFormGrid";
import mockLatestFormBuilderForms from "@/shared/mocks/latestFormBuilderFormsMockData";
import { formTypeFilterOptions } from "@/shared/constants/options/filter/form/FormTypeFilter.options";

const InitialFormBuilderLayout: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<FormType | "all">("all");
  const [isLoading] = useState(false);

  const handleCreateNewForm = () => {
    console.log("Criar novo formulário");
  };

  const filterOptions = useMemo(
    () => formTypeFilterOptions,
    []
  );

  const filteredForms = useMemo(() => {
    const all = [...mockLatestFormBuilderForms];
    if (selectedFilter === "single") {
      return all.filter((f) => f.type === "single");
    }
    if (selectedFilter === "event") {
      return all.filter((f) => f.type === "event");
    }
    return all;
  }, [selectedFilter]);

  const handleCreateForm = () => {
    console.log("Criar novo formulário");
  };

  const handleSelectForm = (form: Form) => {
    console.log("Selecionar formulário:", form);
  };

  return (
    <section className={baseStyles.container}>
      <div className={baseStyles.wrapper}>
        <div className={styles.formBuilderContainer}>
          <FormBuilderHeader
            title="Form Builder"
            subtitle="Crie e gerencie seus formulários"
            statValue={filteredForms.length}
            onCreateForm={handleCreateForm}
          />

          <div className={styles.contentBox}>
            <FormBuilderControls
              onCreateForm={handleCreateNewForm}
              filterOptions={filterOptions}
              selectedFilter={selectedFilter}
              setSelectedFilter={setSelectedFilter as unknown as React.Dispatch<React.SetStateAction<string>>}
            />

            <FormBuilderGrid
              forms={filteredForms}
              isLoading={isLoading}
              onSelectForm={handleSelectForm}
              filterType={selectedFilter}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InitialFormBuilderLayout;