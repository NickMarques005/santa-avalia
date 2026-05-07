// features/.../templates/discipline/toolbar/DisciplineTemplatesToolbar.tsx
import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import styles from "./DisciplineTemplatesToolbar.module.scss";
import { DisciplineTemplatesToolbarProps } from "./types";
import TemplateSortDropdown from "../../../../components/shared/TemplateSortDropdown";

const DisciplineTemplatesToolbar: React.FC<DisciplineTemplatesToolbarProps> = ({
  search,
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

export default DisciplineTemplatesToolbar;
