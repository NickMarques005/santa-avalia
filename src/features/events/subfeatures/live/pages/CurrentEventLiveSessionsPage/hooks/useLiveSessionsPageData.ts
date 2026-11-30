import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { useLiveEventEvaluationGroups } from "@/features/events/subfeatures/live/hooks";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { groupOccurrenceGroupsByDay } from "../helpers/groupOccurrenceGroupsByDay.helper";
import { resolveDefaultSessionDayIndex } from "../helpers/resolveDefaultSessionDayIndex.helper";
import { buildSessionsTimelineRange } from "../helpers/buildSessionsTimelineRange.helper";
import { useLiveSessionsNow } from "./useLiveSessionsNow";
import type { LiveSessionsScope } from "../types/liveSessions.types";

// Ponto único de fetch + derivação da aba Sessões: escopo (Minhas/Todas) →
// grupos agregados por sessão → agrupamento por dia → dia selecionado → janela
// de tempo (régua) daquele dia. Cada consumidor (control bar, timeline,
// próximas sessões) só lê o pedaço que precisa daqui.
export function useLiveSessionsPageData() {
  const { event } = useCurrentEventLive();
  const { user } = useUser();
  const now = useLiveSessionsNow();
  const [searchParams] = useSearchParams();
  // Deep-link vindo de EventSessionsSummaryCard (aba Avaliações) —
  // /sessoes?sessionId=X deve abrir direto no dia e sessão certos, tomando
  // prioridade sobre a seleção automática de dia (ver hasFocusedRef abaixo).
  const focusSessionId = searchParams.get("sessionId");

  const [scope, setScope] = useState<LiveSessionsScope>("all");
  const evaluatorId = scope === "mine" ? user?.id : undefined;

  const { groups, isLoading } = useLiveEventEvaluationGroups(event?.id, { evaluatorId });
  // Sem nenhum projeto designado em sessão alguma, ninguém tem sessão "sua" — Minhas/Todas não faz sentido.
  // Em "mine" o toggle só apareceu porque havia, então segue visível pra poder voltar.
  const hasAssignedSessions = scope === "mine" || groups.some((g) => g.projects.length > 0);

  // "Dia N" é contado a partir do primeiro dia do evento (não do primeiro dia
  // com sessões do escopo atual).
  const eventStartKey = event?.period?.startDate ?? event?.effectiveStartAt?.slice(0, 10) ?? null;
  const excludedDates = event?.period?.excludedDates;
  const days = useMemo(
    () => groupOccurrenceGroupsByDay(groups, { startKey: eventStartKey, excludedDateKeys: excludedDates ?? [] }),
    [groups, eventStartKey, excludedDates],
  );

  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  // Só reaplica a seleção automática de dia uma vez por carregamento de
  // dados (troca de evento/escopo) — depois disso o usuário controla a aba,
  // sem ela "pular" de volta sozinha a cada refetch/tick do relógio.
  const hasAutoSelectedRef = useRef(false);
  const hasFocusedRef = useRef(false);

  useEffect(() => {
    hasAutoSelectedRef.current = false;
    hasFocusedRef.current = false;
  }, [event?.id, scope]);

  useEffect(() => {
    if (days.length === 0) return;

    if (focusSessionId && !hasFocusedRef.current) {
      const focusedDayIndex = days.findIndex((day) =>
        day.groups.some((g) => g.occurrence.id === focusSessionId),
      );
      if (focusedDayIndex !== -1) {
        setSelectedDayIndex(focusedDayIndex);
        hasAutoSelectedRef.current = true;
        hasFocusedRef.current = true;
        return;
      }
    }

    if (!hasAutoSelectedRef.current) {
      setSelectedDayIndex(resolveDefaultSessionDayIndex(days, now));
      hasAutoSelectedRef.current = true;
      return;
    }

    if (selectedDayIndex > days.length - 1) {
      setSelectedDayIndex(days.length - 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [days, focusSessionId]);

  const selectedDay = days[selectedDayIndex] ?? null;

  const range = useMemo(
    () => buildSessionsTimelineRange(selectedDay?.groups.map((g) => g.occurrence) ?? [], now),
    [selectedDay, now],
  );

  return {
    event,
    now,
    scope,
    setScope,
    hasAssignedSessions,
    days,
    selectedDayIndex,
    setSelectedDayIndex,
    selectedDay,
    range,
    isLoading,
    focusSessionId,
  };
}

export default useLiveSessionsPageData;
