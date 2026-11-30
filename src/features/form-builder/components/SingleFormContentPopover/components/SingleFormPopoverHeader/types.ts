import { FormStatus } from "@/shared/types/form/form.types";

export type SingleFormPopoverHeaderProps = {
  logoSrc?: string;
  title?: string;
  status?: FormStatus;
  onEdit?: () => void;
};