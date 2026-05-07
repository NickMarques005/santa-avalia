import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import { MyFormsToolbarProps } from "./types";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import styles from "./MyFormsToolbar.module.scss";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import FormSortDropdown from "../../../../components/shared/FormSortDropdown/FormSortDropdown";
import CreateFormButton from "./components/CreateFormButton";
import FormStatusDropdown from "../../../../components/shared/FormStatusDropdown";
import ManageMyFormsDropdown from "../ManageMyFormsDropdown";
import AttachFormToProjectButton from "./components/AttachFormToProjectButton";

const MyFormsToolbar = ({
  search,
  actions,
  status,
  sort,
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
        <FormStatusDropdown
          selected={status.selected}
          onChange={status.onChange}
        />
        <FormSortDropdown selected={sort.selected} onChange={sort.onChange} />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default MyFormsToolbar;
