import { ImportableFormItem } from "@/shared/types/features/form/form.item.types";

export interface GoogleAuthState {
  isAuthenticated: boolean;
  googleForms: ImportableFormItem[];
  hasMore: boolean;
  nextPageToken: string | null;
}