import Button from "@/shared/components/controls/toggle/button/Button";
import { SimpleExportReportButtonProps } from "./types";
import { TbFileExport } from "react-icons/tb";

const SimpleExportReportButton = ({
  onClick,
}: SimpleExportReportButtonProps) => {
  return (
    <Button
      variant="outline"
      scheme="neutral"
      onClick={onClick}
      leftIcon={TbFileExport}
    >
      Exportar
    </Button>
  );
};

export default SimpleExportReportButton;
