import { useCallback } from "react";
import { ManageFormTemplatesDropdownProps } from "../../FormTemplatesPage/components/toolbar/FormTemplatesToolbar/components/ManageFormTemplatesDropdown/types";
import { ManageFormTemplatesOption } from "@/shared/constants/options/dropdown/templates/manageFormTemplatesDropdown.options";

export const useManageFormTemplatesDropdown = ({
  onExport,
  onArchive,
  onDelete,
}: ManageFormTemplatesDropdownProps) => {
  const handleSelect = useCallback(
    (value: ManageFormTemplatesOption) => {
      switch (value) {
        case "export":
          onExport?.();
          break;
        case "archive":
          onArchive?.();
          break;
        case "delete":
          onDelete?.();
          break;
        default:
          console.warn(`Opção desconhecida: ${value}`);
      }
    },
    [onExport, onArchive, onDelete]
  );

  return { handleSelect };
};