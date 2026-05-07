import { ManageMyFormsOption } from "@/shared/constants/options/dropdown/form/manageMyFormsDropdown.options";
import { useCallback } from "react";

interface UseManageMyFormsDropdownProps {
  onExport?: () => void;
  onImport?: () => void;
  onViewImports?: () => void;
  onDelete?: () => void;
}

export const useManageMyFormsDropdown = ({
  onExport,
  onImport,
  onViewImports,
  onDelete,
}: UseManageMyFormsDropdownProps) => {
  const handleSelect = useCallback(
    (value: ManageMyFormsOption) => {
      switch (value) {
        case "export":
          onExport?.();
          break;
        case "import":
          onImport?.();
          break;
        case "viewImports":
          onViewImports?.();
          break;
        case "delete":
          onDelete?.();
          break;
        default:
          console.warn(`Opção desconhecida: ${value}`);
      }
    },
    [onExport, onImport, onViewImports, onDelete]
  );

  return { handleSelect };
};