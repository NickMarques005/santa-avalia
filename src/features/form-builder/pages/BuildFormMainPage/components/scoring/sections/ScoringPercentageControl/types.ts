export interface ScoringPercentageControlProps {
  questionId: string;
  currentPercentage: number;
  onPercentageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}