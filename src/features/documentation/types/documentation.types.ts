
export interface DocItem {
  /** Título exibido na sidebar e no breadcrumb */
  title: string;
  /** Slug da URL — ex: "eventos/formularios" */
  slug: string;
  /** Caminho relativo ao arquivo .md dentro de src/docs/ (sem extensão) */
  file: string;
  /** Sub-itens (max 1 nível de profundidade por enquanto) */
  children?: DocItem[];
}

export interface DocSection {
  /** Título do grupo na sidebar */
  title: string;
  items: DocItem[];
}