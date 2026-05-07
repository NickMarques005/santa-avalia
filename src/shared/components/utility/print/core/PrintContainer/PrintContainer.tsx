import React from "react";
import { PrintContainerProps } from "./types";

// Container principal para documentos imprimíveis
const PrintContainer: React.FC<PrintContainerProps> = ({
  children,
  className = "",
  id = "print-container",
}) => {
  return (
    <div id={id} className={`print-container ${className}`.trim()}>
      {children}
    </div>
  );
};

export default PrintContainer;

PrintContainer.displayName = "PrintContainer";