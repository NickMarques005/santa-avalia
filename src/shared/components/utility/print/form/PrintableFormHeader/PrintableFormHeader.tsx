import React from "react";
import { PrintableFormHeaderProps } from "./types";
import PrintHeader from "../../core/PrintHeader";
import "@/shared/styles/components/print/form-print.scss";

// Header específico para formulários imprimíveis

const PrintableFormHeader: React.FC<PrintableFormHeaderProps> = ({
  header,
}) => {
  return (
    <PrintHeader
      title={header.title}
      subtitle={header.description}
      bannerUrl={header.bannerUrl}
      imageUrl={header.imageReferenceUrl}
      className="printable-form-header"
    />
  );
};

export default PrintableFormHeader;
PrintableFormHeader.displayName = "PrintableFormHeader";
