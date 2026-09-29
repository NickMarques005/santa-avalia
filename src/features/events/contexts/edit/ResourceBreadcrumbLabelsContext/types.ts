import React from "react";

export interface ResourceBreadcrumbLabelsContextValue {
  // id (slug do path) -> nome legível — alimentado por páginas de detalhe
  // (ex: EditDisciplineDetailPage) depois que o dado real é carregado, pra
  // o breadcrumb mostrar o nome em vez do id cru na URL.
  labels: Record<string, string>;
  setLabel: (id: string, name: string) => void;
}

export interface ResourceBreadcrumbLabelsProviderProps {
  children: React.ReactNode;
}
