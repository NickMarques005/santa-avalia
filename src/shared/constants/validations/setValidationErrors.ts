import { Path, FieldValues, UseFormSetError } from "react-hook-form";
import { ZodIssue } from "zod";

export function setZodErrorsToRHF<TFieldValues extends FieldValues>(
  setError: UseFormSetError<TFieldValues>,
  issues: ZodIssue[]
) {
  issues.forEach((issue) => {
    const name = issue.path.length
      ? issue.path.map((p) => String(p)).join(".")
      : ("root" as Path<TFieldValues>);

    setError(name as Path<TFieldValues>, {
      type: "manual",
      message: issue.message,
    });
  });
}
