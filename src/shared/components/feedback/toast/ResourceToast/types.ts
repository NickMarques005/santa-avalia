import { SharedToastProps } from "../BaseToast/types";

export interface ResourceToastProps extends SharedToastProps {
  variant?: "success" | "info" | "error";
}