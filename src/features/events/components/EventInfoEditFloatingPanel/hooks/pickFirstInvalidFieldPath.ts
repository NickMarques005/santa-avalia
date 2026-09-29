import { FieldErrors, FieldPath } from "react-hook-form";
import { EditEventInfoFormValues } from "@/features/events/constants/editEventInfoSchema";

const FIELD_PRIORITY_PREFIXES = ["name", "period", "locationName", "root"];

export function pickFirstInvalidFieldPath(
  errors: FieldErrors<EditEventInfoFormValues>,
): FieldPath<EditEventInfoFormValues> | undefined {
  const errorPaths = Object.keys(errors);
  if (errorPaths.length === 0) return undefined;

  for (const prefix of FIELD_PRIORITY_PREFIXES) {
    const match = errorPaths.find(
      (p) => p === prefix || p.startsWith(`${prefix}.`),
    );
    if (match) return match as FieldPath<EditEventInfoFormValues>;
  }

  return errorPaths[0] as FieldPath<EditEventInfoFormValues>;
}
