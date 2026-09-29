import { EvaluationAnswer } from "@/features/evaluations/types/evaluation.types";

// "Banco" mock do autosave — memória (sempre disponível) + localStorage
// (sobrevive a reload dentro da mesma sessão do navegador). Substituído por
// chamadas reais de API quando o domínio evaluations existir no backend
// (PATCH .../evaluations/:id, RDN-4 §3) — nenhum outro arquivo deveria
// depender deste módulo além dos services de evaluations.
export interface EvaluationDraft {
  answers: EvaluationAnswer[];
  savedAt: string;
}

const STORAGE_PREFIX = "santa-avalia:evaluation-draft:";
const memoryStore = new Map<string, EvaluationDraft>();

function storageKey(evaluationId: string): string {
  return `${STORAGE_PREFIX}${evaluationId}`;
}

export function getEvaluationDraft(evaluationId: string): EvaluationDraft | null {
  const cached = memoryStore.get(evaluationId);
  if (cached) return cached;

  try {
    const raw = window.localStorage.getItem(storageKey(evaluationId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as EvaluationDraft;
    memoryStore.set(evaluationId, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function saveEvaluationDraft(evaluationId: string, answers: EvaluationAnswer[]): EvaluationDraft {
  const draft: EvaluationDraft = { answers, savedAt: new Date().toISOString() };
  memoryStore.set(evaluationId, draft);
  try {
    window.localStorage.setItem(storageKey(evaluationId), JSON.stringify(draft));
  } catch {
    // localStorage indisponível (modo privado, quota) — rascunho segue
    // válido em memória pelo resto da sessão.
  }
  return draft;
}

export function clearEvaluationDraft(evaluationId: string): void {
  memoryStore.delete(evaluationId);
  try {
    window.localStorage.removeItem(storageKey(evaluationId));
  } catch {
    // ver saveEvaluationDraft
  }
}

// Registro mock de "essa avaliação foi enviada" — some quando o backend
// existir (o próprio GET .../evaluations/:id passa a devolver
// status: "completed"); aqui, mock, é o que faz fetchEvaluationDetailMock
// refletir o submit feito pela UI.
export interface SubmittedEvaluationRecord {
  submittedAt: string;
}

const SUBMITTED_PREFIX = "santa-avalia:evaluation-submitted:";
const submittedMemoryStore = new Map<string, SubmittedEvaluationRecord>();

function submittedStorageKey(evaluationId: string): string {
  return `${SUBMITTED_PREFIX}${evaluationId}`;
}

export function getSubmittedEvaluationRecord(evaluationId: string): SubmittedEvaluationRecord | null {
  const cached = submittedMemoryStore.get(evaluationId);
  if (cached) return cached;

  try {
    const raw = window.localStorage.getItem(submittedStorageKey(evaluationId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SubmittedEvaluationRecord;
    submittedMemoryStore.set(evaluationId, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function markEvaluationSubmitted(evaluationId: string): SubmittedEvaluationRecord {
  const record: SubmittedEvaluationRecord = { submittedAt: new Date().toISOString() };
  submittedMemoryStore.set(evaluationId, record);
  try {
    window.localStorage.setItem(submittedStorageKey(evaluationId), JSON.stringify(record));
  } catch {
    // ver saveEvaluationDraft
  }
  return record;
}
