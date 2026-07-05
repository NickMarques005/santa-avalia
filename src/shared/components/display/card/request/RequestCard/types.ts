import { RequestData } from "@/shared/types/features/request/request.types";

export interface RequestCardProps {
  request: RequestData;
  to: string;
  isAnsweredView?: boolean;
  className?: string;
}
