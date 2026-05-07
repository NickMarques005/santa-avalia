import { FormBuilderStore } from "../types";

export function findSectionIdForQuestion(
  sections: FormBuilderStore["sections"]["sections"],
  questionId: string
): string | null {
  for (const section of sections) {
    const hasQuestion = section.content.some(
      (content) => content.id === questionId && content.type === "question"
    );
    if (hasQuestion) {
      return section.id;
    }
  }
  return null;
}

export const getFormSettingsScoringState = (
  settings: FormBuilderStore["settings"]["settings"]
) => {
  return settings.evaluation.scoringMode;
}


export const getFormSettingsMaxScore = (
  settings: FormBuilderStore["settings"]["settings"]
) => {
  return settings.evaluation.maxScore;
}