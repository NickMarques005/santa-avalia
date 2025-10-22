import React from "react";
import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import SearchButtonInputField from "@/shared/components/input/SearchButtonInputField";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";

import styles from "./TemplatesToolbar.module.scss";
import CreateTemplateButton from "../CreateTemplateButton";
import ManageTemplatesDropdown from "../ManageTemplatesDropdown/component";
import { TemplatesToolbarProps } from "./types";

const iconMap: Record<TemplatesTabType, string> = {
  forms: "RiFileList3Line",
  disciplines: "RiBookOpenLine",
  reports: "FaChartSimple",
};

const placeholderMap: Record<TemplatesTabType, string> = {
  forms: "Buscar templates de formulários...",
  disciplines: "Buscar templates de disciplinas...",
  reports: "Buscar templates de relatórios...",
};

const TemplatesToolbar: React.FC<TemplatesToolbarProps> = ({ currentView, search, onCreateTemplate, onManageAction }) => {
  const icon = iconMap[currentView] ?? "RiFileList3Line";
  const placeholder = placeholderMap[currentView] ?? "Buscar...";

  return (
    <BaseToolbar className={styles.templatesToolbar}>
      <ToolbarRow spacingContent>
        <div className={styles.searchWrapper}>
          <SearchButtonInputField
            placeholder={placeholder}
            onSearch={search.onSearch}
            value={search.value}
            onChange={search.onSearchChange}
          />
        </div>

        <div className={styles.actionGroup}>
          <CreateTemplateButton nameIcon={icon} onCreateTemplate={onCreateTemplate} />
          <ManageTemplatesDropdown onManageAction={onManageAction} />
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default TemplatesToolbar;