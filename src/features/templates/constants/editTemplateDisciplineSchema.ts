import { z } from "zod";
import { academicResponsibleSchema } from "@/features/disciplines/constants/disciplineDraftSchema";

const templateImageSchema = z
  .object({ url: z.string(), imageId: z.string().nullable() })
  .nullable()
  .optional();

// Campos de conteúdo (DisciplineFieldsForm) + settings comuns aos 3 tipos de
// template (tags/isEditableByOthers — TemplateSettingsSection). Visibilidade
// fica fora: promoção é ação imperativa própria (PATCH .../:id/visibility),
// não faz parte do submit deste form.
export const editTemplateDisciplineSchema = z.object({
  name: z.string().min(1, "Nome obrigatório").max(100, "Máximo de 100 caracteres"),
  description: z.string().max(500, "Máximo de 500 caracteres").optional(),
  academicResponsibles: z.array(academicResponsibleSchema),
  avatarUrl: z.string().nullable().optional(),
  image: templateImageSchema,
  tags: z.array(z.string()),
  isEditableByOthers: z.boolean(),
});

export type EditTemplateDisciplineFormValues = z.infer<
  typeof editTemplateDisciplineSchema
>;
