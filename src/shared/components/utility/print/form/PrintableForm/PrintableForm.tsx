import React from "react";
import { PrintableFormProps } from "./types";
import PrintContainer from "../../core/PrintContainer";
import PrintPageBreak from "../../core/PrintPageBreak";
import PrintFooter from "../../core/PrintFooter";
import PrintableFormHeader from "../PrintableFormHeader";
import PrintableFormSection from "../PrintableFormSection";
import "@/shared/styles/components/print/form-print.scss";

// Componente principal para renderizar formulário imprimível
export const PrintableForm: React.FC<PrintableFormProps> = ({
  form,
  options,
}) => {
  return (
    <PrintContainer id="printable-form-root">
      {options.includeHeader && form.header && (
        <PrintableFormHeader header={form.header} />
      )}

      {/* Seções */}
      <div className="printable-form-sections">
        {form.sections.map((section, index) => (
          <React.Fragment key={section.id}>
            {options.pageBreakBetweenSections && index > 0 && (
              <PrintPageBreak />
            )}

            <PrintableFormSection section={section} options={options} />
          </React.Fragment>
        ))}
      </div>

      {options.includeFooter && (
        <PrintFooter
          generatedAt={form.metadata.generatedAt}
          documentId={form.metadata.formId}
          className="printable-form-footer"
        />
      )}
    </PrintContainer>
  );
};

export default PrintableForm;
PrintableForm.displayName = "PrintableForm";
