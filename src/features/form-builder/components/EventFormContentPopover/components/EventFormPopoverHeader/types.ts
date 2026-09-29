import { FormStatus } from "@/features/form/types/form.types";

export type EventFormPopoverHeaderProps = {
  logoSrc?: string;
  title?: string;
  status?: FormStatus;
  onEdit?: () => void;
};