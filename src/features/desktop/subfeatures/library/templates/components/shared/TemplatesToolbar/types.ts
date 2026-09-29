import { ManageTemplatesOption } from "@/features/templates/constants/manageTemplatesDropdown.options";
import { TemplatesTabType } from "@/features/templates/constants/desktopTemplatesTab.options";

interface SearchProps {
  value: string;
  onSearch: () => void;
  onSearchChange: (v: string) => void;
};

export interface TemplatesToolbarProps {
  currentView: TemplatesTabType;
  search: SearchProps;
  onCreateTemplateType: (type: TemplatesTabType) => void;
  onManageAction: (value: ManageTemplatesOption) => void;
};
