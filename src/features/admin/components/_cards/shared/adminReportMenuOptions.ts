import {
  LuCalendarDays,
  LuDownload,
  LuEye,
  LuFileSearch,
  LuLink,
  LuRotateCcw,
  LuRefreshCw,
  LuTrash2,
} from "react-icons/lu";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import type {
  AdminReportCardMode,
  AdminReportCardReport,
  AdminReportMenuAction,
} from "../adminReportCard.types";

type Option = ActionDropdownOption<AdminReportMenuAction>;

// Os grupos são separados por divisória; grupos vazios somem.
const flattenGroups = (groups: Option[][]): Option[] => {
  const filled = groups.filter((group) => group.length > 0);
  return filled.flatMap((group, groupIndex) =>
    group.map((option, optionIndex) =>
      groupIndex < filled.length - 1 && optionIndex === group.length - 1
        ? { ...option, hasBottomDivider: true }
        : option,
    ),
  );
};

// Ações por estado: só relatório pronto baixa/pré-visualiza, só salvo compartilha, só `persisted`/`failed` vai à
// lixeira (em andamento precisa terminar; efêmeros expiram sozinhos). Fonte única da gestão e do Painel.
export const buildAdminReportMenuOptions = (
  report: Pick<AdminReportCardReport, "status" | "restrictedSelfService" | "eventId">,
  mode: AdminReportCardMode,
): Option[] => {
  if (mode === "bin") {
    return [
      { value: "restore", label: "Restaurar", icon: LuRotateCcw, hasBottomDivider: true },
      { value: "permanent_delete", label: "Excluir definitivamente", icon: LuTrash2, variant: "danger" },
    ];
  }

  const hasFile = report.status === "persisted" || report.status === "ready";
  const canShare = report.status === "persisted" && !report.restrictedSelfService;
  const canTrash = report.status === "persisted" || report.status === "failed";

  return flattenGroups([
    [
      { value: "view", label: "Ver detalhes", icon: LuEye },
      ...(hasFile ? [{ value: "preview", label: "Pré-visualizar", icon: LuFileSearch } as Option] : []),
      ...(hasFile ? [{ value: "download", label: "Baixar", icon: LuDownload } as Option] : []),
      ...(canShare ? [{ value: "share", label: "Gerenciar links", icon: LuLink } as Option] : []),
    ],
    [
      ...(report.eventId ? [{ value: "go_event", label: "Ir para o evento", icon: LuCalendarDays } as Option] : []),
      ...(report.status === "failed" ? [{ value: "retry", label: "Tentar novamente", icon: LuRefreshCw } as Option] : []),
    ],
    canTrash ? [{ value: "trash", label: "Mover para a lixeira", icon: LuTrash2, variant: "danger" } as Option] : [],
  ]);
};
