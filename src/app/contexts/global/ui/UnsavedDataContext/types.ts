/**
 * UnsavedData — sistema de rastreamento de dados não salvos
 *
 * Propósito:
 * Centraliza o controle de "há algo não salvo?" em múltiplas fontes independentes
 * da aplicação. Quando qualquer fonte registrada tem dados não salvos, o provider
 * dispara o aviso nativo do browser (beforeunload) se o usuário tentar fechar a aba
 * ou navegar para fora da página.
 *
 * Fluxo básico:
 * 1. Feature chama registerSource(id) ao montar
 * 2. Feature chama setUnsavedData(id, true/false) conforme o estado muda
 * 3. Feature chama unregisterSource(id) ao desmontar
 * 4. Provider verifica hasAnyUnsavedData() no beforeunload e bloqueia saída se necessário
 */

// Representa uma fonte de dados não salvos
export interface UnsavedDataSource {
  id: string;
  description?: string; // Descrição opcional para debug
  hasUnsavedData: boolean;
}

export interface UnsavedDataContextValue {
  // Registra uma nova fonte — deve ser chamado no mount da feature
  registerSource: (id: string, description?: string) => void;
  // Remove o registro — deve ser chamado no unmount da feature
  unregisterSource: (id: string) => void;
  // Atualiza o estado de dados não salvos de uma fonte específica
  setUnsavedData: (id: string, hasUnsavedData: boolean) => void;
  // Retorna true se QUALQUER fonte registrada tem dados não salvos
  hasAnyUnsavedData: () => boolean;
  // Retorna a lista de fontes que atualmente têm dados não salvos (útil para debug)
  getUnsavedSources: () => UnsavedDataSource[];
}

export interface UnsavedDataProviderProps {
  children: React.ReactNode;
  // Se true (padrão), registra o listener de beforeunload no browser
  // Desabilitar é útil em testes ou em contextos onde o aviso não é desejado
  enableBrowserWarning?: boolean;
  // Se true, loga operações no console para facilitar debug
  debug?: boolean;
}
