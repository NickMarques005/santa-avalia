import { useCallback, useState } from "react";
import styles from "./DisciplineTemplatesLayout.module.scss";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockTemplateDisciplines } from "@/shared/mocks/templateDisciplinesMockData";
import DisciplineTemplatesToolbar from "../components/toolbar/DisciplineTemplatesToolbar";
import MobileDisciplineTemplatesList from "../components/list/MobileDisciplineTemplatesList";
import DisciplinePillsList from "../components/list/DisciplinePillsList";

const DisciplineTemplatesLayout = () => {
  const { isTabletSmallDown } = useResponsive();
  const [selectedSort, setSelectedSort] = useState<TemplateSortType>("createdAt");
  const disciplineTemplates = mockTemplateDisciplines;

  const onCreateTemplate = useCallback(() => {
    console.log("Criar template de disciplina");
  }, []);

  const onManageAction = useCallback((value: string) => {
    console.log("Gerenciar templates de disciplina:", value);
  }, []);

  return (
    <div className={styles.view}>
      <DisciplineTemplatesToolbar
        sort={{
          selected: selectedSort,
          onChange: setSelectedSort,
        }}
        actions={{
          onCreateTemplate,
          onManageAction,
        }}
      />
      <>
        {
          isTabletSmallDown ?
            <MobileDisciplineTemplatesList disciplineTemplates={disciplineTemplates} />
            :
            <DisciplinePillsList disciplineTemplates={disciplineTemplates} />
        }
      </>
    </div>
  );
};

export default DisciplineTemplatesLayout;