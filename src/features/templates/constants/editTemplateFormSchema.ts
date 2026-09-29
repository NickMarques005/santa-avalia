import { z } from "zod";

// Edição de metadados de um FormTemplate já existente — decisão de escopo:
// só título/descrição/tags/isEditableByOthers (TemplateSettingsSection).
// `sections` não é editável por aqui — o backend nem aceita esse campo em
// updateFormTemplateService (ver RDN Templates, decisão "editar = só metadados").
export const editTemplateFormSchema = z.object({
  title: z.string().min(1, "Título obrigatório").max(200, "Máximo de 200 caracteres"),
  description: z.string().max(2000, "Máximo de 2000 caracteres").optional(),
  tags: z.array(z.string()),
  isEditableByOthers: z.boolean(),
});

export type EditTemplateFormFormValues = z.infer<typeof editTemplateFormSchema>;
