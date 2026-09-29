import {
    ChoiceOptionItem,
    FormQuestionType,
} from "@/features/form/types/form-question-config.types";

export interface ChoiceWeightsSectionProps {
    sectionId: string;
    questionId: string;
    questionType: FormQuestionType;
    options: ChoiceOptionItem[];
    maxPoints: number;
    onOpenEditor: () => void;
    className?: string;
}