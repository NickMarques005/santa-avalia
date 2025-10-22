import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import styles from "./ProjectFormsLayout.module.scss";
import { useCallback, useState } from "react";
import { FormStatus } from "@/shared/types/features/form/form.types";
import { mockProjectForms } from "@/shared/mocks/projectFormsMockData";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { FormSortType } from "../../../components/shared/FormSortDropdown/types";
import ProjectFormsToolbar from "../components/toolbar/ProjectFormsToolbar";
import MobileProjectFormsList from "../components/list/MobileProjectFormsList";
import ProjectFormsGrid from "../components/grid/ProjectFormsGrid";

const ProjectFormsLayout = () => {
  const { isTabletSmallDown } = useResponsive();
  const { search, handleSearch, onSearchChange } = useSearchInput();
  const [selectedStatus, setSelectedStatus] = useState<FormStatus>("draft");
  const [selectedSort, setSelectedSort] = useState<FormSortType>("createdAt");
  const projectForms = mockProjectForms;
  const onSimpleExportForm = useCallback(() => {
    console.log("Exportar ProjectForms: ");
  }, []);

  const onVisualizeChangeHistory = useCallback(() => {
    console.log("Visualizar histórico de mudanças ProjectForms: ");
  }, []);

  return (
    <div className={styles.projectFormsView}>
      <ProjectFormsToolbar
        search={{
          value: search,
          onSearch: handleSearch,
          onSearchChange
        }}
        status={{
          selected: selectedStatus,
          onChange: setSelectedStatus
        }}
        sort={{
          selected: selectedSort,
          onChange: setSelectedSort
        }}

        actions={{
          onSimpleExportForm: onSimpleExportForm,
          onVisualizeChangeHistory: onVisualizeChangeHistory
        }}
      />
      <>
        {
          isTabletSmallDown ? (
            <MobileProjectFormsList projectForms={projectForms} />
          ) :
            (
              <ProjectFormsGrid projectForms={projectForms} />
            )
        }
      </>
    </div>
  );
};

export default ProjectFormsLayout;