import { RecentTimeGroup } from "../../time/time-group.types";
import { EventFolderItem } from "../event/event.item.types";
import { ImportableFormItem } from "../form/form.item.types";

export interface GroupedRecentForms {
  group: RecentTimeGroup;
  label: string;
  forms: ImportableFormItem[];
}

export interface BuilderEventFolder extends EventFolderItem {
  forms: ImportableFormItem[];
}