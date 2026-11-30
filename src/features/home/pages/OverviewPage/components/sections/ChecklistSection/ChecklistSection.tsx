import React from "react";
import { useNavigate } from "react-router-dom";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import styles from "./ChecklistSection.module.scss";
import { ChecklistSectionProps } from "./types";
import ChecklistTaskCard from "@/features/home/pages/OverviewPage/components/ChecklistTaskCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { SkeletonCardList } from "@/shared/components/feedback/skeleton";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { LuArrowRight, LuListChecks } from "react-icons/lu";

const MY_TASKS_PATH = `${CompleteDesktopPaths.ACTIVITIES_TASKS}/meus`;

const ChecklistSection: React.FC<ChecklistSectionProps> = ({ tasks, isLoading = false, allDone = false }) => {
    const navigate = useNavigate();
    const done = tasks.filter((t) => t.completed).length;

    return (
        <HomeCardSection
            header={{
                title: "Minha Checklist",
                ...(allDone ? { subtitle: "Tudo em dia · últimas concluídas" } : {}),
                actionSlot: (
                    <div className={styles.actions}>
                        {tasks.length > 0 && !allDone && (
                            <span className={styles.counter} aria-label={`${done} de ${tasks.length} concluídas`}>
                                {done}/{tasks.length}
                            </span>
                        )}
                        <ButtonLink to={MY_TASKS_PATH} variant="outline" scheme="neutral" size="sm">
                            Minhas tarefas
                            <LuArrowRight size={13} />
                        </ButtonLink>
                    </div>
                ),
            }}
            className={styles.card}
        >
            {isLoading ? (
                <SkeletonCardList cardHeight="44px" gap={8} />
            ) : tasks.length === 0 ? (
                <div className={styles.empty}>
                    <EmptyStateFallback
                        icon={<LuListChecks />}
                        title="Nada na sua checklist"
                        description="Tarefas atribuídas a você aparecem aqui."
                        size="small"
                        variant="minimal"
                    />
                </div>
            ) : (
                <ul className={styles.list}>
                    {tasks.map((task) => (
                        <ChecklistTaskCard
                            key={task.id}
                            task={task}
                            // Minhas tarefas abre a sidebar da tarefa a partir de ?taskId=.
                            onClick={() => navigate(`${MY_TASKS_PATH}?taskId=${encodeURIComponent(task.id)}`)}
                        />
                    ))}
                </ul>
            )}
        </HomeCardSection>
    );
};

export default ChecklistSection;
