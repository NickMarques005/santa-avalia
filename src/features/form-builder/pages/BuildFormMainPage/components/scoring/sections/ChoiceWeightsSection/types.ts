import { ChoiceOptionItem } from "@/shared/types/features/form/form-question-config.types";

export interface ChoiceWeightsSectionProps {
    sectionId: string;
    questionId: string;
    options: ChoiceOptionItem[];
    maxPoints: number;
    onOpenEditor: () => void;
    className?: string;
}