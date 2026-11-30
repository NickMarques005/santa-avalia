import React, { useState } from "react";
import styles from "./CurrentEventLiveMyEvaluationsPage.module.scss";
import LiveEventHeader from "@/features/events/subfeatures/live/components/LiveEventHeader";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow/CheckboxRow";
import OpenAssignmentsSection from "./components/OpenAssignmentsSection";
import MyLiveEvaluationsBanner from "@/features/events/subfeatures/live/components/MyLiveEvaluationsBanner";
import OccurrenceEvaluationGroupList from "../CurrentEventLiveEvaluationsPage/components/OccurrenceEvaluationGroupList/OccurrenceEvaluationGroupList";
import { useCurrentEventLive } from "@/features/events/subfeatures/live/contexts/CurrentLiveEventContext";
import { useLiveEventEvaluationGroups } from "@/features/events/subfeatures/live/hooks";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { LuCalendarFold } from "react-icons/lu";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";

// RDN Evento em Andamento §3.4.3 — dataset já filtrado no serviço (não
// client-side sobre a lista completa), então nunca vaza a designação de
// outros avaliadores mesmo que só a UI escondesse.
const CurrentEventLiveMyEvaluationsPage: React.FC = () => {
  const { event } = useCurrentEventLive();
  const { user } = useUser();
  const [hideEnded, setHideEnded] = useState(false);

  const { groups, unassignedGroup, isLoading } = useLiveEventEvaluationGroups(event?.id, {
    evaluatorId: user?.id,
  });

  // Bucket sem sessão primeiro — nunca "encerra" antes do fim do EventPeriod
  // (sessionMode "free"), então é sempre a seção mais persistente da lista.
  // Sessão sem nada meu (0 de 0) não aparece: aqui só interessa o que eu avalio.
  const allGroups = (unassignedGroup ? [unassignedGroup, ...groups] : groups).filter((group) => group.projects.length > 0);

  return (
    <div className={styles.container}>
      <LiveEventHeader
        title="Minhas Avaliações"
        description="Sessões e projetos designados a você, e os projetos abertos a qualquer avaliador"
      >
        {event?.id && (
          <ButtonLink
            to={buildCurrentEventLivePath("EVALUATIONS", event.id)}
            variant="outline"
            scheme="neutral"
            size="md"
            leftIcon={LuCalendarFold}
          >
            Avaliações do evento
          </ButtonLink>
        )}
        <CheckboxRow
          id="hide-ended-sessions-mine"
          label="Esconder sessões concluídas"
          checked={hideEnded}
          onChange={setHideEnded}
        />
      </LiveEventHeader>

      {event?.id && event.permissions.canGrade && <MyLiveEvaluationsBanner eventId={event.id} />}

      {event?.id && event.permissions.canGrade && <OpenAssignmentsSection eventId={event.id} />}

      {!isLoading && (
        <OccurrenceEvaluationGroupList
          groups={allGroups}
          currentUserId={user?.id}
          canGrade={!!event?.permissions.canGrade}
          hideEnded={hideEnded}
        />
      )}
    </div>
  );
};

export default CurrentEventLiveMyEvaluationsPage;
