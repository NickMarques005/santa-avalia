export interface EditEventLifecycleContextValue {
  // Duplicar — sempre com confirmação (cria um evento novo; evita duplicar
  // sem querer com um clique acidental no dropdown do header). Usado tanto
  // pelo card de Gestão quanto pelo dropdown "Mais ações" do header —
  // centralizado aqui pra não duplicar (ironicamente) a lógica de novo.
  requestDuplicate: () => void;
  isDuplicating: boolean;

  // Retirar o cancelamento — volta a rascunho apagando avaliações/resultados; confirmação com ciência.
  requestReopen: () => void;
  isReopening: boolean;

  // Arquivar — reversível, mas tira o evento das listagens ativas e trava
  // edição; sempre com confirmação.
  requestArchive: () => void;
  isArchiving: boolean;

  // Desarquivar — reversão de um estado já confirmado, ação rápida sem
  // confirmação (não é destrutivo, só volta o evento ao normal).
  unarchiveEvent: () => Promise<void>;
  isUnarchiving: boolean;

  // Excluir — sempre com confirmação (danger, soft delete).
  requestDelete: () => void;
  isDeleting: boolean;

  // Sair do evento — self-service (não é gerenciamento do evento em si,
  // mas mora aqui por reaproveitar o mesmo confirm+navigate-away dos outros
  // itens do dropdown "Mais ações"). Sempre com confirmação (danger).
  requestLeaveEvent: () => void;
  isLeavingEvent: boolean;
}

export interface EditEventLifecycleProviderProps {
  children: React.ReactNode;
}
