import { z } from "zod";

// Texto vazio ("") vale como "não informado": o form de edição carrega "" quando o evento não tem local, e quem apaga o
// campo também deixa "". Um `.min(1)` aqui rejeitava esse "" com "campo obrigatório" em QUALQUER aba ao salvar (o
// resolver valida o form inteiro). Quem lê trata vazio como ausente (refine do edit, mapEditEventInfoFormToPayload).
export const localSchema = z.object({
  locationName: z.string().trim().optional().nullable(),
  address: z.string().trim().optional().nullable(),
  latitude: z.number().min(-90).max(90).optional().nullable(),
  longitude: z.number().min(-180).max(180).optional().nullable(),
});

export type LocalSchema = z.infer<typeof localSchema>;
