import React from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuPlus } from "react-icons/lu";
import HomeCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CreatePresentationFloatingPanel from "@/features/presentations/components/CreatePresentationFloatingPanel";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { formatCount } from "@/shared/utils/string/pluralize";
import images from "@/shared/utils/ui/images/images";
import { SkeletonCardList } from "@/shared/components/feedback/skeleton";
import { useHomePresentations } from "./hooks/useHomePresentations";
import { IdleHighlight, LiveHighlight, ResultHighlight, UpcomingHighlight } from "./components/PresentationHighlight";
import { PresentationActionRow, RecentPresentationRow } from "./components/PresentationListRows";
import type { HomePresentations } from "./types";
import styles from "./PresentationsSection.module.scss";

const MAX_ROWS = 4;
const MY_PRESENTATIONS_PATH = CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS;

// Destaque por prioridade: ao vivo → próxima → último resultado → nada.
function renderHighlight({ live, upcoming, lastResult }: HomePresentations) {
  if (live.length > 0) return <LiveHighlight live={live[0]} extraLiveCount={live.length - 1} />;
  if (upcoming) return <UpcomingHighlight upcoming={upcoming} />;
  if (lastResult) return <ResultHighlight result={lastResult} />;
  return <IdleHighlight />;
}

function buildSubtitle({ live, actions }: HomePresentations) {
  const parts = [
    live.length > 0 && `${live.length} ao vivo`,
    actions.length > 0 && formatCount(actions.length, "pendência", "pendências"),
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : "Nada pendente para você";
}

const PresentationsSection: React.FC = () => {
  const { data, canCreate, isLoading } = useHomePresentations();
  const createPanel = useSimpleToggle(false);

  const isEmpty =
    data.live.length === 0 && !data.upcoming && !data.lastResult && data.actions.length === 0 && data.recent.length === 0;
  const showActions = data.actions.length > 0;
  const hiddenActions = data.actions.length - MAX_ROWS;

  return (
    <HomeCardSection
      header={{
        title: "Apresentações",
        subtitle: isEmpty || isLoading ? undefined : buildSubtitle(data),
        actionSlot: (
          <ButtonLink to={MY_PRESENTATIONS_PATH} variant="outline" scheme="neutral" size="sm">
            Minhas apresentações
            <LuArrowRight size={13} />
          </ButtonLink>
        ),
      }}
      className={styles.card}
    >
      {isLoading ? (
        <SkeletonCardList cardHeight="64px" gap={8} />
      ) : isEmpty ? (
        <div className={styles.empty}>
          <EmptyStateFallback
            icon={<img src={images.presentation_images.presentation_colorful_icon} alt="" className={styles.emptyIcon} />}
            iconType="custom"
            title="Você ainda não tem apresentações"
            description={
              canCreate
                ? "Crie uma apresentação para organizar bancas, projetos, formulários e avaliadores."
                : "Quando te adicionarem a uma apresentação, ela aparece aqui com o que você precisa fazer."
            }
            size="small"
            variant="minimal"
            cta={
              canCreate ? (
                <Button leftIcon={LuPlus} scheme="primary" radius="pill" size="sm" onClick={createPanel.open}>
                  Criar apresentação
                </Button>
              ) : undefined
            }
          />
        </div>
      ) : (
        <div className={styles.body}>
          <div className={styles.highlight}>{renderHighlight(data)}</div>

          <div className={styles.listColumn}>
            <span className={styles.listTitle}>{showActions ? "Para você" : "Recentes"}</span>
            <ul className={styles.list}>
              {showActions
                ? data.actions.slice(0, MAX_ROWS).map((action) => (
                    <PresentationActionRow key={`${action.kind}-${action.presentationId}`} action={action} />
                  ))
                : data.recent.slice(0, MAX_ROWS).map((p) => <RecentPresentationRow key={p.id} presentation={p} />)}
            </ul>
            {showActions && hiddenActions > 0 && (
              <Link to={MY_PRESENTATIONS_PATH} className={styles.more}>
                +{formatCount(hiddenActions, "pendência", "pendências")}
              </Link>
            )}
          </div>
        </div>
      )}

      {canCreate && <CreatePresentationFloatingPanel isOpen={createPanel.isOpen} onClose={createPanel.close} />}
    </HomeCardSection>
  );
};

export default PresentationsSection;
