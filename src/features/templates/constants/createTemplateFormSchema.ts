import { z } from "zod";

// Metadados escolhidos pelo usuário ao criar um FormTemplate a partir de um
// form existente (CreateFormTemplateFloatingPanel) — espelha
// editTemplateFormSchema, com `visibility` no lugar de `isEditableByOthers`
// (só é possível escolher na criação; depois vira ação de promoção).
export const createTemplateFormSchema = z.object({
  title: z.string().min(1, "Título obrigatório").max(200, "Máximo de 200 caracteres"),
  description: z.string().max(2000, "Máximo de 2000 caracteres").optional(),
  tags: z.array(z.string()),
  visibility: z.enum(["personal", "shared", "global"]),
});

export type CreateTemplateFormFormValues = z.infer<typeof createTemplateFormSchema>;

export const DEFAULT_CREATE_TEMPLATE_FORM_FIELDS: CreateTemplateFormFormValues = {
  title: "",
  description: "",
  tags: [],
  visibility: "personal",
};
