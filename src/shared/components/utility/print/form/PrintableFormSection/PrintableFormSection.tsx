import {
  isPrintableImage,
  isPrintableQuestion,
  isPrintableTitleDescription,
} from "@/shared/types/features/form/form-print.types";
import PrintSection from "../../core/PrintSection";
import { PrintableFormSectionProps } from "./types";
import PrintableFormImage from "../PrintableFormImage";
import PrintableFormTitleDescription from "../PrintableFormTitleDescription";
import PrintableFormQuestion from "../PrintableFormQuestion";
import "@/shared/styles/components/print/form-print.scss";

// Renderiza uma seção do formulário com todo seu conteúdo
export const PrintableFormSection: React.FC<PrintableFormSectionProps> = ({
  section,
  options,
}) => {
  return (
    <PrintSection
      title={section.title}
      description={section.description}
      className="printable-form-section"
      pageBreakBefore={options.pageBreakBetweenSections}
      avoidBreak={!options.pageBreakBetweenSections}
    >
      {section.content.map((content) => {
        // Renderiza questão
        if (isPrintableQuestion(content)) {
          return (
            <PrintableFormQuestion
              key={content.id}
              question={content}
              options={options}
            />
          );
        }

        // Renderiza título/descrição
        if (isPrintableTitleDescription(content)) {
          return (
            <PrintableFormTitleDescription key={content.id} item={content} />
          );
        }

        // Renderiza imagem
        if (isPrintableImage(content)) {
          return <PrintableFormImage key={content.id} item={content} />;
        }

        return null;
      })}
    </PrintSection>
  );
};

export default PrintableFormSection;
PrintableFormSection.displayName = "PrintableFormSection";
