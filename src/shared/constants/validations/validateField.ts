import { ZodObject, ZodRawShape, ZodTypeAny, ZodEffects, z } from "zod";

// Função para validar um campo específico de um objeto usando Zod.
export const validateField = (
  schema: ZodObject<any> | ZodEffects<ZodObject<any>>,
  field: string,
  formData: any
): string => {
  try {
    // Se for ZodEffects, extrai o schema original
    const baseSchema =
      schema instanceof z.ZodEffects ? schema._def.schema : schema;

    const fieldSchema = baseSchema.pick({ [field]: true });
    fieldSchema.parse({ [field]: formData[field] });
    return "";
  } catch (err) {
    if (err instanceof z.ZodError) {
      return err.errors[0]?.message || "Erro desconhecido";
    }
    return "Erro na validação";
  }
};

// Função para validar todos os campos de um formulário de uma vez.
export const validateForm = <T extends ZodRawShape>(
    schema: ZodObject<T, any, ZodTypeAny> | ZodEffects<ZodObject<T, any, ZodTypeAny>>,  // Aceita tanto ZodObject quanto ZodEffects
    values: { [K in keyof T]: any }  // O objeto com os valores a serem validados
) => {
    // Fazemos a validação do formulário inteiro com o método `safeParse`.
    const result = schema.safeParse(values);

    // Se a validação falhar, retornamos os erros detalhados de cada campo.
    if (!result.success) {
        return result.error.flatten().fieldErrors;
    }

    return {};
};

/**
 * Valida todos os refines que afetam um campo específico.
 */
export const validateRefinesForField = (
  schema: ZodObject<any> | ZodEffects<ZodObject<any>>,
  field: string,
  formData: Record<string, any>
): string => {
  const result = schema.safeParse(formData);

  if (result.success) return "";

  const fieldErrors = result.error.flatten().fieldErrors;

  return fieldErrors[field]?.[0] ?? "";
};