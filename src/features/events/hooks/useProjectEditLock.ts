import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { getProjectEditLockReason } from "@/features/events/helpers/projectEditLock.helper";

// Trava de UI da edição dos dados dos projetos (prazo `submissions.deadline`). O backend recusa as mesmas ações
// (409 PROJECT_EDIT_DEADLINE_PASSED) — isto só evita oferecer o que vai falhar e explica o motivo.
export function useProjectEditLock() {
  const { currentEvent } = useCurrentEditEvent();
  return { lockReason: getProjectEditLockReason(currentEvent?.event?.settings) };
}

export default useProjectEditLock;
