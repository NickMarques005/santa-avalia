import type { IconType } from "react-icons";
import { LuClipboardCheck, LuFolderOpen, LuGraduationCap } from "react-icons/lu";
import type { ReportItem } from "@/features/reports/types/report.types";

export interface ReportSubject {
  icon: IconType;
  label: string;
}

// O que o relatório cobre além do evento, por tipo: projeto, avaliação (formulário · projeto) ou a
// disciplina do comparativo. O tipo `event` já é descrito só pelo evento. `subjectName` é gravado na
// geração — relatórios antigos não o têm (sem linha, exceto no comparativo, que cai em "todas").
export function getReportSubject(report: Pick<ReportItem, "type" | "subjectName">): ReportSubject | null {
  switch (report.type) {
    case "project":
      return report.subjectName ? { icon: LuFolderOpen, label: report.subjectName } : null;
    case "evaluation":
      return report.subjectName ? { icon: LuClipboardCheck, label: report.subjectName } : null;
    case "comparative":
      return { icon: LuGraduationCap, label: report.subjectName ?? "Todas as disciplinas" };
    default:
      return null;
  }
}
