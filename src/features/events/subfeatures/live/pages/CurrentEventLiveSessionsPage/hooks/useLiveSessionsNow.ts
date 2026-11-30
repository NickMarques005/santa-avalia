import { useSyncExternalStore } from "react";

const REFRESH_INTERVAL_MS = 30_000;

// Um único timer compartilhado por todos os consumidores (página, cards,
// painel de detalhe) — sobe com o primeiro assinante e cai com o último, então
// todos enxergam o mesmo "agora" e nunca há setInterval por componente.
let current = new Date();
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    current = new Date();
    timer = setInterval(() => {
      current = new Date();
      listeners.forEach((notify) => notify());
    }, REFRESH_INTERVAL_MS);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getSnapshot = () => current;

// Instante único de "agora" pra esta página (linha do "Agora" na régua,
// estado ao vivo dos cards) — atualiza a cada 30s, granularidade suficiente
// pra uma linha do tempo em horas sem re-renderizar a cada segundo.
export function useLiveSessionsNow(): Date {
  return useSyncExternalStore(subscribe, getSnapshot);
}

export default useLiveSessionsNow;
