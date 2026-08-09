import { FormUser } from "@/features/form/types/form.types";

// Item de listagem de template de formulári
export interface EditFormTemplateItem {
  id: string;
  title: string;
  description?: string;
  formSnapshotUrl?: string;

  sectionsCount: number;
  fieldCount: number;

  templateAddedBy?: FormUser;
  usageCount?: number;

  createdAt?: string;
  updatedAt?: string;
}
