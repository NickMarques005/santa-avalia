import { createStore } from "../core/createStore";

export type KickoffKind = "event" | "presentation";
export type KickoffMode = "created" | "joined";

export interface KickoffPopupPayload {
  kind: KickoffKind;
  mode: KickoffMode;
  id: string;
  name: string;
  imageUrl?: string | null;
  // Quem dispara já levou o usuário à página? Se não, o botão principal leva.
  openOnStart?: boolean;
}

interface KickoffPopupState {
  payload: KickoffPopupPayload | null;
  show: (payload: KickoffPopupPayload) => void;
  close: () => void;
}

// Popup de "começo" (criou/entrou em evento ou apresentação) — substitui o toast de sucesso dessas ações.
export const useKickoffPopupStore = createStore<KickoffPopupState>(
  (set) => ({
    payload: null,
    show: (payload) => set({ payload }),
    close: () => set({ payload: null }),
  }),
  { name: "kickoff-popup" },
);
