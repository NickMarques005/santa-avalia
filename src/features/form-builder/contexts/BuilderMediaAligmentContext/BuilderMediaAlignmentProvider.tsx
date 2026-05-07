import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { UIHorizontalAlignment } from "@/shared/types/ui/placement.types";
import { FormQuestion, FormImage } from "@/shared/types/features/form/form-content.types";
import { BuilderMediaAlignmentContext } from "./BuilderMediaAlignmentContext";
import { BuilderMediaAlignmentContextValue, BuilderMediaAlignmentProviderProps } from "./types";
import { AlignableMediaItem } from "../../types/builder-media-aligment.types";

const BuilderMediaAlignmentProvider: React.FC<BuilderMediaAlignmentProviderProps> = ({ children }) => {
    const selectedItem = useFormBuilderStore((s) => s.ui.selectedItem);
    const sections = useFormBuilderStore((s) => s.sections.sections);
    const updateQuestion = useFormBuilderStore((s) => s.updateQuestion);
    const updateImage = useFormBuilderStore((s) => s.updateImage);

    // Verifica se o item selecionado tem mídia alinhável (item question com inline image OU item image)
    const selectedItemWithMedia = useMemo<AlignableMediaItem>(() => {
        if (!selectedItem || !selectedItem.sectionId) {
            return null;
        }

        const section = sections.find((s) => s.id === selectedItem.sectionId);
        if (!section) return null;

        const content = section.content.find((c) => c.id === selectedItem.id);
        if (!content) return null;

        // Caso 1: Item do tipo question com imagem inline
        if (content.type === "question") {
            const question = content as FormQuestion;
            if (question.hasInlineImage && question.inlineImage) {
                return {
                    type: "question",
                    sectionId: selectedItem.sectionId,
                    questionId: selectedItem.id,
                    question,
                };
            }
        }

        // Caso 2: Item do tipo image
        if (content.type === "image") {
            const image = content as FormImage;
            // Verifica se tem imagem configurada
            if (image.image) {
                return {
                    type: "image",
                    sectionId: selectedItem.sectionId,
                    imageId: selectedItem.id,
                    image,
                };
            }
        }

        return null;
    }, [selectedItem, sections]);

    const canAlignMedia = useMemo(() => {
        return selectedItemWithMedia !== null;
    }, [selectedItemWithMedia]);

    const currentAlignment = useMemo<UIHorizontalAlignment | null>(() => {
        if (!selectedItemWithMedia) return null;

        if (selectedItemWithMedia.type === "question") {
            return selectedItemWithMedia.question.inlineImage?.alignment ?? "start";
        }

        if (selectedItemWithMedia.type === "image") {
            return selectedItemWithMedia.image.image?.alignment ?? "start";
        }

        return null;
    }, [selectedItemWithMedia]);

    // Função genérica de alinhamento
    const alignMedia = useCallback(
        (alignment: UIHorizontalAlignment) => {
            if (!selectedItemWithMedia) {
                return;
            }

            // Caso 1: Alinhar imagem inline de questão
            if (selectedItemWithMedia.type === "question") {
                const { sectionId, questionId, question } = selectedItemWithMedia;

                if (!question.inlineImage) {
                    console.warn("Questão não possui dados de imagem inline");
                    return;
                }

                updateQuestion(sectionId, questionId, {
                    inlineImage: {
                        ...question.inlineImage,
                        alignment,
                    },
                });

                console.log(`Imagem inline da questão alinhada: ${alignment}`);
                return;
            }

            // Caso 2: Alinhar item de imagem
            if (selectedItemWithMedia.type === "image") {
                const { sectionId, imageId, image } = selectedItemWithMedia;

                if (!image.image) {
                    console.warn("Item de imagem não possui dados de imagem");
                    return;
                }

                updateImage(sectionId, imageId, {
                    image: {
                        ...image.image,
                        alignment,
                    },
                });

                console.log(`Item de imagem alinhado: ${alignment}`);
                return;
            }
        },
        [selectedItemWithMedia, updateQuestion, updateImage]
    );

    const alignMediaLeft = useCallback(() => {
        alignMedia("start");
    }, [alignMedia]);

    const alignMediaCenter = useCallback(() => {
        alignMedia("center");
    }, [alignMedia]);

    const alignMediaRight = useCallback(() => {
        alignMedia("end");
    }, [alignMedia]);

    const value: BuilderMediaAlignmentContextValue = useMemo(
        () => ({
            alignMediaLeft,
            alignMediaCenter,
            alignMediaRight,
            alignMedia,
            canAlignMedia,
            currentAlignment,
        }),
        [alignMediaLeft, alignMediaCenter, alignMediaRight, alignMedia, canAlignMedia, currentAlignment]
    );

    return (
        <BuilderMediaAlignmentContext.Provider value={value}>
            {children}
        </BuilderMediaAlignmentContext.Provider>
    );
};

export default BuilderMediaAlignmentProvider;