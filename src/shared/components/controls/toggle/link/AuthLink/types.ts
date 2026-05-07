export interface AuthLinkProps {
  to: string;
  label: string;
  variant?: Variant;
}

export type Variant =
  | "admin"
  | "admin-light"
  | "default"
  | "default-light"
  | "prompt"
  | "prompt-light";