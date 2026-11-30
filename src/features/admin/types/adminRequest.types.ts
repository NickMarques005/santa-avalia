import {
  RequestPriority,
  RequestStatusFilterType,
  RequestType,
  RequestData,
} from "../../../shared/types/request/request.types";
import { InvitationSortType } from "./adminRequest.filters.types";

export type AdminRequest = RequestData;

// Parâmetros que vão como query string para a API
export interface ListAdminRequestsQuery {
  type?: RequestType;
  statusFilter?: RequestStatusFilterType;
  priority?: RequestPriority;
  sort?: InvitationSortType;
  search?: string;
  page?: number;
  limit?: number;
}

// Opções do hook — query params + controle de execução
export type UseListAdminRequestsParams = ListAdminRequestsQuery & {
  enabled?: boolean;
};

export interface RejectAdminRequestPayload {
  id: string;
  rejectionReason: string;
}
