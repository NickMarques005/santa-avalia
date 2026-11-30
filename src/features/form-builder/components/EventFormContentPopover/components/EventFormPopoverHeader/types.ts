import { FormStatus } from "@/shared/types/form/form.types";

export type EventFormPopoverHeaderProps = {
  logoSrc?: string;
  title?: string;
  status?: FormStatus;
  onEdit?: () => void;
};