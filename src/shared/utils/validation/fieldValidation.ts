import { z, ZodTypeAny, AnyZodObject } from "zod";

// Verifica se um campo de um ZodObject é obrigatório, usando o próprio schema
// como fonte da verdade — evita divergência entre validação e indicação visual (*)
// Limitação: não cobre obrigatoriedade condicional feita via .superRefine ou
// discriminated union; nesses casos passe `required` manualmente no componente.
export function isFieldRequired<T extends AnyZodObject>(
  schema: T,
  field: keyof z.infer<T> & string,
): boolean {
  const shape = schema.shape as Record<string, ZodTypeAny>;
  const fieldSchema = shape[field];
  if (!fieldSchema) return false;

  // isOptional() cobre .optional() e .nullish(); .nullable() sozinho
  // continua contando como obrigatório (precisa existir, pode ser null)
  return !fieldSchema.isOptional();
}
