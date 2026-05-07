import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import { LuFileText } from "react-icons/lu";
import { SimpleGenerateReportButtonProps } from "./types";

const SimpleGenerateReportButton: React.FC<SimpleGenerateReportButtonProps> = ({ onClick }) => {
  return (
    <Button
      onClick={onClick}
      leftIcon={LuFileText}
      variant="outline"
      scheme={"neutral"}
    >
      Gerar Relatório
    </Button>
  );
};

export default SimpleGenerateReportButton;
