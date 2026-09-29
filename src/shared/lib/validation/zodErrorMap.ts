import { z, ZodIssueCode } from "zod";

// Error map global do Zod em pt-BR — sem isso, qualquer schema sem message
// customizada vaza o texto padrão em inglês
// Registrado uma única vez e importado por efeito
// colateral no bootstrap do app, antes de qualquer schema rodar.
const zodErrorMapPtBR: z.ZodErrorMap = (issue, ctx) => {
  switch (issue.code) {
    case ZodIssueCode.invalid_type: {
      if (issue.received === "undefined" || issue.received === "null") {
        return { message: "Campo obrigatório." };
      }
      return { message: "Tipo de valor inválido." };
    }

    case ZodIssueCode.invalid_string: {
      switch (issue.validation) {
        case "email":
          return { message: "E-mail inválido." };
        case "url":
          return { message: "URL inválida." };
        case "uuid":
          return { message: "Identificador inválido." };
        case "datetime":
          return { message: "Data e hora inválidas." };
        default:
          return { message: "Formato inválido." };
      }
    }

    case ZodIssueCode.too_small: {
      if (issue.type === "string") {
        return issue.minimum === 1
          ? { message: "Campo obrigatório." }
          : { message: `Deve ter pelo menos ${issue.minimum} caracteres.` };
      }
      if (issue.type === "number") {
        return {
          message: issue.inclusive
            ? `Deve ser maior ou igual a ${issue.minimum}.`
            : `Deve ser maior que ${issue.minimum}.`,
        };
      }
      if (issue.type === "array") {
        return { message: `Selecione pelo menos ${issue.minimum} item(ns).` };
      }
      if (issue.type === "date") {
        return { message: "Data muito antiga." };
      }
      return { message: "Valor muito pequeno." };
    }

    case ZodIssueCode.too_big: {
      if (issue.type === "string") {
        return { message: `Deve ter no máximo ${issue.maximum} caracteres.` };
      }
      if (issue.type === "number") {
        return {
          message: issue.inclusive
            ? `Deve ser menor ou igual a ${issue.maximum}.`
            : `Deve ser menor que ${issue.maximum}.`,
        };
      }
      if (issue.type === "array") {
        return { message: `Selecione no máximo ${issue.maximum} item(ns).` };
      }
      if (issue.type === "date") {
        return { message: "Data muito distante." };
      }
      return { message: "Valor muito grande." };
    }

    case ZodIssueCode.invalid_enum_value:
      return { message: "Selecione uma opção válida." };

    case ZodIssueCode.invalid_date:
      return { message: "Data inválida." };

    case ZodIssueCode.invalid_literal:
      return { message: "Valor inválido." };

    case ZodIssueCode.not_multiple_of:
      return { message: `Deve ser múltiplo de ${issue.multipleOf}.` };

    case ZodIssueCode.not_finite:
      return { message: "O valor deve ser um número finito." };

    default:
      return { message: ctx.defaultError };
  }
};

z.setErrorMap(zodErrorMapPtBR);

export default zodErrorMapPtBR;
