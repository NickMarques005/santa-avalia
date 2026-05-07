import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";

import styles from "./TemplatesToolbar.module.scss";
import CreateTemplateButton from "../CreateTemplateButton";
import ManageTemplatesDropdown from "../ManageTemplatesDropdown/ManageTemplatesDropdown";
import { TemplatesToolbarProps } from "./types";
import { IconType } from "react-icons";
import { RiBookOpenLine, RiFileList3Line } from "react-icons/ri";
import { FaChartSimple } from "react-icons/fa6";

const iconMap: Record<TemplatesTabType, IconType> = {
  forms: RiFileList3Line,
  disciplines: RiBookOpenLine,
  reports: FaChartSimple,
};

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
