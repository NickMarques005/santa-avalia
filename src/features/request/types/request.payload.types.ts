
export interface RequestAccountValidationPayload {
  title?: string;
  message?: string;
}

export interface RequestAccountReactivationPayload {
  token: string;
}

export interface CreateRoleChangeRequestPayload {
  title?: string;
  message: string;
  requestedRole: string;
}
