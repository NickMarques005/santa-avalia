import { TabOption } from "@/shared/components/tab/BaseTabsBar/types";

export type FilesTabType = "overview" | "my" | "event" | "repository";

export const desktopFilesTabOptions: TabOption<FilesTabType>[] = [
  { label: "Visão geral", value: "overview", iconName: "FaFile" },
  { label: "Meus Arquivos", value: "my", iconName: "FaFolder" },
  { label: "Arquivos de Evento", value: "event", iconName: "FaRegCalendar" },
  { label: "Repositório", value: "repository", iconName: "FaServer" },
];