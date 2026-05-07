import { TabOption } from "@/shared/types/components/tab.types";
import { FaHome } from "react-icons/fa";
import { FaClipboardCheck, FaFolderOpen } from "react-icons/fa6";
export type CurrentEventLiveTabType = "dashboard" | "projects" | "evaluations";

export const currentEventLiveTabOptions: TabOption<CurrentEventLiveTabType>[] =
  [
    {
      value: "dashboard",
      label: "Geral",
      icon: FaHome,
    },
    {
      value: "projects",
      label: "Projetos",
      icon: FaFolderOpen,
    },
    {
      value: "evaluations",
      label: "Avaliações",
      icon: FaClipboardCheck,
    },
  ] as const;
