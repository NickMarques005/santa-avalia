import { FormImage, FormQuestion } from "@/shared/types/features/form/form-content.types";

// Tipo para representar qual item tem mídia alinhável
export type AlignableMediaItem = 
  | { type: "question"; sectionId: string; questionId: string; question: FormQuestion }
  | { type: "image"; sectionId: string; imageId: string; image: FormImage }
  | null;