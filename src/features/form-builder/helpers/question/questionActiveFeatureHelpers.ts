import { FormQuestionFeature } from "@/shared/types/features/form/form-question-config.types";

// Adiciona uma feature ao array de activeFeatures (sem duplicatas)
export function addActiveFeature(
  currentFeatures: FormQuestionFeature[] | undefined,
  feature: FormQuestionFeature
): FormQuestionFeature[] {
  const features = currentFeatures || [];
  // Usa Set para remover duplicatas e converte de volta para array
  return Array.from(new Set([...features, feature]));
}

// Remove uma feature do array de activeFeatures
export function removeActiveFeature(
  currentFeatures: FormQuestionFeature[] | undefined,
  feature: FormQuestionFeature
): FormQuestionFeature[] {
  const features = currentFeatures || [];
  // Type guard garante que o resultado é FormQuestionFeature[]
  return features.filter((f): f is FormQuestionFeature => f !== feature);
}

// Toggle uma feature (adiciona se não existe, remove se existe)
export function toggleActiveFeature(
  currentFeatures: FormQuestionFeature[] | undefined,
  feature: FormQuestionFeature
): FormQuestionFeature[] {
  const features = currentFeatures || [];
  const hasFeature = features.includes(feature);
  
  return hasFeature
    ? removeActiveFeature(features, feature)
    : addActiveFeature(features, feature);
}

// Verifica se uma feature está ativa
export function hasActiveFeature(
  currentFeatures: FormQuestionFeature[] | undefined,
  feature: FormQuestionFeature
): boolean {
  return (currentFeatures || []).includes(feature);
}

// Adiciona múltiplas features de uma vez
export function addActiveFeatures(
  currentFeatures: FormQuestionFeature[] | undefined,
  features: FormQuestionFeature[]
): FormQuestionFeature[] {
  const current = currentFeatures || [];
  return Array.from(new Set([...current, ...features]));
}

// Remove múltiplas features de uma vez
export function removeActiveFeatures(
  currentFeatures: FormQuestionFeature[] | undefined,
  features: FormQuestionFeature[]
): FormQuestionFeature[] {
  const current = currentFeatures || [];
  const featuresToRemove = new Set(features);
  return current.filter((f): f is FormQuestionFeature => !featuresToRemove.has(f));
}