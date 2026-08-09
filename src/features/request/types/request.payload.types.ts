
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

export interface CreateEventAccessRequestPayload {
  title?: string;
  message?: string;
  eventId: string;
  eventTitle: string;
}

export interface CreateProjectEvaluationRequestPayload {
  title?: string;
  message?: string;
  projectId: string;
  projectTitle: string;
  formId?: string;
  formTitle?: string;
  eventId?: string;
  eventTitle?: string;
}
