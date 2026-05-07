import Button from "@/shared/components/controls/toggle/button/Button/Button";
import { SimpleExportFormButtonProps } from "./types";
import { TbFileExport } from "react-icons/tb";

const SimpleExportFormButton = ({ onClick }: SimpleExportFormButtonProps) => {
  return (
    <Button
      variant="filled"
      scheme="neutral"
      onClick={onClick}
      leftIcon={TbFileExport}
    >
      Exportar
    </Button>
  );
};

export default SimpleExportFormButton;
