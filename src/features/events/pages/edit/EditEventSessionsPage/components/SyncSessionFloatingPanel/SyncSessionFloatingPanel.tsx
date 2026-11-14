import React, { useEffect, useMemo, useState } from "react";
import { LuRefreshCw } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useListEventSessions } from "@/features/events/services/session/useListEventSessions.api";
import {
  SESSION_COPY_FIELDS,
  SESSION_COPY_FIELD_LABELS,
  buildPasteDiff,
  formatFieldValue,
  getOwnFieldValues,
  isSessionBlank,
  suggestSyncTarget,
} from "@/features/events/helpers/session/sessionTransfer.helpers";
import SessionRowCard from "../cards/SessionRowCard";
import type { SessionRowCardBadge } from "../cards/SessionRowCard/types";
import { formatSessionTimeLabel } from "../../helpers/formatSessionTimeLabel.helper";
import styles from "./SyncSessionFloatingPanel.module.scss";
import { SyncSessionFloatingPanelProps } from "./types";

// Máximo que o backend entrega por página (parsePageLimit) — o seletor mostra
// até isso e, passando disso, orienta a usar a busca.
const PICKER_LIMIT = 100;

const SyncSessionFloatingPanel: React.FC<SyncSessionFloatingPanelProps> = ({
  isOpen,
  eventId,
  source,
  sourceAssignments,
  period,
  assignmentCountBySession,
  isSubmitting = false,
  onClose,
  onConfirm,
}) => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search, 300).trim();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Sem filtro de busca: base do pool de sugestão e da lista padrão.
  const baseQuery = useListEventSessions({
    eventId,
    orphaned: false,
    limit: PICKER_LIMIT,
    enabled: isOpen,
  });
  const searchQuery = useListEventSessions({
    eventId,
    orphaned: false,
    limit: PICKER_LIMIT,
    search: debouncedSearch || undefined,
    enabled: isOpen && !!debouncedSearch,
  });
  const orphansQuery = useListEventSessions({
    eventId,
    orphaned: true,
    limit: PICKER_LIMIT,
    enabled: isOpen,
  });

  const activeQuery = debouncedSearch ? searchQuery : baseQuery;
  const candidates = useMemo(() => activeQuery.data?.data ?? [], [activeQuery.data]);
  const baseCandidates = useMemo(() => baseQuery.data?.data ?? [], [baseQuery.data]);
  const totalCandidates = activeQuery.data?.total ?? 0;

  const suggestedId = useMemo(
    () =>
      source
        ? suggestSyncTarget({
            source,
            orphans: orphansQuery.data?.data ?? [],
            candidates: baseCandidates,
            assignmentCountBySession,
          })
        : null,
    [source, orphansQuery.data, baseCandidates, assignmentCountBySession],
  );

  // Reinicia ao fechar; ao abrir, pré-seleciona a sugestão assim que ela existir
  // (e só enquanto o usuário ainda não escolheu nada).
  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      setSelectedId(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && suggestedId && selectedId === null) setSelectedId(suggestedId);
  }, [isOpen, suggestedId, selectedId]);

  const selectedSession = useMemo(
    () =>
      [...baseCandidates, ...candidates].find((session) => session.id === selectedId) ?? null,
    [baseCandidates, candidates, selectedId],
  );

  const sourceValues = useMemo(() => (source ? getOwnFieldValues(source) : {}), [source]);
  const sourceFields = SESSION_COPY_FIELDS.filter((field) => sourceValues[field] !== undefined);

  const overwriteRows = useMemo(
    () =>
      selectedSession
        ? buildPasteDiff(sourceValues, SESSION_COPY_FIELDS, selectedSession).filter(
            (row) => row.overwrites,
          )
        : [],
    [selectedSession, sourceValues],
  );

  const buildBadges = (sessionId: string, blank: boolean): SessionRowCardBadge[] => {
    const badges: SessionRowCardBadge[] = [];
    if (sessionId === suggestedId) badges.push({ label: "Sugerida", tone: "info" });
    badges.push(blank ? { label: "Em branco", tone: "success" } : { label: "Tem dados", tone: "warning" });
    const count = assignmentCountBySession.get(sessionId) ?? 0;
    if (count > 0) badges.push({ label: `${count} ${count === 1 ? "item" : "itens"}`, tone: "neutral" });
    return badges;
  };

  const isLoadingList = activeQuery.isLoading || (debouncedSearch !== "" && activeQuery.isFetching && candidates.length === 0);

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={isSubmitting ? undefined : onClose}
      height="100%"
      size="sm"
    >
      <FloatingPanelHeader
        title="Sincronizar sessão desatualizada"
        icon={LuRefreshCw}
        subtitle={
          source
            ? `Escolha a sessão que vai receber os dados de ${formatSessionTimeLabel(source)}.`
            : undefined
        }
        onClose={() => {
          if (!isSubmitting) onClose();
        }}
      />

      <FloatingPanelContent>
        <CustomWrapper>
          <div className={styles.root}>
            <section className={styles.summary}>
              <h4 className={styles.sectionTitle}>O que será levado</h4>
              <ul className={styles.summaryList}>
                {sourceFields.map((field) => (
                  <li key={field}>
                    <strong>{SESSION_COPY_FIELD_LABELS[field]}:</strong>{" "}
                    {formatFieldValue(field, sourceValues[field] as string | boolean)}
                  </li>
                ))}
                {sourceFields.length === 0 && <li>Nenhuma informação própria da sessão.</li>}
                <li>
                  {sourceAssignments.length === 0
                    ? "Nenhum formulário designado."
                    : `${sourceAssignments.length} ${
                        sourceAssignments.length === 1 ? "formulário designado" : "formulários designados"
                      } (movidos)`}
                </li>
              </ul>
              <p className={styles.note}>
                A sessão desatualizada é removida ao final. Para levar só parte das informações, use{" "}
                <strong>Copiar</strong> e depois <strong>Colar</strong>.
              </p>
            </section>

            <section className={styles.picker}>
              <h4 className={styles.sectionTitle}>Sessão de destino</h4>
              <SearchWrap maxWidth="100%">
                <SearchDynamicInputField
                  value={search}
                  onChange={setSearch}
                  placeholder="Buscar sessão por título, descrição ou local..."
                  maxLength={200}
                />
              </SearchWrap>

              {isLoadingList ? (
                <div className={styles.loaderWrap}>
                  <BaseLoader color="#666" size={22} />
                </div>
              ) : candidates.length === 0 ? (
                <EmptyStateFallback
                  size="compact"
                  title={debouncedSearch ? "Nenhuma sessão encontrada" : "Nenhuma sessão atual disponível"}
                  description={
                    debouncedSearch
                      ? "Tente outro termo de busca."
                      : "Só sessões que não estão desatualizadas podem receber os dados."
                  }
                />
              ) : (
                <div className={styles.sessionList}>
                  {candidates.map((session) => (
                    <SessionRowCard
                      key={session.id}
                      session={session}
                      period={period}
                      selected={session.id === selectedId}
                      badges={buildBadges(
                        session.id,
                        isSessionBlank(session, assignmentCountBySession.get(session.id) ?? 0),
                      )}
                      onClick={() => setSelectedId(session.id)}
                    />
                  ))}
                </div>
              )}

              {totalCandidates > candidates.length && (
                <p className={styles.note}>
                  Mostrando as primeiras {candidates.length} de {totalCandidates} sessões — use a busca
                  para encontrar as demais.
                </p>
              )}
            </section>

            {selectedSession && overwriteRows.length > 0 && (
              <AlertMessage dismissible={false}
                variant="warning"
                compact
                title="Esta sessão já tem informações"
                description={
                  <ul className={styles.overwriteList}>
                    {overwriteRows.map((row) => (
                      <li key={row.field}>
                        <strong>{row.label}:</strong> {row.current} → {row.next}
                      </li>
                    ))}
                  </ul>
                }
              />
            )}

            {selectedSession && sourceAssignments.length > 0 && (
              <p className={styles.note}>
                {sourceAssignments.length === 1
                  ? "O formulário passa a seguir o horário"
                  : `Os ${sourceAssignments.length} formulários passam a seguir o horário`}{" "}
                da sessão escolhida — a janela de avaliação deles muda junto.
              </p>
            )}
          </div>
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
          disabled={isSubmitting}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          scheme="primary"
          variant="filled"
          disabled={!selectedId}
          loading={isSubmitting}
          onClick={() => selectedId && onConfirm(selectedId)}
        >
          Sincronizar e remover desatualizada
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default SyncSessionFloatingPanel;
