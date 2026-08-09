import { CompactAppUser } from "../../user/types/user.types";

export type RequestType =
  | "account_validation"
  | "account_reactivation"
  | "role_change"
  | "event_access"
  | "project_evaluation";

export type RequestStatus = "pending" | "approved" | "rejected";

export type RequestStatusFilterType = "pending" | "answered" | "expired";

export type RequestPriority = "low" | "medium" | "high" | "urgent";

// Tipagem de submissão de requisição/solicitação
export type RequestSubmitStatus = "idle" | "pending" | "sent" | "already_sent";

export interface RequestData {
  id: string;
  type: RequestType;
  status: RequestStatus;
  priority: RequestPriority;

  requester: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    currentRole?: string;
  };

  title: string;
  message: string;

  // role_change_request
  requestedRole?: string;

  // event_access_request
  eventId?: string;
  eventTitle?: string;

  // project_evaluation_request
  projectId?: string;
  projectTitle?: string;
  formId?: string;
  formTitle?: string;

  createdAt: Date;
  expiresAt?: Date;
  isExpired?: boolean;
  reviewedAt?: Date;
  reviewedById?: string;
  reviewedBy?: CompactAppUser;

  rejectionReason?: string;
}

export interface RequestStats {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  urgent: number;
}

