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

export type ShowcaseTabId = "evaluations" | "events" | "projects" | "reports";
export type WorkflowStepId = "event" | "projects" | "form" | "evaluate";
export type FormFeatureId =
  | "editing"
  | "scoring"
  | "collaboration"
  | "templates";
export type EventDayCardId =
  | "checklist"
  | "approve"
  | "sessionFirst"
  | "feed"
  | "deadline"
  | "autoLifecycle"
  | "visibility"
  | "guestLink"
  | "timer"
  | "autoClose";

interface PreviewSlotsMap {
  showcase: Record<ShowcaseTabId, PreviewSlotSpec>;
  workflow: Record<WorkflowStepId, PreviewSlotSpec>;
  forms: Record<FormFeatureId, PreviewSlotSpec>;
  eventDay: Record<EventDayCardId, PreviewSlotSpec>;
}

// Showcase: 5:2, exibido a ~746×298 no desktop
const SHOWCASE = { aspectRatio: "5 / 2", exportSize: "1500×600" };
// Fluxo: 4:3 na largura da coluna, sangrando à direita e embaixo
const WORKFLOW = { aspectRatio: "4 / 3", exportSize: "1200×900" };
// Formulários: 16:10, exibido a ~780×488 no desktop
const FORMS = { aspectRatio: "16 / 10", exportSize: "1600×1000" };
// Dia do evento: exibidos a 300px de largura nos cards (pequeno 300×120, grande 300×262)
const EVENT_DAY_SMALL = { aspectRatio: "5 / 2", exportSize: "600×240" };
const EVENT_DAY_LARGE = { aspectRatio: "8 / 7", exportSize: "600×525" };

const RAW_SLOTS: PreviewSlotsMap = {
  showcase: {
    evaluations: {
      ...SHOWCASE,
      label: "Showcase · Avaliações",
      alt: "Tela de avaliação de projeto com critérios, pesos e nota final",
    },
    events: {
      ...SHOWCASE,
      label: "Showcase · Eventos",
      alt: "Lista de eventos com datas, projetos e avaliadores",
    },
    projects: {
      ...SHOWCASE,
      label: "Showcase · Projetos",
      alt: "Lista de projetos com o status de cada um",
    },
    reports: {
      ...SHOWCASE,
      label: "Showcase · Relatórios",
      alt: "Relatório com média por critério, distribuição das notas e ranking",
    },
  },
  workflow: {
    event: {
      ...WORKFLOW,
      label: "Fluxo · 01 Evento",
      alt: "Cartão de um evento com datas e totais",
    },
    projects: {
      ...WORKFLOW,
      label: "Fluxo · 02 Projetos",
      alt: "Lista de projetos cadastrados",
    },
    form: {
      ...WORKFLOW,
      label: "Fluxo · 03 Formulário",
      alt: "Lista de critérios de um formulário",
    },
    evaluate: {
      ...WORKFLOW,
      label: "Fluxo · 04 Avaliação",
      alt: "Nota final média com notas por critério",
    },
  },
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
    checklist: {
      ...EVENT_DAY_SMALL,
      label: "Dia do evento · Checklist",
      alt: "Etapas que faltam antes do evento, com a barra de progresso",
    },
    approve: {
      ...EVENT_DAY_LARGE,
      label: "Dia do evento · Aprovar avaliadores",
      alt: "Pedidos de entrada de avaliadores com os botões aprovar e recusar",
    },
    sessionFirst: {
      ...EVENT_DAY_LARGE,
      label: "Dia do evento · Sessão atual",
      alt: "Projetos da sessão atual no topo da lista do avaliador",
    },
    feed: {
      ...EVENT_DAY_SMALL,
      label: "Dia do evento · Feed",
      alt: "Feed com as avaliações enviadas e os comentários do evento",
    },
    deadline: {
      ...EVENT_DAY_SMALL,
      label: "Dia do evento · Prazo",
      alt: "Tempo restante da sessão com as opções para estender o prazo",
    },
    autoLifecycle: {
      ...EVENT_DAY_SMALL,
      label: "Dia do evento · Início automático",
      alt: "Contagem regressiva para o início do evento",
    },
    visibility: {
      ...EVENT_DAY_LARGE,
      label: "Dia do evento · Visibilidade",
      alt: "Opções de visibilidade do evento: público, não listado, interno e privado",
    },
    guestLink: {
      ...EVENT_DAY_LARGE,
      label: "Dia do evento · Convidados",
      alt: "Avaliadores externos convidados por link, com o status de cada um",
    },
    timer: {
      ...EVENT_DAY_SMALL,
      label: "Dia do evento · Cronômetro",
      alt: "Cronômetro da avaliação com o tempo restante e o tempo excedido sinalizado",
    },
    autoClose: {
      ...EVENT_DAY_SMALL,
      label: "Dia do evento · Fechamento",
      alt: "Evento encerrado com as avaliações pendentes marcadas e o relatório gerado",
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
  showcase: withImages("showcase", RAW_SLOTS.showcase),
  workflow: withImages("workflow", RAW_SLOTS.workflow),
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
