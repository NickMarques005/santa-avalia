import { createStore } from "../core/createStore";

interface CookieConsentState {
  /** Versão da Política de Cookies cuja ciência o usuário já deu (null = ainda não viu o aviso). */
  acknowledgedVersion: string | null;
  isPreferencesOpen: boolean;
  acknowledge: (version: string) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

/**
 * Hoje todo cookie/armazenamento é estritamente necessário (não exige consentimento), então o aviso é
 * só informativo. Ao ativar algo opcional (ex.: analytics), este store ganha a escolha por categoria e
 * um `hasConsent("analytics")` — nada opcional deve ser inicializado antes disso.
 */
export const useCookieConsentStore = createStore<CookieConsentState>(
  (set) => ({
    acknowledgedVersion: null,
    isPreferencesOpen: false,
    acknowledge: (version) => set({ acknowledgedVersion: version, isPreferencesOpen: false }),
    openPreferences: () => set({ isPreferencesOpen: true }),
    closePreferences: () => set({ isPreferencesOpen: false }),
  }),
  {
    name: "cookie-consent",
    persist: true,
    persistConfig: { partialize: (state) => ({ acknowledgedVersion: state.acknowledgedVersion }) },
  },
);
