import React from "react";
import { LuArrowRight, LuFolder, LuCalendar, LuCalendarCheck, LuClock, LuMapPin, LuRadio, LuTimer } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import {
  DateBlock,
  Eyebrow,
  InfoChip,
  MainBlock,
  MetaList,
  ProgressBar,
  ProjectAvatar,
  ProjectBadge,
  SectionCard,
  SectionPanel,
  SectionRow,
} from "./SectionParts";
import { formatClock, formatRemaining, formatSlot, formatWindow } from "./sectionFormat.helpers";
import type { SectionStateProps } from "./sectionStates.types";
import styles from "./MyCurrentEvaluationsSection.module.scss";

const LiveSectionState: React.FC<SectionStateProps> = ({ section, now, onOpenEvaluation }) => {
  const { main, items, kpis } = section;
  if (!main) return null;

  const started = main.status === "in_progress";
  const remainingMs = main.deadlineAt ? new Date(main.deadlineAt).getTime() - now : null;
  const session = [main.sessionLocation ?? main.sessionTitle, formatWindow(main.startsAt, main.endsAt)].filter(Boolean).join(" · ");
  const progress = kpis.mainEventProgress;
  const nextDeadlineMs = kpis.nextDeadlineAt ? new Date(kpis.nextDeadlineAt).getTime() - now : null;

  return (
    <SectionCard
      illustration={images.evaluation_images.illustrations.my_evaluations_live_illustration}
      illustrationBadge={<ProjectBadge url={main.projectImageUrl} />}
      main={
        <>
          <MainBlock
            eyebrow={
              <Eyebrow icon={LuRadio} tone="amber">
                {started ? "Em andamento agora" : "Disponível agora"}
              </Eyebrow>
            }
            title={main.formTitle ?? "Formulário removido"}
          >
            <MetaList
              items={[
                { icon: LuFolder, text: main.projectName ?? "Projeto removido" },
                { icon: LuCalendar, text: main.eventName },
                { icon: LuMapPin, text: session || null },
              ]}
            />
            {main.questionsTotal > 0 && <ProgressBar answered={main.answeredCount} total={main.questionsTotal} />}
          </MainBlock>
          <div className={styles.actions}>
            {remainingMs !== null && remainingMs > 0 && (
              <InfoChip icon={LuClock} tone="amber">
                Vence em {formatRemaining(remainingMs)}
              </InfoChip>
            )}
            <button type="button" className={styles.ctaPrimary} onClick={() => onOpenEvaluation(main)}>
              {started ? "Continuar avaliação" : "Iniciar avaliação"} <LuArrowRight aria-hidden="true" />
            </button>
          </div>
        </>
      }
      side={
        <SectionPanel title="Na fila" count={items.length}>
          {items.length === 0 ? (
            <p className={styles.panelEmpty}>Nada mais por enquanto.</p>
          ) : (
            items.map((item) => {
              const scheduledAt = item.status === "scheduled" ? item.startsAt : null;
              const project = item.projectName ?? "Projeto removido";
              return (
                <SectionRow
                  key={item.id}
                  lead={
                    scheduledAt ? (
                      <DateBlock iso={scheduledAt} size="sm" />
                    ) : (
                      <ProjectAvatar url={item.projectImageUrl} className={styles.leadSm} />
                    )
                  }
                  title={item.formTitle ?? "Formulário removido"}
                  sub={
                    scheduledAt
                      ? `${project} · ${formatClock(scheduledAt)}`
                      : item.deadlineAt
                        ? `${project} · vence ${formatSlot(item.deadlineAt, now).toLowerCase()}`
                        : project
                  }
                  onClick={() => onOpenEvaluation(item)}
                />
              );
            })
          )}
        </SectionPanel>
      }
      stats={[
        ...(progress
          ? [
              {
                key: "progress",
                icon: LuCalendarCheck,
                content: (
                  <>
                    <strong>{progress.completed}</strong> de {progress.total} concluídas
                  </>
                ),
              },
            ]
          : []),
        ...(nextDeadlineMs !== null && nextDeadlineMs > 0
          ? [{ key: "deadline", icon: LuTimer, content: <>Próximo prazo em {formatRemaining(nextDeadlineMs)}</> }]
          : []),
        {
          key: "open",
          icon: LuCalendar,
          content: (
            <>
              <strong>{kpis.openNowCount}</strong> {kpis.openNowCount === 1 ? "avaliação aberta" : "avaliações abertas"}
            </>
          ),
        },
      ]}
    />
  );
};

export default LiveSectionState;
