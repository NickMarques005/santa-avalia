import { useEditEventSocket } from "./useEditEventSocket";

// Nome claro pra quem só precisa da presença online — hoje é só um repasse
// de useEditEventSocket(), mas isola os consumidores de presença caso o
// contexto do socket cresça com mais campos no futuro.
export const useEventPresence = () => {
  const { onlineCount, onlineMembers, isPresenceReady } = useEditEventSocket();
  return { onlineCount, onlineMembers, isPresenceReady };
};
