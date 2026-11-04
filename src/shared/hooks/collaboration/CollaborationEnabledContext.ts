import { createContext, useContext } from "react";

// Liga/desliga a presença de colaboração de uma superfície inteira (edição do evento, live, form builder).
// Cada raiz de superfície envolve a sua árvore com o valor que decidiu (configuração do evento); tudo que está
// abaixo — useCollaboration, awareness do Yjs — respeita sem saber de onde a regra vem. Fora de qualquer raiz = ligado.
const CollaborationEnabledContext = createContext(true);

export const CollaborationEnabledProvider = CollaborationEnabledContext.Provider;

export const useCollaborationEnabled = () => useContext(CollaborationEnabledContext);
