import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import { MyFormsToolbarProps } from "./types";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import styles from "./MyFormsToolbar.module.scss";
import SearchButtonInputField from "@/shared/components/input/SearchButtonInputField";
import { AttachFormToProjectButton } from "./components/AttachFormToProjectButton/component";
import FormSortDropdown from "../../../../../components/shared/FormSortDropdown/component";
import CreateFormButton from "./components/CreateFormButton";
import ManageMyFormsDropdown from "../../shared/ManageMyFormsDropdown/component";
import FormStatusDropdown from "../../../../../components/shared/FormStatusDropdown";

const MyFormsToolbar = ({
  search,
  actions,
  status,
  sort
}: MyFormsToolbarProps) => {
  return (
    <BaseToolbar>
      <ToolbarRow spacingContent>
        <div className={styles.searchWrapper}>
          <SearchButtonInputField
            placeholder={"Buscar meus formulários..."}
            onSearch={search.onSearch}
            value={search.value}
            onChange={search.onSearchChange}
          />
        </div>
        <div className={styles.actionGroup}>
          <CreateFormButton onClick={actions.onCreateForm} />
          <AttachFormToProjectButton onClick={actions.onAttachToProject} />
          <ManageMyFormsDropdown />
        </div>
      </ToolbarRow>
      <ToolbarRow>
        <FormStatusDropdown selected={status.selected} onChange={status.onChange} />
        <FormSortDropdown selected={sort.selected} onChange={sort.onChange}  />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default MyFormsToolbar;