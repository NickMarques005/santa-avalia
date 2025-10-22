import { useCallback, useState } from "react";
import styles from "./FormTemplatesLayout.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { mockTemplateForms } from "@/shared/mocks/templateFormsMockData";
import FormTemplatesToolbar from "../components/toolbar/FormTemplatesToolbar";
import MobileFormTemplatesList from "../components/list/MobileFormTemplatesList";
import FormTemplatesGrid from "../components/grid/FormTemplatesGrid";

const FormTemplatesLayout = () => {
  const { isTabletDown } = useResponsive();
  const [selectedSort, setSelectedSort] = useState<TemplateSortType>("createdAt");
  const formTemplates = mockTemplateForms;

  const onImportTemplate = useCallback(() => {
    console.log("Importar template: ");
  }, []);

  const onExportSelected = useCallback(() => {
    console.log("Exportar selecionados");
  }, []);


  return (
    <div className={styles.formTemplatesView}>
      <FormTemplatesToolbar

        sort={{
          selected: selectedSort,
          onChange: setSelectedSort
        }}
        actions={{
          onImportTemplate: onImportTemplate,
          onExportSelected: onExportSelected
        }}
      />
      <>
        {
          isTabletDown ?
          <MobileFormTemplatesList
              formTemplates = {formTemplates}
           /> :
          <FormTemplatesGrid
              formTemplates = {formTemplates}
           />
        }
      </>
    </div>
  );
};

export default FormTemplatesLayout;