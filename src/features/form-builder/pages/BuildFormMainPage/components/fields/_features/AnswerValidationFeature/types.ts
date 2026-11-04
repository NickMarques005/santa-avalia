import type { ConfigIssueQuestion } from "@/shared/lib/validation/question-config-issues";

export interface AnswerValidationFeatureProps {
  question: ConfigIssueQuestion;
  onValidationChange: (validation: Record<string, any>) => void;
  themeColor?: string;
  className?: string;
}
