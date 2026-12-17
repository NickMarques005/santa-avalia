import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LayoutGroup, MotionConfig, motion, type Variants } from "framer-motion";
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

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
// Só os primeiros cards (os visíveis) entram em cascata; os de fora da tela já chegam prontos.
const MAX_STAGGERED_CARDS = 5;

// Entrada da seção: o painel sobe e o conteúdo vem em cascata (abas → cabeçalho → cards).
const panelVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, when: "beforeChildren", staggerChildren: 0.08 },
  },
};

const riseVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
};

// Troca de evento: o conteúdo desliza no sentido da aba escolhida (direita → entra pela direita). Direção 0 (primeira
// carga, skeleton → conteúdo) vira só fade + desfoque.
const stageVariants: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 36, filter: "blur(6px)" }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.42, ease: EASE_OUT },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -28,
    filter: "blur(4px)",
    transition: { duration: 0.22, ease: "easeIn" },
  }),
};

const cardVariants: Variants = {
  enter: { opacity: 0, y: 18, scale: 0.97 },
  center: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT, delay: 0.1 + Math.min(index, MAX_STAGGERED_CARDS) * 0.07 },
  }),
};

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
  const [selection, setSelection] = useState<{ slug: string | null; direction: number }>({
    slug: null,
    direction: 0,
  });

  const blocks = data?.data ?? [];
  const current =
    blocks.find((block) => block.event.slug === selection.slug) ?? blocks[0] ?? null;
  const projects = useMemo(() => toAwardedProjects(current?.awards ?? []), [current]);
  const awardsCount = current?.awards.length ?? 0;
  const event = current?.event ?? null;

  if (!isPending && !isError && blocks.length === 0) return null;

  const currentIndex = blocks.findIndex((block) => block.event.slug === event?.slug);
  const selectEvent = (slug: string, index: number) => {
    if (slug === event?.slug) return;
    setSelection({ slug, direction: index > currentIndex ? 1 : -1 });
  };

  const stageKey = isPending ? "loading" : (event?.slug ?? "empty");

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        className={styles.panel}
        aria-labelledby="awarded-projects-title"
        variants={panelVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* As abas só montam quando os dados chegam (depois da entrada do painel): animam sozinhas, sem herdar o
            "hidden" do painel — herdando, ficariam invisíveis pra sempre. */}
        {blocks.length > 1 && (
          <motion.div className={styles.tabsBar} variants={riseVariants} initial="hidden" animate="visible">
            <HorizontalScrollSlider>
              <LayoutGroup id="awarded-projects-tabs">
                <div className={styles.tabs} role="tablist" aria-label="Eventos com premiação">
                  {blocks.map(({ event: tab }, index) => {
                    const active = tab.slug === event?.slug;
                    return (
                      <button
                        key={tab.slug}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`${styles.tab} ${active ? styles.tabActive : ""}`}
                        onClick={() => selectEvent(tab.slug, index)}
                        title={tab.name}
                      >
                        {active && (
                          <motion.span
                            layoutId="awarded-projects-tab-indicator"
                            className={styles.tabIndicator}
                            transition={{ type: "spring", stiffness: 380, damping: 34 }}
                            aria-hidden
                          />
                        )}
                        <span className={styles.tabLabel}>{tab.name}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </HorizontalScrollSlider>
          </motion.div>
        )}

        <motion.div className={styles.stageArea} variants={riseVariants}>
          {/* Fora do palco que desliza: o troféu fica parado e só "comemora" a cada troca de evento. */}
          <div className={styles.illustration} aria-hidden>
            <motion.img
              key={event?.slug ?? "default"}
              src={HEADER_ILLUSTRATION}
              alt=""
              className={styles.illustrationImage}
              initial={{ opacity: 0, scale: 0.86, rotate: -8, y: 8 }}
              animate={{ opacity: 0.45, scale: 1, rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.1 }}
            />
          </div>

          <AnimatePresence mode="wait" custom={selection.direction}>
            <motion.div
              key={stageKey}
              custom={selection.direction}
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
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
                        <li className={styles.chip}>
                          <span className={styles.chipIcon}>
                            <LuFolder aria-hidden />
                          </span>
                          <span>
                            <strong>{event.awardedCount}</strong> {pluralize(event.awardedCount, "projeto premiado", "projetos premiados")}
                          </span>
                        </li>
                        {awardsCount > 0 && (
                          <li className={styles.chip}>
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
                <ProjectsSlider label={`${projects.length} projetos premiados`}>
                  {projects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      className={styles.cardMotion}
                      custom={index}
                      variants={cardVariants}
                    >
                      <AwardedProjectCard project={project} />
                    </motion.div>
                  ))}
                </ProjectsSlider>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
};

export default AwardedProjectsSection;
