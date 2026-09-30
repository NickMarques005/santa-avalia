/*
 *   Estado local (por navegador) do registro de Web Push. localStorage pode lançar/vir vazio
 *   (janela privada, dados bloqueados) — tudo em try/catch e o app funciona sem ele.
 */

const REGISTRATION_KEY = "santa-avalia:push-registration";
const DISABLED_KEY = "santa-avalia:push-disabled";

/** Renova o registro no back no máx. 1×/semana (mantém `lastSeenAt` fresco — tokens inativos expiram em ~270 dias). */
export const PUSH_REGISTRATION_REFRESH_MS = 7 * 24 * 60 * 60 * 1000;

export interface StoredPushRegistration {
  token: string;
  userId: string;
  registeredAt: number;
  deviceId?: string;
}

export const readStoredPushRegistration = (): StoredPushRegistration | null => {
  try {
    const raw = localStorage.getItem(REGISTRATION_KEY);
    return raw ? (JSON.parse(raw) as StoredPushRegistration) : null;
  } catch {
    return null;
  }
};

export const writeStoredPushRegistration = (registration: StoredPushRegistration) => {
  try {
    localStorage.setItem(REGISTRATION_KEY, JSON.stringify(registration));
  } catch {
    // sem persistência: reregistra a cada carga, o back é idempotente por token
  }
};

export const clearStoredPushRegistration = () => {
  try {
    localStorage.removeItem(REGISTRATION_KEY);
  } catch {
    // ignore
  }
};

/**
 * "Desativei push neste dispositivo": a permissão do navegador continua `granted`, então sem
 * este marcador o auto-registro religaria o push sozinho no próximo carregamento.
 */
export const isPushDisabledByUser = (): boolean => {
  try {
    return localStorage.getItem(DISABLED_KEY) === "1";
  } catch {
    return false;
  }
};

export const setPushDisabledByUser = (disabled: boolean) => {
  try {
    if (disabled) localStorage.setItem(DISABLED_KEY, "1");
    else localStorage.removeItem(DISABLED_KEY);
  } catch {
    // ignore
  }
};
