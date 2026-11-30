import {
    ChoiceOptionItem,
    FormQuestionType,
} from "@/shared/types/form/form-question-config.types";

export interface ChoiceWeightsSectionProps {
    sectionId: string;
    questionId: string;
    questionType: FormQuestionType;
    options: ChoiceOptionItem[];
    maxPoints: number;
    onOpenEditor: () => void;
    className?: string;
}