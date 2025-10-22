import React from "react";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";

interface Props {
  onClick: () => void;
}

const SimpleGenerateReportButton: React.FC<Props> = ({ onClick }) => {
  return (
    <SecondaryButton
      onClick={onClick}
      text="Gerar Relatório"
      iconLeftName="FaFileLines"
      variant="simple"
    />
  );
};

export default SimpleGenerateReportButton;