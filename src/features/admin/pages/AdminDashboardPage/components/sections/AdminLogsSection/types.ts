import { SystemLog } from "@/features/log/types/log.types";

export interface AdminLogsSectionProps {
    logs: SystemLog[];
    onViewAll?: () => void;
}