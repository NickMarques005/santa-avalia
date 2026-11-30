import type { ConfigIssueQuestion, ConfigIssueValidationRule } from "@/shared/lib/validation/question-config-issues";

export interface AnswerValidationFeatureProps {
  question: ConfigIssueQuestion;
  onValidationChange: (validation: ConfigIssueValidationRule) => void;
  themeColor?: string;
  className?: string;
}
