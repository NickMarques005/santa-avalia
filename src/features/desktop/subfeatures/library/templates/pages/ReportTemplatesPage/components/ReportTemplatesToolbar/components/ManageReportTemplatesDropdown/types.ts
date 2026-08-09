import { ManageReportTemplatesOption } from "@/features/templates/constants/manageReportTemplatesDropdown.options";

export interface ManageReportTemplatesDropdownProps {
  onManageAction: (value: ManageReportTemplatesOption) => void;
}