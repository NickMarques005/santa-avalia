export interface AuthLinkProps {
  to: string;
  label: string;
  variant?: Variant;
}

export type Variant =
  | "admin"
  | "default"
  | "custom-light-default"
  | "custom-light-admin"
  | "prompt"
  | string;