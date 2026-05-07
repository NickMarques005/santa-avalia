// src/shared/mui/locale/defaultMuiTablePtBrLocaleText.ts
export const defaultMuiTablePtBrLocaleText = {
  // básicos / overlays
  noRowsLabel: "Nenhum registro encontrado",
  noResultsOverlayLabel: "Nenhum resultado",
  noColumnsOverlayLabel: "Nenhuma coluna",
  noColumnsOverlayManageColumns: "Gerenciar colunas",
  emptyPivotOverlayLabel: "Sem dados para pivô",

  // toolbar densidade / exportação / colunas / filtros
  toolbarDensity: "Densidade",
  toolbarDensityLabel: "Densidade",
  toolbarDensityCompact: "Compacto",
  toolbarDensityStandard: "Padrão",
  toolbarDensityComfortable: "Confortável",

  toolbarColumns: "Colunas",
  toolbarColumnsLabel: "Selecionar colunas",

  toolbarFilters: "Filtros",
  toolbarFiltersLabel: "Filtros",
  toolbarFiltersTooltipHide: "Ocultar filtros",
  toolbarFiltersTooltipShow: "Mostrar filtros",
  toolbarFiltersTooltipActive: (count: number) =>
    count === 1 ? "1 filtro ativo" : `${count} filtros ativos`,

  toolbarQuickFilterPlaceholder: "Pesquisar...",
  toolbarQuickFilterLabel: "Busca rápida",
  toolbarQuickFilterDeleteIconLabel: "Limpar",

  toolbarExport: "Exportar",
  toolbarExportLabel: "Exportar",
  toolbarExportCSV: "Download CSV",
  toolbarExportPrint: "Imprimir",
  toolbarExportExcel: "Exportar para Excel",
  toolbarPivot: "Pivô",
  toolbarAssistant: "Assistente",

  // columns panel
  columnsManagementSearchTitle: "Buscar coluna",
  columnsManagementNoColumns: "Nenhuma coluna encontrada",
  columnsManagementShowHideAllText: "Mostrar/Ocultar todas",
  columnsManagementReset: "Redefinir",
  columnsManagementDeleteIconLabel: "Remover coluna",

  // filter panel
  filterPanelAddFilter: "Adicionar filtro",
  filterPanelRemoveAll: "Remover todos",
  filterPanelDeleteIconLabel: "Excluir filtro",
  filterPanelLogicOperator: "Operador lógico",
  filterPanelOperator: "Operador",
  filterPanelOperatorAnd: "E",
  filterPanelOperatorOr: "Ou",
  filterPanelColumns: "Colunas",
  filterPanelInputLabel: "Valor",
  filterPanelInputPlaceholder: "Valor do filtro",

  // operadores de filtro (legendas)
  filterOperatorContains: "Contém",
  filterOperatorDoesNotContain: "Não contém",
  filterOperatorEquals: "Igual a",
  filterOperatorDoesNotEqual: "Diferente de",
  filterOperatorStartsWith: "Começa com",
  filterOperatorEndsWith: "Termina com",
  filterOperatorIs: "É",
  filterOperatorNot: "Não é",
  filterOperatorAfter: "Depois de",
  filterOperatorOnOrAfter: "Em ou depois de",
  filterOperatorBefore: "Antes de",
  filterOperatorOnOrBefore: "Em ou antes de",
  filterOperatorIsEmpty: "Está vazio",
  filterOperatorIsNotEmpty: "Não está vazio",
  filterOperatorIsAnyOf: "É qualquer um de",
  "filterOperator=": "=", // símbolos usados internamente
  "filterOperator!=": "!=",
  "filterOperator>": ">",
  "filterOperator>=": ">=",
  "filterOperator<": "<",
  "filterOperator<=": "<=",

  // header filter (mesmas traduções)
  headerFilterOperatorContains: "Contém",
  headerFilterOperatorDoesNotContain: "Não contém",
  headerFilterOperatorEquals: "Igual a",
  headerFilterOperatorDoesNotEqual: "Diferente de",
  headerFilterOperatorStartsWith: "Começa com",
  headerFilterOperatorEndsWith: "Termina com",
  headerFilterOperatorIs: "É",
  headerFilterOperatorNot: "Não é",
  headerFilterOperatorAfter: "Depois de",
  headerFilterOperatorOnOrAfter: "Em ou depois de",
  headerFilterOperatorBefore: "Antes de",
  headerFilterOperatorOnOrBefore: "Em ou antes de",
  headerFilterOperatorIsEmpty: "Está vazio",
  headerFilterOperatorIsNotEmpty: "Não está vazio",
  headerFilterOperatorIsAnyOf: "É qualquer um de",
  "headerFilterOperator=": "=",
  "headerFilterOperator!=": "!=",
  "headerFilterOperator>": ">",
  "headerFilterOperator>=": ">=",
  "headerFilterOperator<": "<",
  "headerFilterOperator<=": "<=",
  headerFilterClear: "Limpar filtro",

  // valores de filtro padrão
  filterValueAny: "Qualquer",
  filterValueTrue: "Verdadeiro",
  filterValueFalse: "Falso",

  // menu da coluna
  columnMenuLabel: "Menu",
  columnMenuAriaLabel: (columnName: string) => `Menu da coluna ${columnName}`,
  columnMenuShowColumns: "Mostrar colunas",
  columnMenuManageColumns: "Gerenciar colunas",
  columnMenuFilter: "Filtrar",
  columnMenuHideColumn: "Ocultar",
  columnMenuUnsort: "Remover ordenação",
  columnMenuSortAsc: "Ordenar ascendente",
  columnMenuSortDesc: "Ordenar descendente",
  columnMenuManagePivot: "Gerenciar pivô",

  // cabeçalho / filtros do cabeçalho
  columnHeaderFiltersTooltipActive: (count: number) =>
    count === 1 ? "1 filtro ativo" : `${count} filtros ativos`,
  columnHeaderFiltersLabel: "Mostrar filtros do cabeçalho",
  columnHeaderSortIconLabel: "Ordenação",

  // rodapé / seleção
  footerRowSelected: (count: number) =>
    count === 1 ? "1 linha selecionada" : `${count} linhas selecionadas`,
  footerTotalRows: "Total de linhas:",
  footerTotalVisibleRows: (visibleCount: number, totalCount: number) =>
    `${visibleCount.toLocaleString("pt-BR")} de ${totalCount.toLocaleString(
      "pt-BR"
    )}`,

  // seleção por checkbox
  checkboxSelectionHeaderName: "Seleção por linha",
  checkboxSelectionSelectAllRows: "Selecionar todas as linhas",
  checkboxSelectionUnselectAllRows: "Desmarcar todas as linhas",
  checkboxSelectionSelectRow: "Selecionar linha",
  checkboxSelectionUnselectRow: "Desmarcar linha",

  // booleanos e ações
  booleanCellTrueLabel: "Verdadeiro",
  booleanCellFalseLabel: "Falso",
  actionsCellMore: "Mais ações",

  // fixar colunas
  pinToLeft: "Fixar à esquerda",
  pinToRight: "Fixar à direita",
  unpin: "Desfixar",

  // tree / group
  treeDataGroupingHeaderName: "Agrupar",
  treeDataExpand: "Expandir",
  treeDataCollapse: "Colapsar",
  groupingColumnHeaderName: "Agrupar por",
  groupColumn: (name: string) => `Agrupar por ${name}`,
  unGroupColumn: (name: string) => `Desagrupar ${name}`,

  // detail panel
  detailPanelToggle: "Painel de detalhes",
  expandDetailPanel: "Expandir painel de detalhes",
  collapseDetailPanel: "Recolher painel de detalhes",

  // reorder
  rowReorderingHeaderName: "Reordenação de linhas",

  // agregação
  aggregationMenuItemHeader: "Agregação",
  aggregationFunctionLabelSum: "Soma",
  aggregationFunctionLabelAvg: "Média",
  aggregationFunctionLabelMin: "Mínimo",
  aggregationFunctionLabelMax: "Máximo",
  aggregationFunctionLabelSize: "Tamanho",

  // paginação
  paginationRowsPerPage: "Linhas por página",
  paginationDisplayedRows: ({
    from,
    to,
    count,
  }: {
    from: number;
    to: number;
    count: number;
    estimated: number | undefined;
  }) =>
    count === -1
      ? `${from}–${to} de mais de ${to}`
      : `${from}–${to} de ${count}`,
  paginationItemAriaLabel: (type: "first" | "last" | "previous" | "next") => {
    switch (type) {
      case "first":
        return "Primeira página";
      case "last":
        return "Última página";
      case "previous":
        return "Página anterior";
      case "next":
        return "Próxima página";
      default:
        return "Navegar";
    }
  },

  // pivô (termos genéricos)
  pivotToggleLabel: "Alternar pivô",
  pivotCloseButton: "Fechar",
  pivotSearchButton: "Buscar",
  pivotSearchControlPlaceholder: "Pesquisar...",
  pivotSearchControlLabel: "Pesquisar campos",
  pivotSearchControlClear: "Limpar busca",
  pivotNoFields: "Nenhum campo disponível",
  pivotRows: "Linhas",
  pivotColumns: "Colunas",
  pivotValues: "Valores",
  pivotMenuMoveUp: "Mover para cima",
  pivotMenuMoveDown: "Mover para baixo",
  pivotMenuMoveToTop: "Mover ao topo",
  pivotMenuMoveToBottom: "Mover ao fundo",
  pivotMenuRows: "Linhas",
  pivotMenuColumns: "Colunas",
  pivotMenuValues: "Valores",
  pivotMenuOptions: "Opções",
  pivotMenuAddToRows: "Adicionar às linhas",
  pivotMenuAddToColumns: "Adicionar às colunas",
  pivotMenuAddToValues: "Adicionar aos valores",
  pivotMenuRemove: "Remover",
  pivotDragToRows: "Arraste para Linhas",
  pivotDragToColumns: "Arraste para Colunas",
  pivotDragToValues: "Arraste para Valores",
  pivotYearColumnHeaderName: "Ano",
  pivotQuarterColumnHeaderName: "Trimestre",

  // assistente / IA (prompts e labels relacionados)
  aiAssistantPanelTitle: "Assistente",
  aiAssistantPanelClose: "Fechar assistente",
  aiAssistantPanelConversationHistory: "Histórico de conversas",
  aiAssistantPanelNewConversation: "Nova conversa",
  aiAssistantPanelEmptyConversation: "Nenhuma conversa",
  aiAssistantSuggestions: "Sugestões",
  promptRerun: "Executar novamente",
  promptProcessing: "Processando...",
  promptAppliedChanges: "Alterações aplicadas",

  promptChangeGroupDescription: (column: string) => `Agrupar por ${column}`,
  promptChangeAggregationLabel: (column: string, aggregation: string) =>
    `${aggregation} de ${column}`,
  promptChangeAggregationDescription: (column: string, aggregation: string) =>
    `Alterar agregação para ${aggregation} na coluna ${column}`,
  promptChangeFilterLabel: (column: string, operator: string, value: string) =>
    `Filtrar ${column} ${operator} ${value}`,
  promptChangeFilterDescription: (
    column: string,
    operator: string,
    value: string
  ) => `Aplicar filtro ${operator} com valor ${value} na coluna ${column}`,
  promptChangeSortDescription: (column: string, direction: string) =>
    `Ordenar ${column} em ordem ${direction}`,
  promptChangePivotEnableLabel: "Ativar pivô",
  promptChangePivotEnableDescription:
    "Habilitar pivô para este conjunto de dados",
  promptChangePivotColumnsLabel: (count: number) =>
    `${count} colunas selecionadas para pivô`,
  promptChangePivotColumnsDescription: (column: string, direction: string) =>
    `Mover ${column} para ${direction} no pivô`,
  promptChangePivotRowsLabel: (count: number) =>
    `${count} linhas selecionadas para pivô`,
  promptChangePivotValuesLabel: (count: number) =>
    `${count} valores selecionados para pivô`,
  promptChangePivotValuesDescription: (column: string, aggregation: string) =>
    `Definir ${aggregation} em ${column} para pivô`,
  promptFieldLabel: "Prompt",
  promptFieldPlaceholder: "Descreva o que você quer que a IA faça...",
  promptFieldPlaceholderWithRecording: "Fale sua solicitação...",
  promptFieldPlaceholderListening: "Ouvindo...",
  promptFieldSpeechRecognitionNotSupported:
    "Reconhecimento de voz não suportado neste navegador",
  promptFieldSend: "Enviar",
  promptFieldRecord: "Gravar",
  promptFieldStopRecording: "Parar gravação",
};
