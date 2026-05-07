import { TabOption } from "@/shared/types/components/tab.types";
import { FaFile, FaFolder, FaRegCalendar, FaServer } from "react-icons/fa6";
export type FilesTabType = "overview" | "my" | "event" | "repository";

export const desktopFilesTabOptions: TabOption<FilesTabType>[] = [
  {
    label: "Visão geral",
    value: "overview",
    icon: FaFile,
  },
  {
    label: "Meus Arquivos",
    value: "my",
    icon: FaFolder,
  },
  {
    label: "Arquivos de Evento",
    value: "event",
    icon: FaRegCalendar,
  },
  {
    label: "Repositório",
    value: "repository",
    icon: FaServer,
  },
];
