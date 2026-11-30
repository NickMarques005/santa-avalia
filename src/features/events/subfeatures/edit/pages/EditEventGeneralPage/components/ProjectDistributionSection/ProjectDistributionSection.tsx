import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LuChartPie } from "react-icons/lu";
import styles from "./ProjectDistributionSection.module.scss";
import { ProjectDistributionSectionProps } from "./types";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import DistributionDonut from "./components/DistributionDonut";
import DistributionLegend from "./components/DistributionLegend";
import DistributionSkeleton from "./components/DistributionSkeleton";
import EvaluatorCoverageCard from "./components/EvaluatorCoverageCard";
import SectionAsyncBody from "../SectionAsyncBody";
import SectionViewAllLink from "../SectionViewAllLink";
import { buildDistributionData } from "./helpers/buildDistributionData";

const ProjectDistributionSection: React.FC<ProjectDistributionSectionProps> = ({
  eventId,
  isEventClosed = false,
  projects,
  loadState,
}) => {
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState<string | null>(null);
  const projectsPath = getCompleteResourcePath(eventId, "PROJECTS");

  const data = useMemo(() => (projects ? buildDistributionData(projects) : null), [projects]);

  return (
    <PageSectionCard
      title="Distribuição de Projetos"
      icon={LuChartPie}
      iconSize={22}
      showIconWrapper={false}
      hasDivider={false}
      headerRight={<SectionViewAllLink label="Ver todos" to={projectsPath} />}
      className={styles.section}
    >
      <div className={styles.body}>
        <SectionAsyncBody state={loadState} skeleton={<DistributionSkeleton />}>
          {data && (
            <>
              {/* O painel do gráfico cresce (flex: 1) e centraliza donut + legenda na altura
                  que sobrar, então a seção nunca fica com faixa vazia */}
              <div className={styles.chartPanel}>
                <DistributionDonut
                  items={data.distribution}
                  total={data.total}
                  activeStatus={activeStatus}
                  onActiveChange={setActiveStatus}
                />
                <DistributionLegend
                  items={data.distribution}
                  activeStatus={activeStatus}
                  onActiveChange={setActiveStatus}
                />
              </div>

              {/* Sem projetos não há o que cobrir ("0 de 0" só poluiria) e, com o evento encerrado, a
                  cobertura de avaliadores já não é uma pendência */}
              {data.total > 0 && !isEventClosed && (
                <EvaluatorCoverageCard
                  coverage={data.evaluatorCoverage}
                  onViewProjects={() => navigate(projectsPath)}
                />
              )}
            </>
          )}
        </SectionAsyncBody>
      </div>
    </PageSectionCard>
  );
};

export default ProjectDistributionSection;
