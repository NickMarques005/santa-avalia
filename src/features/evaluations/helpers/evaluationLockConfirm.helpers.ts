import { LuLock, LuLockOpen, LuUserX } from "react-icons/lu";
import type { ConfirmActionOptions } from "@/shared/hooks/confirmation/useConfirmAction";

// Confirmação de bloquear/desbloquear respostas (useConfirmAction): uma avaliação (com o nome do avaliador) ou várias
// do mesmo vínculo. Usada no live e na página de avaliações do evento.
export const getLockConfirmOptions = (
  action: "lock" | "unlock",
  count: number,
  evaluatorName?: string,
): ConfirmActionOptions => {
  const lock = action === "lock";
  const target = evaluatorName
    ? `da avaliação de ${evaluatorName}`
    : `de ${count} ${count === 1 ? "avaliação" : "avaliações"} deste vínculo`;
  return {
    title: lock ? "Bloquear respostas?" : "Desbloquear respostas?",
    description: lock
      ? `As respostas ${target} ficam travadas: o avaliador não consegue editar nem enviar até você desbloquear.`
      : `As respostas ${target} voltam a aceitar edição e envio pelo avaliador.`,
    confirmText: lock ? "Bloquear" : "Desbloquear",
    icon: lock ? LuLock : LuLockOpen,
    keepOpenWhileRunning: true,
  };
};

// Confirmação de "não compareceu": uma avaliação (com o nome do avaliador) ou o grupo do vínculo.
export const getNoShowConfirmOptions = (count: number, evaluatorName?: string): ConfirmActionOptions => ({
  title: "Marcar como não compareceu?",
  description: evaluatorName
    ? `A avaliação de ${evaluatorName} será marcada como não compareceu e deixa de aceitar respostas.`
    : count === 1
      ? "1 avaliação deste vínculo será marcada como não compareceu e deixa de aceitar respostas."
      : `${count} avaliações deste vínculo serão marcadas como não compareceu e deixam de aceitar respostas.`,
  confirmText: "Marcar não compareceu",
  icon: LuUserX,
  danger: true,
  keepOpenWhileRunning: true,
});
