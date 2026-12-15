// Fonte única dos slots de imagem da landing
// As URLs ficam em `images.main_demo_images` (chave `<grupo>_<id>_demo`); vazia = placeholder com a chave esperada
// e a medida @2x (`exportSize`)

import images from "@/shared/utils/ui/images/images";
import { PreviewSlotProps } from "../components/PreviewSlot";

const DEMO_IMAGES: Record<string, string> = images.main_demo_images;

export interface PreviewSlotSpec {
  label: string;
  aspectRatio: string;
  exportSize: string;
  alt: string;
  // Chave em `images.main_demo_images`
  imageKey?: string;
  src?: string;
}

// Ids das abas do Showcase e dos passos do Fluxo (ilustrados em código, sem slot)
export type ShowcaseTabId = "evaluations" | "events" | "projects" | "reports";
export type WorkflowStepId = "event" | "projects" | "form" | "evaluate";
export type FormFeatureId =
  | "editing"
  | "scoring"
  | "collaboration"
  | "templates";
export type EventDayCardId =
  | "sessionFirst"
  | "feed"
  | "timer"
  | "autoLifecycle"
  | "guestLink"
  | "incidents";

interface PreviewSlotsMap {
  forms: Record<FormFeatureId, PreviewSlotSpec>;
  eventDay: Record<EventDayCardId, PreviewSlotSpec>;
}

// Formulários: 16:10, exibido a ~780×488 no desktop
const FORMS = { aspectRatio: "16 / 10", exportSize: "1600×1000" };
// Dia do evento: exibidos a 300×262 nos cards
const EVENT_DAY = { aspectRatio: "8 / 7", exportSize: "600×525" };

const RAW_SLOTS: PreviewSlotsMap = {
  forms: {
    editing: {
      ...FORMS,
      label: "Formulários · Edição",
      alt: "Editor de formulário com ações de duplicar, mover e agrupar questões",
    },
    scoring: {
      ...FORMS,
      label: "Formulários · Pesos",
      alt: "Critérios com pesos, rubricas e nota calculada",
    },
    collaboration: {
      ...FORMS,
      label: "Formulários · Colaboração",
      alt: "Formulário sendo editado por várias pessoas ao mesmo tempo",
    },
    templates: {
      ...FORMS,
      label: "Formulários · Templates",
      alt: "Galeria de templates de formulário",
    },
  },
  eventDay: {
    sessionFirst: {
      ...EVENT_DAY,
      label: "Dia do evento · Sessão atual",
      alt: "Projetos da sessão atual no topo da lista do avaliador",
    },
    feed: {
      ...EVENT_DAY,
      label: "Dia do evento · Acompanhamento",
      alt: "Evento em andamento com o progresso das avaliações por sessão",
    },
    timer: {
      ...EVENT_DAY,
      label: "Dia do evento · Cronômetro",
      alt: "Cronômetro da avaliação com o tempo restante e o tempo excedido sinalizado",
    },
    autoLifecycle: {
      ...EVENT_DAY,
      label: "Dia do evento · Início e fim automáticos",
      alt: "Contagem regressiva para o início do evento",
    },
    guestLink: {
      ...EVENT_DAY,
      label: "Dia do evento · Convidados",
      alt: "Avaliadores externos convidados por link, com o status de cada um",
    },
    incidents: {
      ...EVENT_DAY,
      label: "Dia do evento · Imprevistos",
      alt: "Avaliação marcada como não compareceu, avaliação reaberta e sessão prorrogada",
    },
  },
};

const snake = (id: string) =>
  id.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

// Cada slot ganha a chave `<grupo>_<id>_demo` e, se a URL já estiver preenchida, o `src`
const withImages = <T extends string>(
  group: string,
  slots: Record<T, PreviewSlotSpec>,
) =>
  Object.fromEntries(
    Object.entries<PreviewSlotSpec>(slots).map(([id, spec]) => {
      const imageKey = `${group}_${snake(id)}_demo`;
      return [id, { ...spec, imageKey, src: spec.src ?? (DEMO_IMAGES[imageKey] || undefined) }];
    }),
  ) as Record<T, PreviewSlotSpec>;

export const PREVIEW_SLOTS: PreviewSlotsMap = {
  forms: withImages("forms", RAW_SLOTS.forms),
  eventDay: withImages("event_day", RAW_SLOTS.eventDay),
};

// Converte a entrada em props do PreviewSlot; o placeholder mostra a chave esperada e o tamanho de exportação
export const toSlotProps = ({
  aspectRatio,
  label,
  exportSize,
  alt,
  imageKey,
  src,
}: PreviewSlotSpec): PreviewSlotProps => {
  const base = {
    aspectRatio,
    label: `${label} · ${imageKey} · ${exportSize} @2x`,
    alt,
  };
  return src ? { ...base, src } : base;
};
