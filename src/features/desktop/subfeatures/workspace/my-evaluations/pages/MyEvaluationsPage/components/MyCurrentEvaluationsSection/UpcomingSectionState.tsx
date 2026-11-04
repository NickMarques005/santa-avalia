import React from "react";
import { LuArrowRight, LuFolder, LuCalendar, LuCalendarClock, LuClock, LuMapPin } from "react-icons/lu";
import {
  DateBlock,
  Eyebrow,
  InfoChip,
  MainBlock,
  MetaList,
  ProjectAvatar,
  SectionCard,
  SectionPanel,
  SectionRow,
} from "./SectionParts";
import images from "@/shared/utils/ui/images/images";
import useBreakpointDown from "@/shared/hooks/ui/useBreakpointDown";
import { formatClock, formatRelativeDay, formatSlot, formatStartsIn, formatWindow } from "./sectionFormat.helpers";
import type { SectionStateProps } from "./sectionStates.types";
import styles from "./MyCurrentEvaluationsSection.module.scss";

// Abaixo disso o chip vira âmbar e o botão passa a primário.
const SOON_MS = 3 * 60 * 60 * 1000;

const UpcomingSectionState: React.FC<SectionStateProps> = ({ section, now, onOpenEvaluation, onShowStatus }) => {
  const { main, items, kpis } = section;
  const compact = useBreakpointDown("mobileLarge");
  if (!main) return null;

  const startsInMs = main.startsAt ? new Date(main.startsAt).getTime() - now : null;
  const soon = startsInMs !== null && startsInMs <= SOON_MS;
  const session = [main.sessionLocation ?? main.sessionTitle, formatWindow(main.startsAt, main.endsAt)].filter(Boolean).join(" · ");
  const relativeDay = main.startsAt ? formatRelativeDay(main.startsAt, now) : null;
  // Compacto: data e contagem moram só no chip ("Amanhã · 13:00 · em 22 horas"); o eyebrow não repete o dia.
  const chipLabel =
    startsInMs === null || startsInMs <= 0
      ? "Começando agora"
      : compact
        ? `${formatSlot(main.startsAt!, now)} · em ${formatStartsIn(startsInMs)}`
        : `Começa em ${formatStartsIn(startsInMs)}`;
  const eventEndsInMs = main.deadlineAt ? new Date(main.deadlineAt).getTime() - now : null;

  return (
    <SectionCard
      illustration={images.evaluation_images.illustrations.my_evaluations_upcoming_illustration}
      main={
        <>
          <MainBlock
            lead={
              main.startsAt ? (
                <DateBlock iso={main.startsAt} today={relativeDay === "hoje"} />
              ) : (
                <ProjectAvatar url={main.projectImageUrl} />
              )
            }
            eyebrow={
              <Eyebrow icon={LuCalendarClock}>Próxima avaliação{relativeDay && !compact && ` · ${relativeDay}`}</Eyebrow>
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
          </MainBlock>
          <div className={styles.actions}>
            <InfoChip icon={LuClock} tone={soon ? "amber" : "neutral"}>
              {chipLabel}
            </InfoChip>
            <button type="button" className={soon ? styles.ctaPrimary : styles.ctaOutlined} onClick={() => onOpenEvaluation(main)}>
              Ver detalhes <LuArrowRight aria-hidden="true" />
            </button>
          </div>
        </>
      }
      side={
        <SectionPanel
          title="Próximas"
          count={items.length}
          footer={
            <button type="button" className={styles.panelLink} onClick={() => onShowStatus("scheduled")}>
              Ver agenda completa <LuArrowRight aria-hidden="true" />
            </button>
          }
        >
          {items.length === 0 && <p className={styles.panelEmpty}>Nenhuma outra avaliação agendada.</p>}
          {items.map((item) => (
            <SectionRow
              key={item.id}
              lead={
                item.startsAt ? (
                  <DateBlock iso={item.startsAt} size="sm" />
                ) : (
                  <ProjectAvatar url={item.projectImageUrl} className={styles.leadSm} />
                )
              }
              title={item.formTitle ?? "Formulário removido"}
              sub={[item.projectName ?? "Projeto removido", item.startsAt && formatClock(item.startsAt)].filter(Boolean).join(" · ")}
              onClick={() => onOpenEvaluation(item)}
            />
          ))}
        </SectionPanel>
      }
      stats={[
        {
          key: "week",
          icon: LuCalendarClock,
          content: (
            <>
              <strong>{kpis.next7dCount}</strong> {kpis.next7dCount === 1 ? "agendada" : "agendadas"} esta semana
            </>
          ),
        },
        {
          key: "projects",
          icon: LuFolder,
          content: (
            <>
              <strong>{kpis.upcomingProjectsCount}</strong> {kpis.upcomingProjectsCount === 1 ? "projeto" : "projetos"}
            </>
          ),
        },
        ...(eventEndsInMs !== null && eventEndsInMs > 0
          ? [{ key: "ends", icon: LuClock, content: <>Evento encerra em {formatStartsIn(eventEndsInMs)}</> }]
          : []),
      ]}
    />
  );
};

export default UpcomingSectionState;
