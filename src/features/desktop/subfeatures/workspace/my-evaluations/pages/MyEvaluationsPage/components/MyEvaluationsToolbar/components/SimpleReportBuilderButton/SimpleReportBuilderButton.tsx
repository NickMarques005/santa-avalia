import Button from "@/shared/components/controls/toggle/button/Button";
import { SimpleReportBuilderButtonProps } from "./types";
import { LuFileText } from "react-icons/lu";

const SimpleReportBuilderButton = ({
  handleOpenReportBuilder,
}: SimpleReportBuilderButtonProps) => {
  return (
    <Button
      scheme="neutral"
      variant="outline"
      leftIcon={LuFileText}
      onClick={handleOpenReportBuilder}
    >
      Gerar Relatório
    </Button>
  );
};

export default SimpleReportBuilderButton;
