import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import TemplateFilterOwnershipGroup from "@/features/templates/components/TemplateFilterOwnershipGroup";
import { templateSortDropdownOptions } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import styles from "./DisciplineTemplatesToolbar.module.scss";
import { DisciplineTemplatesToolbarProps } from "./types";
import { MdSort } from "react-icons/md";

const DisciplineTemplatesToolbar: React.FC<DisciplineTemplatesToolbarProps> = ({
  sort,
  ownership,
}) => {
  return (
    <BaseToolbar>
      <ToolbarRow spacingContent wrap>
        <div className={styles.actionGroup}>
          <TemplateFilterOwnershipGroup
            options={ownership.options}
            selected={ownership.selected}
            onChange={ownership.onChange}
          />
        </div>

        <div className={styles.actionGroup}>
          <SelectDropdown
            options={templateSortDropdownOptions}
            selected={sort.selected}
            onChange={sort.onChange}
            placeholder="Ordenar"
            icon={MdSort}
          />
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default DisciplineTemplatesToolbar;
