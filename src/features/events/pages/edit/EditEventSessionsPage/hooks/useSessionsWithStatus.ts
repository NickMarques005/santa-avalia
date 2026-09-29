import { useMemo } from "react";
import type { EventSession } from "@/features/events/types/edit/session/event-session.types";
import { getSessionStatus, SessionStatus } from "../helpers/getSessionStatus.helper";

export interface SessionWithStatus {
  session: EventSession;
  status: SessionStatus;
}

// Deriva o status de cada sessão contra um único `now` (ver useSessionsNow) —
// consumido pelos cards de estatística e pelo filtro de status
// (EditEventSessionControls). SessionColumn calcula seu próprio status
// diretamente via getSessionStatus (recebe `now` como prop), sem passar por
// aqui, pra evitar montar uma estrutura paralela só pra um único card.
export function useSessionsWithStatus(
  sessions: EventSession[],
  now: Date,
): SessionWithStatus[] {
  return useMemo(
    () => sessions.map((session) => ({ session, status: getSessionStatus(session, now) })),
    [sessions, now],
  );
}

export default useSessionsWithStatus;
