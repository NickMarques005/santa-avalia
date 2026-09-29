import { z } from "zod";
import { basicInfoSchema } from "./basicInfoLayerSchema";
import { localSchema } from "./localLayerSchema";
import { editPeriodSchema } from "./editPeriodLayerSchema";

// Shape puro (ZodObject) — mantido separado do .refine() abaixo porque
// .refine() devolve um ZodEffects, que não satisfaz AnyZodObject (perde
// .shape/.pick/.extend). Consumidores que só precisam introspectar o shape
// (ex: useRequiredFields) devem importar essa versão, não a de baixo.
export const editEventInfoObjectSchema = z
  .object({})
  .merge(basicInfoSchema)
  .extend({
    // contrato: 3–120 chars (basicInfoSchema só define o mínimo, usado pelo create)
    name: z.string().min(3, "Nome muito curto").max(120, "Nome muito longo"),
    description: z.string().optional().nullable(),
  })
  .merge(localSchema)
  .extend({
    period: editPeriodSchema,
  });

// Schema de validação da edição das informações do evento — versão com
// .refine(), usada pra validação de verdade (zodResolver/safeParse).
export const editEventInfoSchema = editEventInfoObjectSchema
  .refine((data) => (data.latitude == null) === (data.longitude == null), {
    message: "Latitude e longitude devem ser fornecidas juntas.",
    path: ["latitude"],
  })
  // se já existe endereço ou coordenadas, o nome do local passa a ser
  // obrigatório — não faz sentido ter "onde" sem o "o quê" (locationName
  // sozinho continua opcional quando não há nenhum dado de local ainda).
  .refine(
    (data) => {
      const hasLocationData =
        Boolean(data.address) || data.latitude != null || data.longitude != null;
      return !hasLocationData || Boolean(data.locationName);
    },
    {
      message: "Informe o nome do local — obrigatório quando há endereço ou coordenadas definidos.",
      path: ["locationName"],
    },
  );

export type EditEventInfoFormValues = z.infer<typeof editEventInfoSchema>;
export type EditEventInfoSchemaType = typeof editEventInfoSchema;
