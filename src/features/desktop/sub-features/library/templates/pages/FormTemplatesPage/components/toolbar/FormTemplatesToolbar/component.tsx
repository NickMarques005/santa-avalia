import React from "react";
import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import styles from "./FormTemplatesToolbar.module.scss";
import { FormTemplatesToolbarProps } from "./types";
import TemplateSortDropdown from "../../../../../components/shared/TemplateSortDropdown";

const FormTemplatesToolbar: React.FC<FormTemplatesToolbarProps> = ({
  sort,
  actions
}) => {
  return (
    <BaseToolbar>
      <ToolbarRow spacingContent>
        <div className={styles.actionGroup}>
          <TemplateSortDropdown selected={sort.selected} onChange={sort.onChange} />
        </div>
        <div className={styles.actionGroup}>

        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default FormTemplatesToolbar;