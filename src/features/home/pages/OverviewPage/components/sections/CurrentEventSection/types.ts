import type { HomeCurrentEvent } from "@/features/home/types/home-summary.types";

export interface CurrentEventSectionProps {
    events?: HomeCurrentEvent[] | null;
    onCreateEvent?: () => void;
}