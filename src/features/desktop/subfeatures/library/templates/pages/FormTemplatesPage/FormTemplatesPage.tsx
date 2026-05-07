import { useCallback, useState } from "react";
import styles from "./FormTemplatesPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { mockTemplateForms } from "@/shared/mocks/templateFormsMockData";
import FormTemplatesToolbar from "./components/FormTemplatesToolbar";
import MobileFormTemplateList from "./components/MobileFormTemplateList";
import FormTemplateGrid from "./components/FormTemplateGrid";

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
        <div className={styles.pageContainer}>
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
                        <MobileFormTemplateList
                            formTemplates={formTemplates}
                        /> :
                        <FormTemplateGrid
                            formTemplates={formTemplates}
                        />
                }
            </>
        </div>
    );
};

export default FormTemplatesLayout;