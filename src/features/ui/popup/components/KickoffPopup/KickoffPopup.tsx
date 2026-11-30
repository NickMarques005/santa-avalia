import React from "react";
import type { IconType } from "react-icons";
import {
  LuArrowRight,
  LuCalendarClock,
  LuClipboardCheck,
  LuClipboardList,
  LuFolder,
  LuListChecks,
  LuPartyPopper,
  LuSparkles,
  LuUsers,
} from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextLink from "@/shared/components/controls/toggle/link/TextLink";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import images from "@/shared/utils/ui/images/images";
import { getCompleteResourcePath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import { CompleteCurrentEventEditPaths } from "@/shared/constants/paths/app/event/currentEventEditPaths";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import type {
  KickoffKind,
  KickoffMode,
} from "@/app/stores/kickoff-popup/kickoffPopup.store";
import styles from "./KickoffPopup.module.scss";
// Mesmo visual do toast de marco: o aviso substitui esses toasts para quem acabou de entrar.
import milestone from "@/shared/components/feedback/toast/MilestoneCompletedToast/MilestoneCompletedToast.module.scss";

const { milestone_completed_icon_3d } = images.toast_images.illustrations;

interface KickoffPopupProps {
  isOpen: boolean;
  kind: KickoffKind;
  mode: KickoffMode;
  id: string;
  name: string;
  imageUrl?: string | null;
  onDismiss: () => void;
  onStart: () => void;
  // Link de um passo: fecha o popup e leva à página do passo.
  onNavigate: (path: string) => void;
  // Só em "entrou no evento": o que já foi feito antes da entrada (no lugar da rajada de toasts de marco).
  progress?: KickoffProgress | null;
}

export interface KickoffProgress {
  done: number;
  total: number;
  closed: boolean;
}

const progressNoticeCopy = ({ done, total, closed }: KickoffProgress) => {
  if (done >= total) return { eyebrow: "Tudo concluído", title: "Todas as tarefas do evento já foram feitas" };
  if (closed) return { eyebrow: "Evento encerrado", title: "Este evento já foi encerrado" };
  return {
    eyebrow: "Antes de você chegar",
    title: `${done} de ${total} tarefas do evento já concluídas`,
  };
};

type Step = {
  icon: IconType;
  text: string;
  linkLabel: string;
  path: (id: string) => string;
};

type Copy = {
  badge: string;
  title: string;
  message: string;
  steps: Step[];
  startLabel: string;
};

const eventEditPath = (id: string, key: keyof typeof CompleteCurrentEventEditPaths) =>
  CompleteCurrentEventEditPaths[key].replace(":id", id);

const COPY: Record<KickoffKind, Record<KickoffMode, Copy>> = {
  event: {
    created: {
      badge: "Evento criado",
      title: "Tudo pronto para começar a montar",
      message:
        "O evento já existe e só você e sua equipe o enxergam. Monte a estrutura com calma antes de publicar.",
      steps: [
        {
          icon: LuFolder,
          text: "Cadastre disciplinas e projetos",
          linkLabel: "Projetos",
          path: (id) => getCompleteResourcePath(id, "PROJECTS"),
        },
        {
          icon: LuClipboardList,
          text: "Crie ou vincule os formulários de avaliação",
          linkLabel: "Forms",
          path: (id) => getCompleteResourcePath(id, "FORMS"),
        },
        {
          icon: LuUsers,
          text: "Convide gerentes e avaliadores",
          linkLabel: "Convidar",
          path: (id) => eventEditPath(id, "MEMBER_INVITATIONS"),
        },
      ],
      startLabel: "Começar a montar",
    },
    joined: {
      badge: "Você entrou",
      title: "Bem-vindo(a) à equipe",
      message:
        "Agora você faz parte deste evento. Veja o que já está preparado e o que espera por você.",
      steps: [
        {
          icon: LuListChecks,
          text: "Confira as tarefas atribuídas a você",
          linkLabel: "Tarefas",
          path: (id) => eventEditPath(id, "TASKS"),
        },
        {
          icon: LuCalendarClock,
          text: "Conheça os projetos e o cronograma",
          linkLabel: "Projetos",
          path: (id) => getCompleteResourcePath(id, "PROJECTS"),
        },
        {
          icon: LuClipboardCheck,
          text: "Avalie quando o evento começar",
          linkLabel: "Avaliações",
          path: (id) => getCompleteResourcePath(id, "EVALUATIONS"),
        },
      ],
      startLabel: "Ver evento",
    },
  },
  presentation: {
    created: {
      badge: "Apresentação criada",
      title: "Tudo pronto para começar a montar",
      message:
        "A apresentação começa como rascunho. Prepare tudo e, quando estiver pronto, é só iniciar.",
      // Projetos, forms e participantes ficam todos na aba Recursos da apresentação.
      steps: [
        {
          icon: LuFolder,
          text: "Adicione os projetos que vão se apresentar",
          linkLabel: "Projetos",
          path: (id) => presentationPath(id, "recursos"),
        },
        {
          icon: LuClipboardList,
          text: "Vincule os formulários de avaliação",
          linkLabel: "Forms",
          path: (id) => presentationPath(id, "recursos"),
        },
        {
          icon: LuUsers,
          text: "Chame os participantes que vão avaliar",
          linkLabel: "Convidar",
          path: (id) => presentationPath(id, "recursos"),
        },
      ],
      startLabel: "Começar a montar",
    },
    joined: {
      badge: "Você entrou",
      title: "Bem-vindo(a) à apresentação",
      message:
        "Agora você participa desta apresentação. Veja os projetos e as avaliações que ficam com você.",
      steps: [
        {
          icon: LuFolder,
          text: "Confira os projetos e a ordem das apresentações",
          linkLabel: "Projetos",
          path: (id) => presentationPath(id, "recursos"),
        },
        {
          icon: LuListChecks,
          text: "Veja quais avaliações são suas",
          linkLabel: "Avaliações",
          path: (id) => presentationPath(id, "geral"),
        },
        {
          icon: LuClipboardCheck,
          text: "Avalie quando a apresentação começar",
          linkLabel: "Ver geral",
          path: (id) => presentationPath(id, "geral"),
        },
      ],
      startLabel: "Ver apresentação",
    },
  },
};

const FALLBACK_ICON: Record<KickoffKind, string> = {
  event: images.event_images.icons.event_colorful_icon,
  presentation: images.presentation_images.presentation_colorful_icon,
};

// Popup de "começo": aparece ao criar ou entrar num evento/apresentação, no lugar do toast de sucesso.
const KickoffPopup: React.FC<KickoffPopupProps> = ({
  isOpen,
  kind,
  mode,
  id,
  name,
  imageUrl,
  onDismiss,
  onStart,
  onNavigate,
  progress,
}) => {
  const copy = COPY[kind][mode];
  const BadgeIcon = mode === "created" ? LuSparkles : LuPartyPopper;

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onDismiss}
      size="sm"
      hasOverlay
      overlayDismissible={false}
      contentClassName={`${styles.panel} ${styles[kind]}`}
    >
      <FloatingPanelHeader
        size="xs"
        title={copy.badge}
        subtitle={copy.title}
        icon={BadgeIcon}
        onClose={onDismiss}
      />

      <FloatingPanelContent className={styles.content}>
        <div className={styles.avatarWrap}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt=""
              aria-hidden="true"
              className={styles.avatarImage}
              draggable={false}
            />
          ) : (
            <img
              src={FALLBACK_ICON[kind]}
              alt=""
              aria-hidden="true"
              className={styles.avatarFallback}
              draggable={false}
            />
          )}
        </div>

        <h3 className={styles.name}>{name}</h3>
        <p className={styles.message}>{copy.message}</p>

        {progress && progress.done > 0 && (
          <div className={`${milestone.container} ${styles.progressNotice}`}>
            <div className={milestone.card}>
              <img className={milestone.icon} src={milestone_completed_icon_3d} alt="" aria-hidden="true" />
              <div className={milestone.content}>
                <div className={milestone.text}>
                  <span className={milestone.eyebrow}>{progressNoticeCopy(progress).eyebrow}</span>
                  <strong className={milestone.title}>{progressNoticeCopy(progress).title}</strong>
                  <span className={milestone.meta}>Veja o que a equipe já fez em cada etapa.</span>
                </div>
                <TextLink
                  variant="wine"
                  size="sm"
                  underline="hover"
                  iconRight={<LuArrowRight size={13} />}
                  onClick={() => onNavigate(eventEditPath(id, "TASKS"))}
                >
                  Ver tarefas
                </TextLink>
              </div>
            </div>
          </div>
        )}

        <ol className={styles.steps}>
          {copy.steps.map(({ icon, text, linkLabel, path }) => (
            <li key={text} className={styles.step}>
              <IconTile icon={icon} size="sm" color="#6b7280" />
              <span className={styles.stepText}>{text}</span>
              <TextLink
                variant="muted"
                size="sm"
                underline="hover"
                iconRight={<LuArrowRight size={13} />}
                className={styles.stepLink}
                onClick={() => onNavigate(path(id))}
              >
                {linkLabel}
              </TextLink>
            </li>
          ))}
        </ol>
      </FloatingPanelContent>

      <FloatingPanelFooter alignment="right">
        <Button
          variant="outline"
          scheme="neutral"
          radius="pill"
          onClick={onDismiss}
        >
          Agora não
        </Button>
        <Button scheme="action" radius="pill" onClick={onStart}>
          {copy.startLabel}
        </Button>
      </FloatingPanelFooter>
    </BaseFloatingPanel>
  );
};

export default KickoffPopup;
