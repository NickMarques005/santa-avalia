import React from "react";
import { PrintSectionProps } from "./types";

// Seção genérica para documentos imprimíveis
// Reutilizável para diferentes tipos de documentos
export const PrintSection: React.FC<PrintSectionProps> = ({
  title,
  description,
  children,
  className = "",
  pageBreakBefore = false,
  pageBreakAfter = false,
  avoidBreak = false,
}) => {
  const classes = [
    "print-section",
    className,
    pageBreakBefore && "page-break-before",
    pageBreakAfter && "page-break-after",
    avoidBreak && "avoid-break",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={classes}>
      {(title || description) && (
        <div className="print-section-header">
          {title && <h2 className="print-section-title">{title}</h2>}
          {description && (
            <p className="print-section-description">{description}</p>
          )}
        </div>
      )}
      <div className="print-section-content">{children}</div>
    </section>
  );
};

export default PrintSection;
PrintSection.displayName = "PrintSection";
