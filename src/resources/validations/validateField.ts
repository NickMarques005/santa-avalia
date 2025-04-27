import { ZodType, ZodObject, ZodRawShape, ZodTypeAny, ZodEffects, z } from "zod";

// Função para validar um campo específico de um objeto usando Zod.
export const validateField = (
    schema: z.ZodObject<any>, // Espera um schema do Zod
    field: string, 
    formData: any
) => {
    try {
        const fieldSchema = schema.pick({ [field]: true }); // Pega o campo específico do schema
        fieldSchema.parse({ [field]: formData[field] }); // Valida o campo
        return ''; // Se não houver erro, retorna uma string vazia
    } catch (err) {
        if (err instanceof z.ZodError) {
            return err.errors[0]?.message || 'Erro desconhecido'; // Retorna a mensagem de erro
        }
        return 'Erro na validação';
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