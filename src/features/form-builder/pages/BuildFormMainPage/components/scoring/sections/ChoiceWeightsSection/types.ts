import { ChoiceOptionItem } from "@/features/form/types/form-question-config.types";

export interface ChoiceWeightsSectionProps {
    sectionId: string;
    questionId: string;
    options: ChoiceOptionItem[];
    maxPoints: number;
    onOpenEditor: () => void;
    className?: string;
}