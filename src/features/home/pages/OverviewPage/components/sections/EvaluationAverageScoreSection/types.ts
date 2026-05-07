import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

export interface EvaluationAverageScoreSectionProps {
    /**
     * IDs dos 6 eventos mais recentes — vindos do backend pelo componente pai.
     * Esses são os eventos pré-selecionados ao montar o card.
     */
    recentEventIds: string[];
    /**
     * Lista completa de eventos disponíveis para o ComboBox.
     * Também vinda do backend pelo componente pai.
     */
    availableEvents: SelectDropdownOption<string>[];
}