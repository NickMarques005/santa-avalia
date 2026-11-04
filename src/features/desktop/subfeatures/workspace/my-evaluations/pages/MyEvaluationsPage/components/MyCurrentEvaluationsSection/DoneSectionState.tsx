import React from "react";
import { LuArrowRight, LuCalendarCheck, LuCircleCheck, LuClipboardCheck, LuClock, LuFolderCheck, LuLayers } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import { Eyebrow, MainBlock, MetaList, ProgressBar, ProjectAvatar, SectionCard, SectionPanel, SectionRow } from "./SectionParts";
import { formatDayMonth, formatPastMoment } from "./sectionFormat.helpers";
import type { SectionStateProps } from "./sectionStates.types";
import styles from "./MyCurrentEvaluationsSection.module.scss";

const DoneSectionState: React.FC<SectionStateProps> = ({ section, now, onViewResponse, onShowStatus }) => {
  const { counts, items, kpis } = section;
  const { lastSubmitted } = kpis;

  const title =
    counts.completed === 0
      ? "Nenhuma avaliação concluída"
      : `Você concluiu ${counts.completed} de ${counts.total} ${counts.total === 1 ? "avaliação" : "avaliações"}`;

  return (
    <SectionCard
      illustration={images.evaluation_images.illustrations.my_evaluations_done_illustration}
      main={
        <>
          <MainBlock
            eyebrow={
              <Eyebrow icon={LuCircleCheck} tone="green">
                Tudo em dia
              </Eyebrow>
            }
            title={title}
          >
            {counts.total > 0 && (
              <ProgressBar
                answered={counts.completed}
                total={counts.total}
                tone="green"
                label={`${counts.completed} de ${counts.total} ${counts.total === 1 ? "avaliação concluída" : "avaliações concluídas"}`}
              />
            )}
            {lastSubmitted && <MetaList items={[{ icon: LuClock, text: `Última enviada ${formatPastMoment(lastSubmitted.at, now)}` }]} />}
          </MainBlock>
          {counts.completed > 0 && (
            <div className={styles.actions}>
              <button type="button" className={styles.ctaOutlined} onClick={() => onShowStatus("completed")}>
                Ver minhas respostas <LuArrowRight aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      }
      side={
        <SectionPanel title="Respostas recentes">
          {items.length === 0 ? (
            <p className={styles.panelEmpty}>Nenhuma resposta enviada.</p>
          ) : (
            items.map((item) => (
              <SectionRow
                key={item.id}
                lead={<ProjectAvatar url={item.projectImageUrl} icon={LuClipboardCheck} className={styles.leadSm} />}
                title={item.formTitle ?? "Formulário removido"}
                sub={[item.projectName ?? "Projeto removido", item.submittedAt && formatPastMoment(item.submittedAt, now)].filter(Boolean).join(" · ")}
                onClick={() => onViewResponse(item)}
              />
            ))
          )}
        </SectionPanel>
      }
      stats={[
        {
          key: "projects",
          icon: LuFolderCheck,
          content: (
            <>
              <strong>{kpis.completedProjectsCount}</strong> {kpis.completedProjectsCount === 1 ? "projeto avaliado" : "projetos avaliados"}
            </>
          ),
        },
        {
          key: "events",
          icon: LuLayers,
          content: (
            <>
              <strong>{kpis.completedEventsCount}</strong> {kpis.completedEventsCount === 1 ? "evento" : "eventos"}
            </>
          ),
        },
        ...(lastSubmitted
          ? [
              {
                key: "last",
                icon: LuCalendarCheck,
                content: (
                  <>
                    Última em {formatDayMonth(lastSubmitted.at)}
                    {lastSubmitted.projectName && ` · ${lastSubmitted.projectName}`}
                  </>
                ),
              },
            ]
          : []),
      ]}
    />
  );
};

export default DoneSectionState;
