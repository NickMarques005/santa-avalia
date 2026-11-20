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
  LuRotateCcw,
  LuSettings,
  LuTrophy,
} from "react-icons/lu";
import { FaPersonChalkboard } from "react-icons/fa6";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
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
  useGetPresentationResults,
  useListPresentationProjects,
  usePresentationLifecycle,
  type PresentationLifecycleAction,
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

const CONFIRM: Record<
  PresentationLifecycleAction,
  {
    title: string;
    description: string;
    confirmText: string;
    toastTitle: string;
    toast: string;
  }
> = {
  start: {
    title: "Iniciar a apresentação?",
    description:
      "Os avaliadores passam a poder avaliar os projetos. Depois de iniciar, não dá para adicionar ou remover projetos e formulários.",
    confirmText: "Iniciar",
    toastTitle: "Apresentação iniciada",
    toast: "A avaliação dos projetos está liberada.",
  },
  finish: {
    title: "Encerrar a apresentação?",
    description:
      "Ninguém poderá mais avaliar e as notas dos projetos são fechadas.",
    confirmText: "Encerrar",
    toastTitle: "Apresentação encerrada",
    toast: "As notas ficam disponíveis no resultado.",
  },
  cancel: {
    title: "Cancelar a apresentação?",
    description:
      "Ela volta para rascunho e todas as avaliações feitas até agora são apagadas (respostas, notas e anexos), junto com os cronômetros e a vez dos projetos. Projetos, formulários e participantes continuam. Não dá para desfazer.",
    confirmText: "Cancelar apresentação",
    toastTitle: "Apresentação cancelada",
    toast: "Ela voltou para rascunho — dá para ajustar e iniciar de novo.",
  },
};

const TABS: TabOption<PresentationTab>[] = [
  { label: "Geral", value: "geral", icon: LuClipboardPen },
  { label: "Resultados", value: "resultados", icon: LuTrophy },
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
  const [confirm, setConfirm] = useState<PresentationLifecycleAction | null>(
    null,
  );
  const [editInfoOpen, setEditInfoOpen] = useState(false);

  const presentationQuery = useGetPresentation(presentationId);
  // Cronômetros e vez ao vivo (room da apresentação).
  usePresentationRealtime(presentationId);
  const projectsQuery = useListPresentationProjects(presentationId);
  const lifecycle = usePresentationLifecycle();
  // Só ao abrir o "Encerrar": o summary vem calculado sobre todos os projetos, então a página 1 com limite 1 basta.
  const closingSummary = useGetPresentationResults(presentationId, {
    enabled: confirm === "finish",
    page: 1,
    limit: 1,
  }).data?.data?.summary;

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
  // Resultado: a gestão vê desde o início (parcial); o participante, só depois de encerrada.
  const canViewResults = !isDraft && (canManage || presentation.status === "finished");
  const tabs = canViewResults ? TABS : TABS.filter((tab) => tab.value !== "resultados");
  const activeTab: PresentationTab = pathname.endsWith("/configuracoes")
    ? "configuracoes"
    : pathname.endsWith("/resultados")
      ? "resultados"
    : pathname.endsWith("/recursos")
      ? "recursos"
      : "geral";

  const pendingEvaluations = closingSummary
    ? closingSummary.total - closingSummary.submitted
    : 0;
  const unevaluatedProjects = closingSummary?.unevaluatedCount ?? 0;
  const plural = (n: number, one: string, many: string) =>
    `${n} ${n === 1 ? one : many}`;
  const finishWarning =
    confirm === "finish" && (pendingEvaluations > 0 || unevaluatedProjects > 0) ? (
      <AlertMessage
        variant="warning"
        title="Ainda há avaliações em aberto"
        description={
          <>
            {pendingEvaluations > 0 && (
              <span>
                {plural(pendingEvaluations, "avaliação não foi enviada", "avaliações não foram enviadas")}{" "}
                e {pendingEvaluations === 1 ? "fica" : "ficam"} de fora da nota.
              </span>
            )}
            {pendingEvaluations > 0 && unevaluatedProjects > 0 && <br />}
            {unevaluatedProjects > 0 && (
              <span>
                {plural(unevaluatedProjects, "projeto não tem", "projetos não têm")} nenhuma
                avaliação e {unevaluatedProjects === 1 ? "fica" : "ficam"} sem nota no resultado.
              </span>
            )}
          </>
        }
      />
    ) : null;

  const runLifecycle = async () => {
    if (!confirm) return;
    try {
      await lifecycle.mutateAsync({ presentationId, action: confirm });
      success(CONFIRM[confirm].toast, CONFIRM[confirm].toastTitle);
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
    <>
      <Button
        leftIcon={LuRotateCcw}
        scheme="neutral"
        variant="outline"
        radius="pill"
        onClick={() => setConfirm("cancel")}
      >
        Cancelar
      </Button>
      <Button
        leftIcon={LuFlag}
        scheme="primary"
        variant="outline"
        radius="pill"
        onClick={() => setConfirm("finish")}
      >
        Encerrar
      </Button>
    </>
  ) : null;

  const { startDate, endDate } = presentation.period ?? {};
  const periodLabel = !startDate
    ? "Sem período definido"
    : endDate && formatDateBR(endDate) !== formatDateBR(startDate)
      ? `${formatDateBR(startDate)} – ${formatDateBR(endDate)}`
      : formatDateBR(startDate);
  const creator = presentation.participants?.find(
    (p) => p.user.id === presentation.creatorId,
  )?.user;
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
      {/* Mesmo padrão das TabBars do app: no celular as tabs rolam na horizontal com as setas. */}
      <HorizontalScrollSlider buttonVariant="filled">
        <BaseTabsBar
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={(tab) => navigateTo(presentationPath(presentationId, tab))}
        />
      </HorizontalScrollSlider>
    </header>
  );

  const context: PresentationOutletContext = {
    presentation,
    projects,
    isLoadingProjects: projectsQuery.isLoading,
    canManage,
    isDraft,
    canViewResults,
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
        title={confirm ? CONFIRM[confirm].title : undefined}
        description={confirm ? CONFIRM[confirm].description : undefined}
        confirmText={confirm ? CONFIRM[confirm].confirmText : undefined}
        danger={confirm !== "start"}
        requireValidation={confirm === "cancel"}
        validationValue={presentation.name}
        validationInputTitle="Digite o nome da apresentação para confirmar"
      >
        {finishWarning}
      </ConfirmationFloatingPanel>
    </ScreenFrame>
  );
};

export default PresentationStructure;
