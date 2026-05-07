import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import styles from "./ProjectFormsPage.module.scss";
import { useCallback, useState } from "react";
import { FormStatus } from "@/shared/types/features/form/form.types";
import { mockProjectForms } from "@/shared/mocks/projectFormsMockData";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { FormSortType } from "@/features/desktop/subfeatures/workspace/forms/components/shared/FormSortDropdown/types";
import ProjectFormsToolbar from "@/features/desktop/subfeatures/workspace/forms/pages/ProjectFormsPage/components/ProjectFormsToolbar";
import MobileProjectFormsList from "@/features/desktop/subfeatures/workspace/forms/pages/ProjectFormsPage/components/MobileProjectFormsList";
import ProjectFormsGrid from "@/features/desktop/subfeatures/workspace/forms/pages/ProjectFormsPage/components/ProjectFormsGrid";

const ProjectFormsPage = () => {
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
          onSearchChange,
        }}
        status={{
          selected: selectedStatus,
          onChange: setSelectedStatus,
        }}
        sort={{
          selected: selectedSort,
          onChange: setSelectedSort,
        }}
        actions={{
          onSimpleExportForm: onSimpleExportForm,
          onVisualizeChangeHistory: onVisualizeChangeHistory,
        }}
      />
      <>
        {isTabletSmallDown ? (
          <MobileProjectFormsList projectForms={projectForms} />
        ) : (
          <ProjectFormsGrid projectForms={projectForms} />
        )}
      </>
    </div>
  );
};

export default ProjectFormsPage;
