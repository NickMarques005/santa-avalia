import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LuFolder, LuGraduationCap } from "react-icons/lu";
import styles from "./RankingProjectSection.module.scss";
import RankingSlider from "./RankingSlider";
import sliderStyles from "./RankingSlider.module.scss";
import cardStyles from "@/features/main/pages/PublicProjectsLandingPage/components/RankingProjectCard/RankingProjectCard.module.scss";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";
import RankingProjectCard from "@/features/main/pages/PublicProjectsLandingPage/components/RankingProjectCard";
import PublicRequestErrorState from "@/features/main/components/PublicRequestErrorState";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { usePublicProjectRanking } from "@/features/projects/services/public";
import { SkeletonBox } from "@/shared/components/feedback/skeleton";
import images from "@/shared/utils/ui/images/images";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { pluralize } from "@/shared/utils/string/pluralize";
const RANKING_LIMIT = 10;
const SKELETON_CARDS = 4;
const EVENT_FALLBACK_ILLUSTRATION =
  images.event_images.illustrations.public_event_illustration;
const HEADER_ILLUSTRATION =
  images.main_images.illustration.public_projects_ranking_header_illustration;

// Top 10 de cada evento que publicou resultados nos últimos 3 meses (a API corta em 10 eventos, do mais recente
// ao mais antigo). Com mais de um, as abas trocam o evento. Sem nenhum (`data: []`) a seção some inteira.
const RankingProjectSection: React.FC = () => {
  const { data, isPending, isError, error, isFetching, refetch } =
    usePublicProjectRanking({ limit: RANKING_LIMIT });
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const rankings = data?.data ?? [];
  const current =
    rankings.find((ranking) => ranking.event.slug === selectedSlug) ?? rankings[0] ?? null;
  const projects = current?.items ?? [];
  const event = current?.event ?? null;

  if (!isPending && !isError && rankings.length === 0) return null;

  return (
    <section className={styles.panel} aria-labelledby="ranking-projects-title">
      {rankings.length > 1 && (
        <div className={styles.tabsBar}>
          <HorizontalScrollSlider>
            <div className={styles.tabs} role="tablist" aria-label="Eventos do ranking">
              {rankings.map(({ event: tab }) => (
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
            <h2 id="ranking-projects-title" className={styles.title}>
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
                "Ranking de projetos"
              )}
            </h2>
            <p className={styles.subtitle}>
              Top {projects.length || RANKING_LIMIT}{" "}
              {projects.length === 1
                ? "projeto melhor avaliado"
                : "projetos melhores avaliados"}
              {event && ` · Resultados publicados em ${formatDateBR(event.publishedAt)}`}
            </p>

            {(event?.projectsCount ?? 0) > 0 && event && (
              <ul className={styles.chips}>
                <li className={`${styles.chip} ${styles.chipBrand}`}>
                  <span className={styles.chipIcon}>
                    <LuFolder aria-hidden />
                  </span>
                  <span>
                    <strong>{event.projectsCount}</strong> {pluralize(event.projectsCount, "projeto", "projetos")}
                  </span>
                </li>
                {(event.disciplinesCount ?? 0) > 0 && (
                  <li className={`${styles.chip} ${styles.chipInk}`}>
                    <span className={styles.chipIcon}>
                      <LuGraduationCap aria-hidden size={18} />
                    </span>
                    <span>
                      <strong>{event.disciplinesCount}</strong>{" "}
                      {pluralize(event.disciplinesCount, "disciplina", "disciplinas")}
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
        // Mesmo trilho do RankingSlider e mesmas classes do RankingProjectCard: o skeleton ocupa exatamente o espaço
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
                      <div className={cardStyles.stats}>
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
          subject="o ranking"
          onRetry={() => void refetch()}
          isRetrying={isFetching}
          size="small"
        />
      ) : (
        <RankingSlider key={event?.slug} label={`Top ${projects.length} projetos`}>
          {projects.map((project) => (
            <RankingProjectCard key={project.id} project={project} />
          ))}
        </RankingSlider>
      )}
    </section>
  );
};

export default RankingProjectSection;
