import { z } from "zod";

// Metadados escolhidos pelo usuário ao criar um TemplateDiscipline a partir
// de uma disciplina existente (CreateDisciplineTemplateFloatingPanel) —
// espelha createTemplateFormSchema, com os limites de
// editTemplateDisciplineSchema (name/description proporcionais ao DTO do
// backend: 100/500, vs 200/2000 de form).
export const createTemplateDisciplineSchema = z.object({
  name: z.string().min(1, "Nome obrigatório").max(100, "Máximo de 100 caracteres"),
  description: z.string().max(500, "Máximo de 500 caracteres").optional(),
  tags: z.array(z.string()),
  visibility: z.enum(["personal", "shared", "global"]),
});

export type CreateTemplateDisciplineFormValues = z.infer<typeof createTemplateDisciplineSchema>;

export const DEFAULT_CREATE_TEMPLATE_DISCIPLINE_FIELDS: CreateTemplateDisciplineFormValues = {
  name: "",
  description: "",
  tags: [],
  visibility: "personal",
};
