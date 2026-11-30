import { isEventClosedStatus } from "@/features/events/helpers/eventStatusHandler";
import React, { useEffect, useState } from "react";
import {
  LuLink,
  LuSave,
  LuX,
  LuSettings2,
  LuUserPlus,
  LuUsers,
  LuInfo,
  LuIdCard,
  LuFolder,
  LuFileText,
  LuCalendar,
  LuMapPin,
} from "react-icons/lu";
import { TbCalendarEvent } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import FormSelectField from "@/shared/components/controls/input/FormSelectField";
import FormInputField from "@/shared/components/controls/input/FormInputField";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import BaseList from "@/shared/components/display/list/BaseList";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import HoverInfoIconWrap from "@/shared/components/primitives/icon/HoverInfoIconWrap";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import StandaloneMuiDatePicker from "@/shared/mui/components/picker/StandaloneMuiDatePicker";
import StandaloneMuiTimePicker from "@/shared/mui/components/picker/StandaloneMuiTimePicker";
import { FaUser } from "react-icons/fa";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEditFormAssignment } from "@/features/events/subfeatures/edit/contexts/EditFormAssignmentContext";
import { useEditFormAssignmentBehavior } from "@/features/form/hooks/useEditFormAssignmentBehavior";
import { useGetFormAssignmentSession } from "@/features/events/services/session/useGetFormAssignmentSession.api";
import { useGetFormAssignmentDetail } from "@/features/form/services/form-assignment/useGetFormAssignmentDetail.api";
import EventMemberSearchField from "@/features/events/components/EventMemberSearchField";
import formatSessionTimeLabel from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/formatSessionTimeLabel.helper";
import resolveSessionDisplayFields from "@/features/events/subfeatures/edit/pages/EditEventSessionsPage/helpers/resolveSessionDisplayFields.helper";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { formStatusLabelMap } from "@/features/form/constants/form-status.map.labels";
import styles from "./EditFormAssignmentFloatingPanel.module.scss";

const FORM_STATUS_BADGE_COLORS: Record<
  string,
  { color: string; bgColor: string }
> = {
  draft: { color: "#4b5563", bgColor: "#f3f4f6" },
  published: { color: "#16a34a", bgColor: "rgba(22, 163, 74, 0.12)" },
  archived: { color: "#b91c1c", bgColor: "rgba(185, 28, 28, 0.12)" },
};

const ACCESS_MODE_OPTIONS = [
  { value: "restricted", label: "Restrito — só os avaliadores selecionados" },
  { value: "open", label: "Aberto — qualquer avaliador do evento pode se adicionar" },
];

const EVALUATORS_PAGE_SIZE = 6;

const EditFormAssignmentFloatingPanel: React.FC = () => {
  const { isOpen, assignment, projectId, isPublished, close } =
    useEditFormAssignment();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id ?? null;
  const eventStatus = currentEvent?.event?.status;
  const isEventClosed = isEventClosedStatus(eventStatus);
  const period = currentEvent?.event?.period ?? null;

  const sessionQuery = useGetFormAssignmentSession(eventId, assignment?.id, {
    enabled: isOpen,
  });
  const linkDetailQuery = useGetFormAssignmentDetail(
    eventId,
    isOpen ? assignment?.id : null,
  );
  const linkDetail = linkDetailQuery.data;
  const resolvedSession = sessionQuery.data
    ? resolveSessionDisplayFields(sessionQuery.data, period)
    : null;
  const isLinkDetailLoading =
    linkDetailQuery.isLoading || sessionQuery.isLoading;
  // Quem já iniciou/concluiu a avaliação não sai do vínculo (apagaria o trabalho dele).
  const startedEvaluatorIds = new Set(linkDetail?.startedEvaluatorIds ?? []);

  const {
    accessMode,
    setAccessMode,
    openEvaluatorsLimit,
    setOpenEvaluatorsLimit,
    isOpenLimitInvalid,
    restrictedToSessionPeriod,
    setRestrictedToSessionPeriod,
    relativeWeight,
    setRelativeWeight,
    evaluators,
    addEvaluator,
    removeEvaluator,
    updateEvaluatorScheduledAt,
    splitIso,
    submit,
    isSubmitting,
    isRestrictedWithoutEvaluators,
    scheduleIssues,
    isScheduleInconsistent,
    isDirty,
  } = useEditFormAssignmentBehavior({
    eventId,
    projectId,
    assignment,
    isPublished,
    isEventClosed,
    onDone: close,
    session: sessionQuery.data ?? null,
    period,
  });

  const evaluatorList = Array.from(evaluators.values());
  const evaluatorIds = new Set(evaluators.keys());

  const [evaluatorPage, setEvaluatorPage] = useState(1);
  // Volta pra página 1 ao trocar de assignment (troca de linha na
  // ProjectFormsSection sem fechar o painel entre uma e outra).
  useEffect(() => setEvaluatorPage(1), [assignment?.id]);

  const totalEvaluatorPages = Math.max(
    1,
    Math.ceil(evaluatorList.length / EVALUATORS_PAGE_SIZE),
  );
  const safeEvaluatorPage = Math.min(evaluatorPage, totalEvaluatorPages);
  const pagedEvaluators = evaluatorList.slice(
    (safeEvaluatorPage - 1) * EVALUATORS_PAGE_SIZE,
    safeEvaluatorPage * EVALUATORS_PAGE_SIZE,
  );

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      height="100%"
      size="sm"
      overflow="hidden"
    >
      <FloatingPanelHeader
        title="Editar vinculação"
        icon={LuLink}
        subtitle="Ajuste o modo de acesso, o peso e os avaliadores designados a este formulário."
        onClose={close}
      />

      <FloatingPanelContent>
        {isEventClosed ? (
          <p className={styles.disabledNotice}>
            O evento foi encerrado — esta vinculação não pode mais ser alterada.
          </p>
        ) : (
          isPublished && (
            <p className={styles.disabledNotice}>
              Este projeto já está publicado — horários, avaliadores e modo de
              acesso ainda podem ser ajustados. O peso relativo só muda com o
              projeto despublicado.
            </p>
          )
        )}

        <CustomWrapper fullHeight={false} padding={"1rem"} variant="outlined">
          <ContentSection title="Detalhes do vínculo" groupIcon={LuIdCard}>
            {isLinkDetailLoading ? (
              <BaseLoader color="#666" />
            ) : (
              <>
                <div className={styles.linkDetailRow}>
                  <AvatarWrap
                    src={linkDetail?.projectAvatarUrl}
                    alt={linkDetail?.projectName ?? ""}
                    icon={LuFolder}
                    shape="circle"
                    size={40}
                  />
                  <div className={styles.linkDetailInfo}>
                    <span className={styles.linkDetailEyebrow}>Projeto</span>
                    <span
                      className={styles.linkDetailName}
                      title={linkDetail?.projectName}
                    >
                      {linkDetail?.projectName ?? "—"}
                    </span>
                  </div>
                </div>

                <div className={styles.linkDetailRow}>
                  <AvatarWrap
                    src={linkDetail?.formSnapshotUrl}
                    alt={linkDetail?.formTitle ?? ""}
                    icon={LuFileText}
                    color={
                      linkDetail?.formThemeColor
                        ? getThemeColor(linkDetail.formThemeColor)
                        : undefined
                    }
                    shape="circle"
                    size={40}
                  />
                  <div className={styles.linkDetailInfo}>
                    <span className={styles.linkDetailEyebrow}>Formulário</span>
                    <span
                      className={styles.linkDetailName}
                      title={linkDetail?.formTitle}
                    >
                      {linkDetail?.formTitle ?? "—"}
                    </span>
                    {linkDetail?.formStatus && (
                      <CustomBadge
                        label={
                          formStatusLabelMap[linkDetail.formStatus] ??
                          linkDetail.formStatus
                        }
                        color={
                          FORM_STATUS_BADGE_COLORS[linkDetail.formStatus]?.color
                        }
                        bgColor={
                          FORM_STATUS_BADGE_COLORS[linkDetail.formStatus]
                            ?.bgColor
                        }
                        size="sm"
                        className={styles.linkDetailStatusBadge}
                      />
                    )}
                  </div>
                </div>

                <div className={styles.linkDetailRow}>
                  <AvatarWrap
                    alt=""
                    icon={TbCalendarEvent}
                    shape="circle"
                    size={40}
                  />
                  <div className={styles.linkDetailInfo}>
                    <span className={styles.linkDetailEyebrow}>Sessão</span>
                    {sessionQuery.data && resolvedSession ? (
                      <>
                        <span className={styles.linkDetailName}>
                          {resolvedSession.title || "Sessão sem nome"}
                        </span>
                        <span className={styles.linkDetailMeta}>
                          <LuCalendar size={13} />
                          {formatSessionTimeLabel(sessionQuery.data)}
                        </span>
                        {resolvedSession.location && (
                          <span className={styles.linkDetailMeta}>
                            <LuMapPin size={13} />
                            {resolvedSession.location}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className={styles.linkDetailNameEmpty}>
                        Nenhuma sessão designada
                      </span>
                    )}
                  </div>
                </div>
              </>
            )}
          </ContentSection>
        </CustomWrapper>

        <CustomWrapper fullHeight={false} padding={"1rem"} variant="outlined">
          <ContentSection
            title="Configurações do vínculo"
            groupIcon={LuSettings2}
          >
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Modo de acesso</span>
              <FormSelectField
                id="edit-form-assignment-access-mode"
                value={accessMode}
                onChange={(e) =>
                  setAccessMode(e.target.value as "restricted" | "open")
                }
                options={ACCESS_MODE_OPTIONS}
                disabled={isEventClosed}
              />
            </div>

            {accessMode === "open" && (
              <div className={styles.field}>
                <span className={styles.fieldLabelRow}>
                  <span className={styles.fieldLabel}>Limite de avaliadores</span>
                  <HoverInfoIconWrap
                    icon={LuInfo}
                    scheme="info"
                    size="sm"
                    title="Como funciona o modo aberto?"
                    description="Quem tem o cargo habilitado para avaliar pode iniciar a própria avaliação deste formulário, sem ser designado antes. Os avaliadores selecionados abaixo já recebem a avaliação; os demais entram sozinhos até o limite (que conta os designados também)."
                    placement="top"
                    ariaLabel="Como funciona o modo aberto?"
                  />
                </span>
                <FormInputField
                  id="edit-form-assignment-open-limit"
                  type="number"
                  min={1}
                  max={100}
                  placeholder="Ex: 10"
                  value={openEvaluatorsLimit}
                  onChange={(e) => setOpenEvaluatorsLimit(e.target.value)}
                  disabled={isEventClosed}
                />
              </div>
            )}

            <div className={styles.field}>
              <CheckboxRow
                id="edit-form-assignment-restricted-to-session"
                label="Restringir avaliação ao período da sessão designada"
                description={
                  sessionQuery.data
                    ? `Desmarcado, a sessão designada (${formatSessionTimeLabel(sessionQuery.data)}) vira só informativa — a avaliação pode acontecer em qualquer momento do período do evento.`
                    : "Vale quando este vínculo for designado a uma sessão — desmarcado, a sessão vira só informativa e a avaliação pode acontecer em qualquer momento do período do evento."
                }
                checked={restrictedToSessionPeriod}
                onChange={setRestrictedToSessionPeriod}
                disabled={isEventClosed}
              />
            </div>

            <div className={styles.field}>
              <span className={styles.fieldLabelRow}>
                <span className={styles.fieldLabel}>
                  Peso relativo (opcional)
                </span>
                <HoverInfoIconWrap
                  icon={LuInfo}
                  scheme="info"
                  size="sm"
                  title="O que é peso relativo?"
                  description="Quanto esse formulário pesa na nota final do projeto, comparado aos outros formulários vinculados a ele. Ex: se o projeto tem 2 formulários com peso 60 e 40, a nota final é 60% de um e 40% do outro. A soma dos pesos de todos os formulários de um projeto deve fechar em 100 — se nenhum peso for definido, todos contam igualmente."
                  placement="top"
                  ariaLabel="O que é peso relativo?"
                />
              </span>
              <FormInputField
                id="edit-form-assignment-weight"
                type="number"
                min={0}
                max={100}
                placeholder="Ex: 40"
                value={relativeWeight}
                onChange={(e) => setRelativeWeight(e.target.value)}
                disabled={isPublished || isEventClosed}
              />
            </div>
          </ContentSection>
        </CustomWrapper>

        {!isEventClosed && (
          <CustomWrapper fullHeight={false} padding={"1rem"} variant="outlined">
            <ContentSection title="Adicionar avaliador" groupIcon={LuUserPlus}>
              <EventMemberSearchField
                eventId={eventId}
                excludedIds={evaluatorIds}
                onSelect={addEvaluator}
                placeholder="Buscar membro do evento..."
                requiredPermission="canGrade"
                eventRoleOverrides={currentEvent?.event?.settings?.roles}
              />
            </ContentSection>
          </CustomWrapper>
        )}

        <CustomWrapper padding={"1rem"} variant="outlined">
          <ContentSection
            title="Avaliadores designados"
            groupIcon={LuUsers}
            description="Defina, opcionalmente, a data e o horário em que cada avaliador deve avaliar este projeto com este formulário."
            headerSmallContent={
              evaluatorList.length > 0 ? (
                <CustomBadge
                  icon={LuUsers}
                  label={`${evaluatorList.length} avaliador${evaluatorList.length === 1 ? "" : "es"}`}
                  size="sm"
                />
              ) : undefined
            }
          >
            {isScheduleInconsistent && (
              <p className={styles.scheduleWarning}>
                {scheduleIssues.length === 1
                  ? `O horário de ${scheduleIssues[0].name} está fora `
                  : `O horário de ${scheduleIssues.length} avaliadores está fora `}
                {sessionQuery.data
                  ? `da janela da sessão designada (${formatSessionTimeLabel(sessionQuery.data)}).`
                  : "do período do evento."}
              </p>
            )}
            <BaseList
              items={pagedEvaluators}
              isEmpty={evaluatorList.length === 0}
              emptyComponent={
                <EmptyStateFallback
                  size="compact"
                  title="Nenhum avaliador designado ainda"
                  description={
                    isRestrictedWithoutEvaluators
                      ? "Modo restrito exige ao menos um avaliador para que este vínculo possa ser salvo."
                      : undefined
                  }
                />
              }
              gap={8}
              usePagination
              currentPage={safeEvaluatorPage}
              totalPages={totalEvaluatorPages}
              onPageChange={setEvaluatorPage}
              paginationSize="sm"
              renderItem={(evaluator) => {
                const { date, time } = splitIso(evaluator.scheduledAt);
                return (
                  <div className={styles.evaluatorRow}>
                    <div className={styles.evaluatorInfo}>
                      <AvatarWrap
                        src={evaluator.avatarUrl}
                        alt={evaluator.name}
                        icon={FaUser}
                        shape="circle"
                        size={32}
                      />
                      <span className={styles.evaluatorName}>
                        {evaluator.name}
                      </span>
                      <IconToggleButton
                        icon={LuX}
                        ariaLabel={
                          startedEvaluatorIds.has(evaluator.userId)
                            ? `${evaluator.name} já iniciou a avaliação e não pode ser removido`
                            : `Remover ${evaluator.name}`
                        }
                        variant="ghost"
                        scheme="neutral"
                        size="xs"
                        radius="circle"
                        disabled={
                          isEventClosed ||
                          startedEvaluatorIds.has(evaluator.userId)
                        }
                        onClick={() => removeEvaluator(evaluator.userId)}
                      />
                    </div>
                    <div className={styles.scheduleRow}>
                      <div className={styles.pickerField}>
                        <span className={styles.pickerLabel}>
                          Data agendada
                        </span>
                        <StandaloneMuiDatePicker
                          value={date}
                          onChange={(newDate) =>
                            updateEvaluatorScheduledAt(
                              evaluator.userId,
                              newDate,
                              time,
                            )
                          }
                          placeholder="Data"
                          disabled={isEventClosed}
                        />
                      </div>
                      <div className={styles.pickerField}>
                        <span className={styles.pickerLabel}>
                          Horário agendado
                        </span>
                        <StandaloneMuiTimePicker
                          value={time}
                          onChange={(newTime) =>
                            updateEvaluatorScheduledAt(
                              evaluator.userId,
                              date,
                              newTime,
                            )
                          }
                          placeholder="Horário"
                          minutesStep={1}
                          disabled={isEventClosed}
                        />
                      </div>
                    </div>
                  </div>
                );
              }}
            />
          </ContentSection>
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={close}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuSave}
          onClick={submit}
          loading={isSubmitting}
          disabled={
            isEventClosed ||
            isRestrictedWithoutEvaluators ||
            isOpenLimitInvalid ||
            isScheduleInconsistent ||
            !isDirty
          }
        >
          Salvar
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default EditFormAssignmentFloatingPanel;
