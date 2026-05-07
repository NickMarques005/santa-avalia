import { SystemLog } from "@/shared/types/features/logs/log.types";

export interface AdminLogsSectionProps {
    logs: SystemLog[];
    onViewAll?: () => void;
}