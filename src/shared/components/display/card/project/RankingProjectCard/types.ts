import { PublicProjectRankingItemData } from "@/shared/types/features/project/project.item.types";

export interface RankingProjectCardProps {
    project: PublicProjectRankingItemData;
    rank: number;
    isActive?: boolean;
}