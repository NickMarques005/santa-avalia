import { RecentTimeGroup } from "../../../shared/types/time/time-group.types";
import { EventFolderItem } from "../../events/types/event.item.types";
import { ImportableFormItem } from "../../form/types/form.item.types";

export interface GroupedRecentForms {
  group: RecentTimeGroup;
  label: string;
  forms: ImportableFormItem[];
}

export interface BuilderEventFolder extends EventFolderItem {
  forms: ImportableFormItem[];
}