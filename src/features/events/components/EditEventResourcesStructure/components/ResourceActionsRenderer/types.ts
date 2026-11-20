import { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";
import { EditResourceTabType } from "@/features/events/constants/editResourceTab.options";
import type { ImportResourceKind } from "@/features/resource-import/constants/importTemplates";

export interface ResourceActionsRendererProps {
  activeTab: EditResourceTabType;
  onCreateResource: (resourceType: EventResourceActionType) => void;
  onAddDisciplineTemplates?: () => void;
  onImportResources?: (kind: ImportResourceKind) => void;
}
