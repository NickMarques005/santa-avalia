import { ManageReportTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageReportTemplatesDropdown.options";

export interface ManageReportTemplatesDropdownProps {
  onManageAction: (value: ManageReportTemplatesOption) => void;
}