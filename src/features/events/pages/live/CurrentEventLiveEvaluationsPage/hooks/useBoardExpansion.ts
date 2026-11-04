import { useCallback, useState } from "react";

interface ExpansionState {
  // null = sem decisão global (vale o padrão de cada nó); true/false = "expandir/recolher tudo"
  all: boolean | null;
  overrides: Record<string, boolean>;
  // Muda a cada "tudo"/reset: entra na chave das linhas pra remontá-las e elas relerem o padrão.
  version: number;
}

// A lista é virtualizada: linha que sai da tela é DESMONTADA, e o estado local dela (um collapsible aberto) se perderia.
// Por isso quem está aberto/fechado mora aqui, por chave estável, e não dentro dos cards.
export function useBoardExpansion() {
  const [state, setState] = useState<ExpansionState>({ all: null, overrides: {}, version: 0 });

  const isExpanded = useCallback(
    (key: string, defaultValue: boolean) => state.overrides[key] ?? state.all ?? defaultValue,
    [state.overrides, state.all],
  );

  const setExpanded = useCallback(
    (key: string, expanded: boolean) =>
      setState((prev) => ({ ...prev, overrides: { ...prev.overrides, [key]: expanded } })),
    [],
  );

  const setAll = useCallback(
    (expanded: boolean | null) => setState((prev) => ({ all: expanded, overrides: {}, version: prev.version + 1 })),
    [],
  );

  return { isExpanded, setExpanded, setAll, version: state.version, allExpanded: state.all === true };
}
