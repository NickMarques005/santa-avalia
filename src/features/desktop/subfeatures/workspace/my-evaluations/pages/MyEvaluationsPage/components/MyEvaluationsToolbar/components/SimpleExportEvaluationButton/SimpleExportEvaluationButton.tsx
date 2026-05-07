import Button from "@/shared/components/controls/toggle/button/Button";
import { SimpleExportEvaluationButtonProps } from "./types";
import { LuDownload } from "react-icons/lu";

const SimpleExportEvaluationButton = ({
  onClick,
}: SimpleExportEvaluationButtonProps) => {
  return (
    <Button
      scheme="neutral"
      variant="outline"
      leftIcon={LuDownload}
      onClick={onClick}
    >
      Exportar
    </Button>
  );
};

export default SimpleExportEvaluationButton;
