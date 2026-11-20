import type { AcademicEvent } from "@/features/events/types/event.types";
import { useCurrentEventActions } from "@/features/events/hooks/useCurrentEventActions";
import { useOpenGenerateReport } from "@/features/reports/hooks/useOpenGenerateReport";
import { eventReportOrigin } from "@/features/reports/helpers/reportOrigin.helpers";
import { useGeneralPageNavigation } from "../../../hooks/useGeneralPageNavigation";
import type { BannerResourceAction } from "../constants/bannerActions.constants";

// Handlers dos botões do banner: compartilhar (share nativo/copiar link) e o dropdown
// "Recursos", que leva pra tela onde cada recurso é criado/gerenciado.
export function useBannerActions(event: AcademicEvent) {
  const navigation = useGeneralPageNavigation(event.id);
  const { handleShare } = useCurrentEventActions({
    eventId: event.id,
    eventName: event.name,
    eventShortDescription: event.shortDescription,
    eventSlug: event.slug,
    eventIsPublished: event.isPublished,
  });

  const openGenerateReport = useOpenGenerateReport();

  const handleResourceAction = (action: BannerResourceAction) => {
    switch (action) {
      case "add_resource":
        return navigation.toResource("OVERVIEW");
      case "create_form":
        return navigation.toResource("FORMS");
      case "invite_member":
        return navigation.toEditSub("MEMBERS");
      case "create_task":
        return navigation.toEditSub("TASKS");
      case "generate_report":
        // Evento cancelado não gera nem agenda: cai na aba Relatórios (histórico).
        return event.status === "cancelled" ? navigation.toResource("REPORTS") : openGenerateReport(eventReportOrigin(event));
    }
  };

  return { handleShare, handleResourceAction };
}
