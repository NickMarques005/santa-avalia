import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";
import { EditResourceTabType } from "@/features/events/constants/editResourceTab.options";

export interface ResourceActionsRendererProps {
  activeTab: EditResourceTabType;
  onCreateResource: (resourceType: EventResourceActionType) => void;
  onAddDisciplineTemplates?: () => void;
}
