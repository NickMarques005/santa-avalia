import { AdminFilesPaths, CompleteAdminPaths } from "@/shared/constants/paths/app/admin/adminPaths";
import { LuFile, LuFileText, LuImage, LuVideo } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { StorageFileKind, StorageFileSort, StorageFileStatus } from "@/features/admin/types/adminOperations.types";

export const STORAGE_ROOT = "santaavalia/";

/** Abre o Navegar numa pasta (a pasta vai na URL: `?pasta=`). */
export const filesBrowsePath = (folder: string): string =>
  `${CompleteAdminPaths.FILES}/${AdminFilesPaths.BROWSE}?${new URLSearchParams({ pasta: folder })}`;

export const displayKey = (key: string): string => key.replace(STORAGE_ROOT, "");

export const extensionOf = (name: string): string => name.split(".").pop()?.slice(0, 4) ?? "";

const EXTENSION_TONES: Record<string, string> = { pdf: "pdf", doc: "word", docx: "word", xls: "sheet", xlsx: "sheet", csv: "sheet", mp4: "video", mov: "video", webm: "video" };

// Tom do bloco de extensão (arquivos sem miniatura); `undefined` fica no cinza neutro.
export const extensionTone = (name: string): string | undefined => EXTENSION_TONES[name.split(".").pop()?.toLowerCase() ?? ""];

// Cor de cada fatia do gráfico, na ordem de tamanho dos grupos.
export const GROUP_COLORS = ["#3b82f6", "#a855f7", "#14b8a6", "#f97316", "#6366f1", "#ec4899", "#eab308", "#0ea5e9", "#64748b"];

export const KIND_META = {
  image: { label: "Imagem", icon: LuImage },
  document: { label: "Documento", icon: LuFileText },
  video: { label: "Vídeo", icon: LuVideo },
  other: { label: "Outro", icon: LuFile },
} as const satisfies Record<StorageFileKind, { label: string; icon: typeof LuFile }>;

export const KIND_OPTIONS: SelectDropdownOption<StorageFileKind>[] = (Object.keys(KIND_META) as StorageFileKind[]).map((value) => ({
  value,
  label: KIND_META[value].label,
  icon: KIND_META[value].icon,
}));

export const SORT_OPTIONS: SelectDropdownOption<StorageFileSort>[] = [
  { value: "recent", label: "Mais recentes" },
  { value: "oldest", label: "Mais antigos" },
  { value: "largest", label: "Maiores" },
  { value: "smallest", label: "Menores" },
  { value: "name", label: "Nome (A–Z)" },
];

export const STATUS_OPTIONS: SelectDropdownOption<StorageFileStatus>[] = [
  { value: "in_use", label: "Em uso" },
  { value: "unused", label: "Sem uso" },
];

export const FILES_PAGE_SIZE = 10;
// Grade da aba Navegar: 4 colunas × 3 linhas no desktop.
export const BROWSE_PAGE_SIZE = 12;
