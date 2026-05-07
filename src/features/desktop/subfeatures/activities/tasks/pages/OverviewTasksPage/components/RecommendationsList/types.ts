export interface Recommendation {
  title: string;
  meta?: string;
}

export interface RecommendationsListProps {
  items: Recommendation[];
}