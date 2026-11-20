import React from "react";
import { LuArrowRight, LuCalendar, LuCircleCheck, LuCircleSlash, LuClipboardCheck, LuClock, LuFolderCheck, LuLayers } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import { Eyebrow, MainBlock, MetaList, ProgressBar, ProjectAvatar, SectionCard, SectionPanel, SectionRow } from "./SectionParts";
import { formatPastMoment } from "./sectionFormat.helpers";
import type { SectionStateProps } from "./sectionStates.types";
import styles from "./MyCurrentEvaluationsSection.module.scss";

// "Done" = nada aberto nem por vir ("tudo em dia"), não "tudo concluído". O título conta só o que foi enviado; a barra e as
// não realizadas olham apenas o evento mais recente, para perdidas antigas não ficarem para sempre no topo.
const DoneSectionState: React.FC<SectionStateProps> = ({ section, now, onViewResponse, onShowStatus }) => {
  const { counts, items, kpis } = section;
  const { lastSubmitted, lastEvent } = kpis;

  const title =
    counts.completed === 0
      ? "Nenhuma avaliação pendente"
      : `Você já enviou ${counts.completed} ${counts.completed === 1 ? "avaliação" : "avaliações"}`;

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
            <MetaList
              items={[
                { icon: LuCalendar, text: lastEvent?.eventName ? `Último evento: ${lastEvent.eventName}` : null },
                { icon: LuClock, text: lastSubmitted ? `Última enviada ${formatPastMoment(lastSubmitted.at, now)}` : null },
              ]}
            />
            {lastEvent && lastEvent.total > 0 && (
              <ProgressBar
                answered={lastEvent.completed}
                total={lastEvent.total}
                tone="green"
                label={`${lastEvent.completed} de ${lastEvent.total} ${lastEvent.total === 1 ? "concluída" : "concluídas"} no evento`}
              />
            )}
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
        // Informativo (sem alerta): o evento já passou, não há o que fazer — o detalhe fica na aba "Não avaliadas".
        ...(lastEvent && lastEvent.missed > 0
          ? [
              {
                key: "missed",
                icon: LuCircleSlash,
                content: (
                  <>
                    <strong>{lastEvent.missed}</strong> não {lastEvent.missed === 1 ? "realizada" : "realizadas"} no último evento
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
