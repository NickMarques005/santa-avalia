import React from "react";
import { PrintPageBreakProps } from "./types";

// Componente para forçar quebra de página na impressão

const PrintPageBreak: React.FC<PrintPageBreakProps> = ({ className = "" }) => {
  return <div className={`print-page-break ${className}`.trim()} />;
};

export default PrintPageBreak;
PrintPageBreak.displayName = "PrintPageBreak";
