import { ImportableFormItem } from "@/features/form/types/form.item.types";

export interface GoogleAuthState {
  isAuthenticated: boolean;
  googleForms: ImportableFormItem[];
  hasMore: boolean;
  nextPageToken: string | null;
}