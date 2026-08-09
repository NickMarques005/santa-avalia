import { RequestData } from "@/features/request/types/request.types";

export interface RequestCardProps {
  request: RequestData;
  to: string;
  isAnsweredView?: boolean;
  className?: string;
}
