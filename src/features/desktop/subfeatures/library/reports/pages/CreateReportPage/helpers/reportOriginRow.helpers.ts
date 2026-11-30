import type { IconType } from "react-icons";
import { LuCalendarDays, LuPresentation } from "react-icons/lu";
import { getEventStatusDisplay } from "@/features/events/helpers/eventStatusDisplay";
import type { MyEventItem } from "@/shared/types/event/event.item.types";
import type { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import type { CompactPresentation } from "@/features/presentations/types/presentation.types";
import type { ReportContext } from "@/shared/types/report/report.types";
import { formatDateBR } from "@/shared/utils/date/formatDate";
import { formatCount } from "@/shared/utils/string/pluralize";

// Uma origem (evento ou apresentação) na forma que a lista e o resumo do passo 0 mostram — cada contexto
// traduz o próprio item para cá, e os componentes não sabem qual é.
export interface ReportOriginRowItem {
  context: ReportContext;
  id: string;
  name: string;
  imageUrl: string | null;
  fallbackIcon: IconType;
  status: { label: string; icon: IconType; variant: ResourceBadgeVariant };
  meta: string;
}

const joinMeta = (parts: (string | null | undefined | false)[]) => parts.filter(Boolean).join(" · ");

const period = (start?: string | null, end?: string | null) =>
  [start, end].filter(Boolean).map((iso) => formatDateBR(iso as string)).join(" a ");

export const eventOriginRow = (event: MyEventItem): ReportOriginRowItem => {
  const status = getEventStatusDisplay(event.status);
  return {
    context: "event",
    id: event.id,
    name: event.name,
    imageUrl: event.imageUrl ?? null,
    fallbackIcon: LuCalendarDays,
    // Rótulo/ícone vêm de eventStatusDisplay; aqui só se escolhe a cor do formato "pill".
    status: { label: status.label, icon: status.icon, variant: event.status === "completed" ? "success" : "purple" },
    meta: joinMeta([
      period(event.startDate, event.endDate),
      formatCount(event.projectCount, "projeto", "projetos"),
      formatCount(event.memberCount, "membro", "membros"),
    ]),
  };
};

export const presentationOriginRow = (presentation: CompactPresentation): ReportOriginRowItem => ({
  context: "presentation",
  id: presentation.id,
  name: presentation.name,
  imageUrl: presentation.image?.url ?? null,
  fallbackIcon: LuPresentation,
  status: getPresentationStatusDisplay(presentation),
  meta: joinMeta([
    period(presentation.period?.startDate, presentation.period?.endDate),
    formatCount(presentation.projectCount, "projeto", "projetos"),
    formatCount(presentation.participantCount, "participante", "participantes"),
  ]),
});
