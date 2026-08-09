import { RequestSubmitStatus, RequestType } from "../../../../features/request/types/request.types";

export interface PendingRequestMeta {
  type: RequestType;
  submitStatus: RequestSubmitStatus;
}

export interface GetUserMeta {
  pendingRequest?: PendingRequestMeta | null;
}