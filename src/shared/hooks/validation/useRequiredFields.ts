import { isFieldRequired } from "@/shared/utils/validation/fieldValidation";
import { useMemo } from "react";
import { AnyZodObject, z } from "zod";

// Retorna um mapa { campo: boolean } pronto pra spread em required={map.name}
// Uso: const required = useRequiredFields(schema, ["field1", "field2"]);
export function useRequiredFields<T extends AnyZodObject>(
  schema: T,
  fields: Array<keyof z.infer<T> & string>,
) {
  return useMemo(() => {
    return fields.reduce(
      (acc, field) => {
        acc[field] = isFieldRequired(schema, field);
        return acc;
      },
      {} as Record<string, boolean>,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}