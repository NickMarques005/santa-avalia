import React, { useRef, useState } from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";
import { useTemplateSelection } from "@/features/templates/contexts/TemplateSelectionContext";

import styles from "./TemplatesToolbar.module.scss";
import CreateTemplateButton from "../CreateTemplateButton";
import CreateTemplateTypePopover from "../CreateTemplateTypePopover";
import ManageTemplatesDropdown from "../ManageTemplatesDropdown/ManageTemplatesDropdown";
import BulkSelectionBar from "./components/BulkSelectionBar";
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
  onCreateTemplateType,
  onManageAction,
}) => {
  const icon = BiSolidCube;
  const placeholder = placeholderMap[currentView] ?? "Buscar templates...";
  const { selectionMode } = useTemplateSelection();

  const [isCreatePopoverOpen, setIsCreatePopoverOpen] = useState(false);
  const createTriggerRef = useRef<HTMLButtonElement>(null);

  const handleSelectCreateType = (type: TemplatesTabType) => {
    setIsCreatePopoverOpen(false);
    onCreateTemplateType(type);
  };

  return (
    <BaseToolbar className={styles.templatesToolbar}>
      {selectionMode ? (
        <BulkSelectionBar />
      ) : (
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
              ref={createTriggerRef}
              icon={icon}
              onCreateTemplate={() => setIsCreatePopoverOpen((prev) => !prev)}
            />
            <CreateTemplateTypePopover
              isOpen={isCreatePopoverOpen}
              onClose={() => setIsCreatePopoverOpen(false)}
              triggerRef={createTriggerRef}
              onSelect={handleSelectCreateType}
            />
            <ManageTemplatesDropdown onManageAction={onManageAction} />
          </div>
        </ToolbarRow>
      )}
    </BaseToolbar>
  );
};

export default TemplatesToolbar;
