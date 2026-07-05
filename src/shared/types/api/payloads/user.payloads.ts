import { RequestSubmitStatus, RequestType } from "../../features/request/request.types";

export interface PendingRequestMeta {
  type: RequestType;
  submitStatus: RequestSubmitStatus;
}

export interface GetUserMeta {
  pendingRequest?: PendingRequestMeta | null;
}