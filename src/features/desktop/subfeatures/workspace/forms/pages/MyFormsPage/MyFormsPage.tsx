import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import styles from "./MyFormsPage.module.scss";
import { useCallback, useState } from "react";
import { mockMyForms } from "@/shared/mocks/myFormsMockData";
import { FormStatus } from "@/shared/types/features/form/form.types";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { FormSortType } from "@/features/desktop/subfeatures/workspace/forms/components/shared/FormSortDropdown/types";
import MyFormsToolbar from "@/features/desktop/subfeatures/workspace/forms/pages/MyFormsPage/components/MyFormsToolbar/MyFormsToolbar";
import MobileMyFormsList from "@/features/desktop/subfeatures/workspace/forms/pages/MyFormsPage/components/MobileMyFormsList";
import MyFormsGrid from "@/features/desktop/subfeatures/workspace/forms/pages/MyFormsPage/components/MyFormsGrid/MyFormsGrid";

const MyFormsPage = () => {
  const { isTabletSmallDown } = useResponsive();
  const { search, handleSearch, onSearchChange } = useSearchInput();
  const [selectedSort, setSelectedSort] = useState<FormSortType>("createdAt");
  const [selectedStatus, setSelectedStatus] = useState<FormStatus>("draft");
  const myForms = mockMyForms;

  const onCreateForm = useCallback(() => {
    console.log("Criar Formulário: ");
  }, []);

  const onAttachToProject = useCallback(() => {
    console.log("Anexar a Projeto");
  }, []);

  const onManageMyFormsOptions = useCallback((value: string) => {
    console.log("Gerenciar MyForms: ", value);
  }, []);

  return (
    <div className={styles.myFormsView}>
      <MyFormsToolbar
        search={{
          value: search,
          onSearch: handleSearch,
          onSearchChange,
        }}
        status={{
          selected: selectedStatus,
          onChange: setSelectedStatus,
        }}
        actions={{
          onCreateForm: onCreateForm,
          onAttachToProject: onAttachToProject,
          onManageOptions: onManageMyFormsOptions,
        }}
        sort={{
          selected: selectedSort,
          onChange: setSelectedSort,
        }}
      />
      <>
        {isTabletSmallDown ? (
          <MobileMyFormsList myForms={myForms} />
        ) : (
          <MyFormsGrid myForms={myForms} />
        )}
      </>
    </div>
  );
};

export default MyFormsPage;
