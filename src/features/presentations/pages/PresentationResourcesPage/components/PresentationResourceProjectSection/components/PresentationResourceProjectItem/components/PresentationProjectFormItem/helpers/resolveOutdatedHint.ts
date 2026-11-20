interface OutdatedHintInput {
  outdated: boolean;
  originAvailable: boolean;
  canEditStructure: boolean;
  canEditOrigin: boolean;
  usageCount: number;
}

/** Por que (e se) dá para atualizar a cópia desatualizada; `null` quando ela está em dia. */
export const resolveOutdatedHint = ({
  outdated,
  originAvailable,
  canEditStructure,
  canEditOrigin,
  usageCount,
}: OutdatedHintInput): string | null => {
  if (!outdated) return null;
  if (!originAvailable) {
    return "A versão da biblioteca mudou, mas o original não está publicado agora — não dá para atualizar. A apresentação continua usando a versão vinculada.";
  }
  if (!canEditStructure) {
    return "A versão da biblioteca mudou depois do vínculo. Só dá para atualizar com a apresentação em rascunho.";
  }
  if (!canEditOrigin) {
    return "A versão da biblioteca mudou depois do vínculo. Só quem edita o formulário de origem pode atualizar.";
  }
  const scope = usageCount > 1 ? `os ${usageCount} projetos que usam este formulário` : "este projeto";
  return `A versão da biblioteca mudou depois do vínculo. Atualizar vale para ${scope}.`;
};
