import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import { ProjectFormsToolbarProps } from "./types";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import styles from "./ProjectFormsToolbar.module.scss";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import FormStatusDropdown from "../../../../components/shared/FormStatusDropdown";
import FormSortDropdown from "../../../../components/shared/FormSortDropdown/FormSortDropdown";
import VisualizeChangeHistoryButton from "./components/VisualizeChangeHistoryButton";
import SimpleExportFormButton from "./components/SimpleExportFormButton";

const ProjectFormsToolbar = ({
  search,
  status,
  sort,
  actions,
}: ProjectFormsToolbarProps) => {
  return (
    <BaseToolbar>
      <ToolbarRow spacingContent>
        <div className={styles.searchWrapper}>
          <SearchButtonInputField
            placeholder={"Buscar formulários..."}
            onSearch={search.onSearch}
            value={search.value}
            onChange={search.onSearchChange}
          />
        </div>
        <div className={styles.actionGroup}>
          <VisualizeChangeHistoryButton
            onClick={actions.onVisualizeChangeHistory}
          />
          <SimpleExportFormButton onClick={actions.onSimpleExportForm} />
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

export default ProjectFormsToolbar;
