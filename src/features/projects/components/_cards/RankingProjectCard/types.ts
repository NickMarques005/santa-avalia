import { PublicProjectRankingItemData } from "@/features/projects/types/project.item.types";

export interface RankingProjectCardProps {
    project: PublicProjectRankingItemData;
    rank: number;
    isActive?: boolean;
}