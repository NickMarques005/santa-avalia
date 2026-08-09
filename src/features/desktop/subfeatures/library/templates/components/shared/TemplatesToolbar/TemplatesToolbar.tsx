import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";

import styles from "./TemplatesToolbar.module.scss";
import CreateTemplateButton from "../CreateTemplateButton";
import ManageTemplatesDropdown from "../ManageTemplatesDropdown/ManageTemplatesDropdown";
import { TemplatesToolbarProps } from "./types";
import { BiSolidCube } from "react-icons/bi";

const placeholderMap: Record<TemplatesTabType, string> = {
  forms: "Buscar templates de formulários...",
  disciplines: "Buscar templates de disciplinas...",
  reports: "Buscar templates de relatórios...",
};

const TemplatesToolbar: React.FC<TemplatesToolbarProps> = ({
  currentView,
  search,
  onCreateTemplate,
  onManageAction,
}) => {
  const icon = BiSolidCube;
  const placeholder = placeholderMap[currentView] ?? "Buscar templates...";

  return (
    <BaseToolbar className={styles.templatesToolbar}>
      <ToolbarRow spacingContent wrap>
        <div className={styles.searchWrapper}>
          <SearchDynamicInputField
            placeholder={placeholder}
            value={search.value}
            onChange={search.onSearchChange}
          />
        </div>

        <div className={styles.actionGroup}>
          <CreateTemplateButton
            icon={icon}
            onCreateTemplate={onCreateTemplate}
          />
          <ManageTemplatesDropdown onManageAction={onManageAction} />
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default TemplatesToolbar;
