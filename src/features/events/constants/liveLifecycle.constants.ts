// Motivo obrigatório de estender/cancelar o evento — o backend valida de 3 a 500 caracteres (eventLifecycle.dto).
export const LIFECYCLE_REASON_MIN_LENGTH = 3;
export const LIFECYCLE_REASON_MAX_LENGTH = 500;

// Atalhos "+N min" do estender prazo, somados ao término ATUAL.
export const EXTEND_PRESET_MINUTES = [15, 30, 60] as const;
