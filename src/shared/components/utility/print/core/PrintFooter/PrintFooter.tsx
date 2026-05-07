import React from "react";
import { PrintFooterProps } from "./types";

// Footer genérico para documentos imprimíveis
const PrintFooter: React.FC<PrintFooterProps> = ({
  text,
  generatedAt,
  documentId,
  className = "",
  children,
}) => {
  return (
    <footer className={`print-footer ${className}`.trim()}>
      {children ? (
        children
      ) : (
        <div className="print-footer-content">
          {text && <p className="print-footer-text">{text}</p>}
          <div className="print-footer-metadata">
            {generatedAt && (
              <span className="print-footer-date">
                Gerado em: {generatedAt}
              </span>
            )}
            {documentId && (
              <span className="print-footer-id">ID: {documentId}</span>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};

export default PrintFooter;
PrintFooter.displayName = "PrintFooter";