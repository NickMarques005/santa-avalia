import React from "react";
import type { AnswerSpaceSize } from "@/shared/types/print/print.types";
import styles from "./PrintOptionsContent.module.scss";
import { PrintOptionsContentProps } from "./types";
import PrintOptionSection from "../PrintOptionSection";
import PrintOption from "../PrintOption/PrintOption";
import PrintOptionsError from "../PrintOptionsError";
import CustomRadioButtonField from "@/shared/components/controls/input/CustomRadioButtonField";

const PrintOptionsContent: React.FC<PrintOptionsContentProps> = ({
    options,
    onOptionChange,
    error,
}) => {
    return (
        <div className={styles.content}>
            <div className={styles.scrollContent}>
                <div className={styles.optionsList}>
                    <PrintOptionSection title="Layout">
                        <PrintOption
                            checked={options.includeHeader}
                            onChange={(checked) => onOptionChange("includeHeader", checked)}
                            label="Incluir cabeçalho"
                        />
                        <PrintOption
                            checked={options.includeFooter}
                            onChange={(checked) => onOptionChange("includeFooter", checked)}
                            label="Incluir rodapé"
                        />
                        <PrintOption
                            checked={options.pageBreakBetweenSections}
                            onChange={(checked) => onOptionChange("pageBreakBetweenSections", checked)}
                            label="Quebra de página entre seções"
                        />
                    </PrintOptionSection>

                    <PrintOptionSection title="Questões">
                        <PrintOption
                            checked={options.showQuestionNumbers}
                            onChange={(checked) => onOptionChange("showQuestionNumbers", checked)}
                            label="Mostrar numeração"
                        />
                        <PrintOption
                            checked={options.includeDescriptions}
                            onChange={(checked) => onOptionChange("includeDescriptions", checked)}
                            label="Incluir descrições"
                        />
                        <PrintOption
                            checked={options.highlightRequiredQuestions}
                            onChange={(checked) => onOptionChange("highlightRequiredQuestions", checked)}
                            label="Destacar questões obrigatórias"
                        />
                        <PrintOption
                            checked={options.includeImages}
                            onChange={(checked) => onOptionChange("includeImages", checked)}
                            label="Mostrar imagens"
                        />
                    </PrintOptionSection>

                    <PrintOptionSection title="Espaços para Resposta">
                        <PrintOption
                            checked={options.includeAnswerSpaces}
                            onChange={(checked) => onOptionChange("includeAnswerSpaces", checked)}
                            label="Incluir espaços para resposta"
                        />

                        {options.includeAnswerSpaces && (
                            <div className={styles.subOptions}>
                                <label className={styles.subLabel}>Tamanho do espaço:</label>
                                <div className={styles.radioGroup}>
                                    {(["small", "medium", "large"] as AnswerSpaceSize[]).map((size) => {
                                        const optionLabel = size === "small" ? "Pequeno" : size === "medium" ? "Médio" : "Grande";

                                        return (
                                            <CustomRadioButtonField
                                                key={size}
                                                checked={options.answerSpaceSize === size}
                                                onChange={() => onOptionChange("answerSpaceSize", size)}
                                                name="answerSpaceSize"
                                                value={size}
                                                label={optionLabel}
                                                disabled={!options.includeAnswerSpaces}
                                                color="#e81a1a"
                                                ariaLabel={optionLabel}
                                                labelFontSize={"0.85rem"}
                                            />
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </PrintOptionSection>
                </div>
            </div>

            <PrintOptionsError error={error} />
        </div>
    );
};

export default PrintOptionsContent;