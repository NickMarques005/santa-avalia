// Agendador de debounce do autosave — módulo à parte (não state reativo),
// mesmo espírito do `persistenceMetadata` já existente em
// `persistence.actions.ts`. Um único timer global: a store do Form
// Builder é singleton (um form aberto por vez), não precisa de um timer
// por formId.
let timeoutId: ReturnType<typeof setTimeout> | null = null;

export function scheduleAutoSave(save: () => void, delayMs: number): void {
  cancelScheduledAutoSave();
  timeoutId = setTimeout(() => {
    timeoutId = null;
    save();
  }, delayMs);
}

export function cancelScheduledAutoSave(): void {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
}

export function hasScheduledAutoSave(): boolean {
  return timeoutId !== null;
}
