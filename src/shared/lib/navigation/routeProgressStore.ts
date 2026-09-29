// Store externo (fora do React) que rastreia quantas fontes de carregamento
// de rota estão ativas ao mesmo tempo — chunks lazy suspensos e navegações
// do router. Usado via useSyncExternalStore para alimentar a progress bar
// real do topo da página (sem simulação por tempo fixo).

type Listener = () => void;

const activeSources = new Set<string>();
const listeners = new Set<Listener>();
let nextId = 0;

const emit = () => listeners.forEach((listener) => listener());

export const routeProgressStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getSnapshot(): boolean {
    return activeSources.size > 0;
  },

  /** Registra uma fonte de carregamento ativa; retorna a função que a encerra. */
  begin(): () => void {
    const id = `route-progress-${nextId++}`;
    activeSources.add(id);
    emit();

    let ended = false;
    return () => {
      if (ended) return;
      ended = true;
      activeSources.delete(id);
      emit();
    };
  },
};
