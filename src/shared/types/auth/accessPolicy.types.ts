import type { AppRoles } from "./userRole.types";

/** Regras de acesso públicas (GET auth/access-policy). Valem só para e-mails fora de `domains`. */
export interface PublicAccessPolicy {
  domains: string[];
  signUpRequired: AppRoles[];
  signInRequired: AppRoles[];
}

/** Visão do admin (GET/PATCH admin/access-policy). */
export interface AccessPolicy {
  defaultDomain: string;
  extraDomains: string[];
  signUpRequired: AppRoles[];
  signInRequired: AppRoles[];
  approvalRequired: AppRoles[];
  updatedAt: string | null;
}

export type UpdateAccessPolicyPayload = Pick<
  AccessPolicy,
  "extraDomains" | "signUpRequired" | "signInRequired" | "approvalRequired"
>;
