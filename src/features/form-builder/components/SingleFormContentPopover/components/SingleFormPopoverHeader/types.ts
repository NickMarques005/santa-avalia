import { FormStatus } from "@/features/form/types/form.types";

export type SingleFormPopoverHeaderProps = {
  logoSrc?: string;
  title?: string;
  status?: FormStatus;
  onEdit?: () => void;
};