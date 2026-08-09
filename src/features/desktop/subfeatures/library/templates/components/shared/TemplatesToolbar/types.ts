import { ManageTemplatesOption } from "@/features/templates/constants/manageTemplatesDropdown.options";
import { TemplatesTabType } from "@/shared/constants/options/tabs/template/desktopTemplatesTab.options";

interface SearchProps {
  value: string;
  onSearch: () => void;
  onSearchChange: (v: string) => void;
};

export interface TemplatesToolbarProps {
  currentView: TemplatesTabType;
  search: SearchProps;
  onCreateTemplate: () => void;
  onManageAction: (value: ManageTemplatesOption) => void;
};
