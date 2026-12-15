import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LuAward, LuFolder } from "react-icons/lu";
import styles from "./AwardedProjectsSection.module.scss";
import ProjectsSlider from "./ProjectsSlider";
import sliderStyles from "./ProjectsSlider.module.scss";
import cardStyles from "@/features/main/pages/PublicProjectsLandingPage/components/AwardedProjectCard/AwardedProjectCard.module.scss";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";
import AwardedProjectCard, { type AwardedProject } from "@/features/main/pages/PublicProjectsLandingPage/components/AwardedProjectCard/AwardedProjectCard";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { usePublicProjectAwards } from "@/features/projects/services/public";
import type { PublicAward } from "@/features/projects/types/project.public.types";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";
import images from "@/shared/utils/ui/images/images";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { pluralize } from "@/shared/utils/string/pluralize";
const SKELETON_CARDS = 4;
const EVENT_FALLBACK_ILLUSTRATION =
  images.event_images.illustrations.public_event_illustration;
const HEADER_ILLUSTRATION =
  images.main_images.illustration.public_projects_awards_header_illustration;

// Um projeto por card, com todos os prêmios que ganhou no evento (na ordem da premiação). Sem nota nem posição.
const toAwardedProjects = (awards: PublicAward[]): AwardedProject[] => {
  const byId = new Map<string, AwardedProject>();
  for (const award of awards) {
    for (const project of award.projects) {
      const entry = byId.get(project.id) ?? { ...project, awards: [] };
      entry.awards.push({ id: award.id, name: award.name, icon: award.icon });
      byId.set(project.id, entry);
    }
  }
  return [...byId.values()];
};

// Premiados de cada evento que divulgou resultados nos últimos 3 meses (a API corta em 10 eventos, do mais recente
// ao mais antigo). Com mais de um, as abas trocam o evento. Sem nenhum (`data: []`) a seção some inteira.
const AwardedProjectsSection: React.FC = () => {
  const { data, isPending, isError, error, isFetching, refetch } = usePublicProjectAwards();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const blocks = data?.data ?? [];
  const current =
    blocks.find((block) => block.event.slug === selectedSlug) ?? blocks[0] ?? null;
  const projects = useMemo(() => toAwardedProjects(current?.awards ?? []), [current]);
  const awardsCount = current?.awards.length ?? 0;
  const event = current?.event ?? null;

  if (!isPending && !isError && blocks.length === 0) return null;

  return (
    <section className={styles.panel} aria-labelledby="awarded-projects-title">
      {blocks.length > 1 && (
        <div className={styles.tabsBar}>
          <HorizontalScrollSlider>
            <div className={styles.tabs} role="tablist" aria-label="Eventos com premiação">
              {blocks.map(({ event: tab }) => (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={tab.slug === event?.slug}
                  className={`${styles.tab} ${tab.slug === event?.slug ? styles.tabActive : ""}`}
                  onClick={() => setSelectedSlug(tab.slug)}
                  title={tab.name}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </HorizontalScrollSlider>
        </div>
      )}

      <div className={styles.header}>
        <div className={styles.identity}>
          {isPending ? (
            <SkeletonBox
              width={64}
              height={64}
              radius="50%"
              className={styles.avatarSkeleton}
            />
          ) : event?.avatarUrl ? (
            <img src={event.avatarUrl} alt="" className={styles.avatar} />
          ) : (
            <img
              src={EVENT_FALLBACK_ILLUSTRATION}
              alt=""
              className={`${styles.avatar} ${styles.avatarFallback}`}
            />
          )}

          <div className={styles.headings}>
            <h2 id="awarded-projects-title" className={styles.title}>
              {isPending ? (
                <SkeletonBox width="min(420px, 70vw)" height={30} />
              ) : event ? (
                <Link
                  to={eventViewPath(event.slug)}
                  className={styles.eventLink}
                >
                  {event.name}
                </Link>
              ) : (
                "Projetos premiados"
              )}
            </h2>
            <p className={styles.subtitle}>
              Projetos premiados
              {event && ` · Resultados divulgados em ${formatDateBR(event.publishedAt)}`}
            </p>

            {event && (
              <ul className={styles.chips}>
                <li className={`${styles.chip} ${styles.chipBrand}`}>
                  <span className={styles.chipIcon}>
                    <LuFolder aria-hidden />
                  </span>
                  <span>
                    <strong>{event.awardedCount}</strong> {pluralize(event.awardedCount, "projeto premiado", "projetos premiados")}
                  </span>
                </li>
                {awardsCount > 0 && (
                  <li className={`${styles.chip} ${styles.chipInk}`}>
                    <span className={styles.chipIcon}>
                      <LuAward aria-hidden size={18} />
                    </span>
                    <span>
                      <strong>{awardsCount}</strong> {pluralize(awardsCount, "premiação", "premiações")}
                    </span>
                  </li>
                  )}
              </ul>
            )}
          </div>
        </div>

        <div className={styles.illustration} aria-hidden>
          <img
            src={HEADER_ILLUSTRATION}
            alt=""
            className={styles.illustrationImage}
          />
        </div>
      </div>

      {isPending ? (
        // Mesmo trilho do ProjectsSlider e mesmas classes do AwardedProjectCard: o skeleton ocupa exatamente o espaço
        // dos cards reais em qualquer largura (colunas, paddings, capa 16:9, título de 2 linhas, chip de disciplina).
        <div className={sliderStyles.slider} aria-hidden>
          <div className={sliderStyles.viewport}>
            <div className={`${sliderStyles.track} ${styles.skeletonTrack}`}>
              {Array.from({ length: SKELETON_CARDS }, (_, index) => (
                <div key={index} className={sliderStyles.slide}>
                  <div className={`${cardStyles.card} ${styles.skeletonCard}`}>
                    <SkeletonBox height="auto" radius={12} style={{ aspectRatio: "16 / 9" }} />
                    <div className={cardStyles.body}>
                      <div className={`${cardStyles.title} ${styles.skeletonTitle}`}>
                        <SkeletonBox width="90%" height="0.9em" />
                        <SkeletonBox width="60%" height="0.9em" />
                      </div>
                      <div className={cardStyles.awards}>
                        <SkeletonBox width="60%" height="1.2em" />
                      </div>
                      <div className={cardStyles.disciplines}>
                        <SkeletonBox width={110} height={28} radius={999} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : isError && projects.length === 0 ? (
        <PublicRequestErrorState
          error={error}
          subject="os premiados"
          onRetry={() => void refetch()}
          isRetrying={isFetching}
          size="small"
        />
      ) : (
        <ProjectsSlider key={event?.slug} label={`${projects.length} projetos premiados`}>
          {projects.map((project) => (
            <AwardedProjectCard key={project.id} project={project} />
          ))}
        </ProjectsSlider>
      )}
    </section>
  );
};

export default AwardedProjectsSection;
