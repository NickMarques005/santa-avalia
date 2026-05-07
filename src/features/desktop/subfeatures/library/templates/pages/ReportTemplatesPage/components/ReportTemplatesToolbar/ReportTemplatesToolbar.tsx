import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import styles from "./ReportTemplatesToolbar.module.scss";
import TemplateSortDropdown from "../../../../components/shared/TemplateSortDropdown";
import { ReportTemplatesToolbarProps } from "./types";

const ReportTemplatesToolbar: React.FC<ReportTemplatesToolbarProps> = ({
  sort,
  actions,
}) => {
  return (
    <BaseToolbar>
      <ToolbarRow spacingContent>
        <TemplateSortDropdown
          selected={sort.selected}
          onChange={sort.onChange}
        />
        <div className={styles.actionGroup}></div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default ReportTemplatesToolbar;
