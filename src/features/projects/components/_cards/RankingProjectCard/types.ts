import type { PublicProjectRankingItem } from "@/features/projects/types/project.public.types";

export interface RankingProjectCardProps {
    project: PublicProjectRankingItem;
    rank: number;
    isActive?: boolean;
}