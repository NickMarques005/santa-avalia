import React, { useState } from "react";
import { Outlet, useLocation, useParams } from "react-router-dom";
import {
  LuArrowLeft,
  LuCalendarDays,
  LuClipboardPen,
  LuFlag,
  LuLayers,
  LuLock,
  LuPencil,
  LuPlay,
  LuSettings,
} from "react-icons/lu";
import { FaPersonChalkboard } from "react-icons/fa6";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import images from "@/shared/utils/ui/images/images";
import type { TabOption } from "@/shared/types/components/tab.types";
import {
  useGetPresentation,
  useListPresentationProjects,
  usePresentationLifecycle,
} from "@/features/presentations/services/presentation.api";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import {
  presentationPath,
  type PresentationTab,
} from "@/features/presentations/constants/presentationPaths";
import { getPresentationStartBlocker } from "@/features/presentations/helpers/presentationSetup";
import { usePresentationRealtime } from "@/features/presentations/hooks/usePresentationRealtime";
import EditPresentationInfoFloatingPanel from "@/features/presentations/components/EditPresentationInfoFloatingPanel/EditPresentationInfoFloatingPanel";
import type { PresentationOutletContext } from "./presentationOutlet";
import styles from "./PresentationStructure.module.scss";

const TABS: TabOption<PresentationTab>[] = [
  { label: "Geral", value: "geral", icon: LuClipboardPen },
  { label: "Recursos", value: "recursos", icon: LuLayers },
  { label: "Configurações", value: "configuracoes", icon: LuSettings },
];

// Moldura da página de uma apresentação: cabeçalho com status e a ação do momento (iniciar/encerrar) + abas.
// A apresentação acontece nesta mesma rota — não existe uma rota "ao vivo" separada.
const PresentationStructure: React.FC = () => {
  const { presentationId } = useParams<{ presentationId: string }>();
  const { pathname } = useLocation();
  const { navigateTo } = useNavigationHelper();
  const { user } = useUser();
  const { success, error } = useRequestToast();
  const [confirm, setConfirm] = useState<"start" | "finish" | null>(null);
  const [editInfoOpen, setEditInfoOpen] = useState(false);

  const presentationQuery = useGetPresentation(presentationId);
  // Cronômetros e vez ao vivo (room da apresentação).
  usePresentationRealtime(presentationId);
  const projectsQuery = useListPresentationProjects(presentationId);
  const lifecycle = usePresentationLifecycle();

  const presentation = presentationQuery.data?.data;
  const projects = projectsQuery.data?.data ?? [];

  if (presentationQuery.isLoading) {
    return (
      <ScreenFrame>
        <BaseLoader />
      </ScreenFrame>
    );
  }

  if (!presentation || !presentationId) {
    return (
      <ScreenFrame>
        <EmptyStateFallback
          icon={<FaPersonChalkboard />}
          title="Apresentação não encontrada."
          description="Ela pode ter sido excluída ou você não participa dela."
          size="small"
          variant="minimal"
          cta={
            <Button
              scheme="primary"
              variant="outline"
              onClick={() =>
                navigateTo(CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS)
              }
            >
              Voltar para Minhas apresentações
            </Button>
          }
        />
      </ScreenFrame>
    );
  }

  const me = presentation.participants?.find((p) => p.user.id === user?.id);
  const canManage =
    user?.role === "administrador" ||
    presentation.creatorId === user?.id ||
    !!me?.canManage;
  const isDraft = presentation.status === "draft";
  const startBlocker = getPresentationStartBlocker(projects);
  const status = getPresentationStatusDisplay(presentation);
  const activeTab: PresentationTab = pathname.endsWith("/configuracoes")
    ? "configuracoes"
    : pathname.endsWith("/recursos")
      ? "recursos"
      : "geral";

  const runLifecycle = async () => {
    if (!confirm) return;
    try {
      await lifecycle.mutateAsync({ presentationId, action: confirm });
      success(
        confirm === "start"
          ? "A avaliação dos projetos está liberada."
          : "As notas ficam disponíveis no resultado.",
        confirm === "start"
          ? "Apresentação iniciada"
          : "Apresentação encerrada",
      );
      setConfirm(null);
    } catch (e) {
      error(
        e instanceof Error && e.message
          ? e.message
          : "Não foi possível concluir a ação.",
      );
    }
  };

  const lifecycleAction = !canManage ? null : isDraft ? (
    <div className={styles.startAction}>
      <Button
        leftIcon={startBlocker ? LuLock : LuPlay}
        scheme="action"
        radius="pill"
        disabled={!!startBlocker}
        onClick={() => setConfirm("start")}
      >
        Iniciar apresentação
      </Button>
      {startBlocker && <span className={styles.blocker}>{startBlocker}</span>}
    </div>
  ) : presentation.status === "in_progress" ? (
    <Button
      leftIcon={LuFlag}
      scheme="primary"
      variant="outline"
      radius="pill"
      onClick={() => setConfirm("finish")}
    >
      Encerrar
    </Button>
  ) : null;

  const { startDate, endDate } = presentation.period ?? {};
  const periodLabel = !startDate
    ? "Sem período definido"
    : endDate && formatDateBR(endDate) !== formatDateBR(startDate)
      ? `${formatDateBR(startDate)} – ${formatDateBR(endDate)}`
      : formatDateBR(startDate);
  const creator = presentation.participants?.find((p) => p.user.id === presentation.creatorId)?.user;
  const imageUrl = presentation.image?.url;

  const header = (
    <header className={styles.header}>
      <ButtonLink
        to={CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS}
        variant="ghost"
        scheme="neutral"
        size="sm"
        leftIcon={LuArrowLeft}
        className={styles.back}
      >
        Minhas apresentações
      </ButtonLink>
      <div className={styles.titleRow}>
        <div className={styles.identity}>
          {/* Sem avatar: degradê da marca + logo branca (nada de iniciais). */}
          <div className={styles.avatar}>
            {imageUrl ? (
              <img src={imageUrl} alt={presentation.name} />
            ) : (
              <img
                src={images.generic_images.logo.santaavalia_icon_outline_white}
                alt=""
                aria-hidden="true"
                className={styles.avatarLogo}
              />
            )}
          </div>
          <div className={styles.titleBlock}>
            <h1 className={styles.title}>{presentation.name}</h1>
            <div className={styles.meta}>
              <EventResourceStatusBadge
                label={status.label}
                icon={status.icon}
                variant={status.variant}
              />
              <span className={styles.metaItem}>
                <LuCalendarDays /> {periodLabel}
              </span>
              {creator && (
                <span className={styles.metaItem}>
                  <ProfileAvatar avatarImage={creator.avatar} size={20} />
                  Criada por {creator.name}
                </span>
              )}
            </div>
          </div>
        </div>
        {canManage && (
          <div className={styles.actions}>
            {presentation.status !== "finished" && (
              <Button
                leftIcon={LuPencil}
                scheme="neutral"
                variant="outline"
                radius="pill"
                onClick={() => setEditInfoOpen(true)}
              >
                Editar
              </Button>
            )}
            {lifecycleAction}
          </div>
        )}
      </div>
      <BaseTabsBar
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={(tab) => navigateTo(presentationPath(presentationId, tab))}
      />
    </header>
  );

  const context: PresentationOutletContext = {
    presentation,
    projects,
    isLoadingProjects: projectsQuery.isLoading,
    canManage,
    isDraft,
    startBlocker,
    openEditInfo: () => setEditInfoOpen(true),
  };

  return (
    <ScreenFrame header={header}>
      <Outlet context={context} />
      <EditPresentationInfoFloatingPanel
        presentation={presentation}
        isOpen={editInfoOpen}
        onClose={() => setEditInfoOpen(false)}
      />
      <ConfirmationFloatingPanel
        isOpen={confirm !== null}
        onClose={() => setConfirm(null)}
        onConfirm={runLifecycle}
        isLoading={lifecycle.isPending}
        title={
          confirm === "start"
            ? "Iniciar a apresentação?"
            : "Encerrar a apresentação?"
        }
        description={
          confirm === "start"
            ? "Os avaliadores passam a poder avaliar os projetos. Depois de iniciar, não dá para adicionar ou remover projetos e formulários."
            : "Ninguém poderá mais avaliar e as notas dos projetos são fechadas."
        }
        confirmText={confirm === "start" ? "Iniciar" : "Encerrar"}
        danger={confirm === "finish"}
      />
    </ScreenFrame>
  );
};

export default PresentationStructure;
