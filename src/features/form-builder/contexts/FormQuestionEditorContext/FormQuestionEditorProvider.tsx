import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type { InlineImageData } from "@/shared/types/image/inline-image.types";
import { FormQuestionEditorActions, FormQuestionEditorProviderProps } from "./types";
import { FormQuestionEditorContext } from "./FormQuestionEditorContext";
import {
    FormQuestionType,
    QuestionValidationConfig
} from "@/shared/types/features/form/form-question-config.types";
import { FormQuestion } from "@/shared/types/features/form/form-content.types";

const FormQuestionEditorProvider: React.FC<FormQuestionEditorProviderProps> = ({ children }) => {
    // Store actions
    const sections = useFormBuilderStore((s) => s.sections.sections);
    const storeUpdateQuestion = useFormBuilderStore((s) => s.updateQuestion);
    const storeChangeQuestionType = useFormBuilderStore((s) => s.changeQuestionType);
    const storeToggleQuestionRequired = useFormBuilderStore((s) => s.toggleQuestionRequired);
    const storeDuplicateContent = useFormBuilderStore((s) => s.duplicateContent);
    const storeRemoveContent = useFormBuilderStore((s) => s.removeContent);

    const updateQuestion = useCallback(
        (sectionId: string, questionId: string, updates: Partial<FormQuestion>) => {
            storeUpdateQuestion(sectionId, questionId, updates);
        },
        [storeUpdateQuestion]
    );

    const updateQuestionTitle = useCallback(
        (sectionId: string, questionId: string, title: string) => {
            storeUpdateQuestion(sectionId, questionId, { question: title });
        },
        [storeUpdateQuestion]
    );

    const updateQuestionDescription = useCallback(
        (sectionId: string, questionId: string, description: string) => {
            storeUpdateQuestion(sectionId, questionId, { description });
        },
        [storeUpdateQuestion]
    );

    const updateQuestionPlaceholder = useCallback(
        (sectionId: string, questionId: string, placeholder: string) => {
            storeUpdateQuestion(sectionId, questionId, { placeholder });
        },
        [storeUpdateQuestion]
    );

    const updateQuestionValidation = useCallback(
        (sectionId: string, questionId: string, validation: QuestionValidationConfig) => {
            storeUpdateQuestion(sectionId, questionId, { validation });
        },
        [storeUpdateQuestion]
    );

    const changeQuestionType = useCallback(
        (sectionId: string, questionId: string, newType: FormQuestionType) => {
            storeChangeQuestionType(sectionId, questionId, newType);
        },
        [storeChangeQuestionType]
    );

    const toggleQuestionInlineImage = useCallback(
        (sectionId: string, questionId: string) => {
            // Busca o estado atual da questão
            const section = sections.find((s) => s.id === sectionId);
            const content = section?.content.find((c) => c.id === questionId);

            if (content && content.type === 'question') {
                const question = content as FormQuestion;
                storeUpdateQuestion(sectionId, questionId, {
                    hasInlineImage: !question.hasInlineImage,
                });
            }
        },
        [sections, storeUpdateQuestion]
    );

    const updateQuestionInlineImage = useCallback(
        (sectionId: string, questionId: string, imageData: InlineImageData) => {
            storeUpdateQuestion(sectionId, questionId, { inlineImage: imageData });

            console.log("Atualização da imagem: ", imageData);
        },
        [storeUpdateQuestion]
    );

    const toggleQuestionRequired = useCallback(
        (sectionId: string, questionId: string) => {
            storeToggleQuestionRequired(sectionId, questionId);
        },
        [storeToggleQuestionRequired]
    );

    const duplicateQuestion = useCallback(
        (sectionId: string, questionId: string) => {
            storeDuplicateContent(sectionId, questionId);
        },
        [storeDuplicateContent]
    );

    const removeQuestion = useCallback(
        (sectionId: string, questionId: string) => {
            storeRemoveContent(sectionId, questionId);
        },
        [storeRemoveContent]
    );

    const value = useMemo<FormQuestionEditorActions>(
        () => ({
            updateQuestion,
            updateQuestionTitle,
            updateQuestionDescription,
            updateQuestionPlaceholder,
            updateQuestionValidation,
            changeQuestionType,
            toggleQuestionInlineImage,
            updateQuestionInlineImage,
            toggleQuestionRequired,
            duplicateQuestion,
            removeQuestion,
        }),
        [
            updateQuestion,
            updateQuestionTitle,
            updateQuestionDescription,
            updateQuestionPlaceholder,
            updateQuestionValidation,
            changeQuestionType,
            toggleQuestionInlineImage,
            updateQuestionInlineImage,
            toggleQuestionRequired,
            duplicateQuestion,
            removeQuestion,
        ]
    );

    return (
        <FormQuestionEditorContext.Provider value={value}>
            {children}
        </FormQuestionEditorContext.Provider>
    );
};

export default FormQuestionEditorProvider;