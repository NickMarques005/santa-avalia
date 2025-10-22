import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { SimpleReportBuilderButtonProps } from "./types";

const SimpleReportBuilderButton = ({
    handleOpenReportBuilder
}: SimpleReportBuilderButtonProps) => {

  return (
    <SecondaryButton
      onClick={handleOpenReportBuilder}
      text="Gerar Relatório"
      iconLeftName="FaFileLines"
      variant="simple"
    />
  );
};

export default SimpleReportBuilderButton;