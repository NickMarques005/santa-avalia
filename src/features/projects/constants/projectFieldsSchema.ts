import { z } from "zod";

const projectImageSchema = z
  .object({ url: z.string(), imageId: z.string().nullable() })
  .nullable()
  .optional();

// Campos "básicos" de um projeto — nome/descrição/imagem/equipe, editáveis
// tanto na criação quanto na edição (sidebar "Editar informações"). Baixo
// risco pelo RDN — sempre livres, mesmo com isPublished: true. disciplineIds
// NÃO entra aqui (é um painel separado, "Anexar Disciplinas").
export const projectGroupMemberSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Nome obrigatório").max(150, "Máximo de 150 caracteres"),
  email: z.union([z.string().email("Email inválido"), z.literal("")]).nullable().optional(),
  ra: z.string().max(50, "Máximo de 50 caracteres").nullable().optional(),
  avatar: z.string().nullable().optional(),
  avatarImageId: z.string().nullable().optional(),
  isLeader: z.boolean().optional(),
});

export type ProjectGroupMemberFieldValue = z.infer<typeof projectGroupMemberSchema>;

// Backend exige ao menos 1 membro (CreateProjectDto.groupMembers.min(1)).
export const projectBasicFieldsSchema = z.object({
  name: z.string().min(1, "Nome obrigatório").max(150, "Máximo de 150 caracteres"),
  description: z.string().max(1000, "Máximo de 1000 caracteres").optional(),
  avatarUrl: z.string().nullable().optional(),
  image: projectImageSchema,
  groupMembers: z
    .array(projectGroupMemberSchema)
    .min(1, "Adicione ao menos um membro ao grupo"),
});

export type ProjectBasicFieldsValues = z.infer<typeof projectBasicFieldsSchema>;

export const DEFAULT_PROJECT_BASIC_FIELDS: ProjectBasicFieldsValues = {
  name: "",
  description: "",
  avatarUrl: undefined,
  image: null,
  groupMembers: [],
};
