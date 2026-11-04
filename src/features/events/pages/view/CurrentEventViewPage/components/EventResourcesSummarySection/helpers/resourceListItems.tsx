import React from "react";
import type { IconType } from "react-icons";
import {
  LuBookOpen,
  LuClipboardList,
  LuFileChartLine,
  LuFilePenLine,
  LuFileText,
} from "react-icons/lu";
import { BsFileEarmark } from "react-icons/bs";
import { FaRegFileExcel, FaRegFilePdf, FaRegFileWord } from "react-icons/fa";
import type { EventCompactResourceItemMap } from "@/features/events/types/event.compact.resources.types";
import type { PillItem, ResourceType } from "../types";

const FORMAT_ICON: Record<string, React.ComponentType<{ size?: number }>> = {
  pdf: FaRegFilePdf,
  xls: FaRegFileExcel,
  xlsx: FaRegFileExcel,
  csv: FaRegFileExcel,
  doc: FaRegFileWord,
  docx: FaRegFileWord,
};

// Sem cor por formato: o glifo (PDF/Excel/Word) já diferencia, a cor vem do tema
const formatIconNode = (format: string, size: number) =>
  React.createElement(FORMAT_ICON[format.toLowerCase()] ?? BsFileEarmark, {
    size,
  });

// Item de cada recurso → o formato único que cards (pills) e painel (linhas) renderizam.
const RESOURCE_ITEM_MAPPERS: {
  [K in ResourceType]: (item: EventCompactResourceItemMap[K]) => PillItem;
} = {
  disciplines: (d) => ({
    id: d.id,
    label: d.name,
    avatarUrl: d.avatarUrl ?? d.imageUrl,
  }),
  forms: (f) => ({
    id: f.id,
    label: f.title,
    avatarUrl: f.formSnapshotUrl,
  }),
  evaluations: (e) => ({
    id: e.id,
    label: e.projectName ? `${e.projectName} · ${e.title}` : e.title,
    avatarUrl: e.projectAvatarUrl,
  }),
  reports: (r) => ({
    id: r.id,
    label: r.title,
    avatarNode: formatIconNode(r.format, 12),
  }),
};

export const mapResourceItems = <K extends ResourceType>(
  type: K,
  items: EventCompactResourceItemMap[K][],
): PillItem[] => items.map(RESOURCE_ITEM_MAPPERS[type]);

interface ResourceTypeMeta {
  title: string;
  icon: IconType;
  // glifo do item quando ele não tem imagem própria
  fallbackIcon: React.ReactNode;
}

export const RESOURCE_TYPE_META: Record<ResourceType, ResourceTypeMeta> = {
  disciplines: {
    title: "Disciplinas",
    icon: LuBookOpen,
    fallbackIcon: <LuBookOpen size={15} />,
  },
  forms: {
    title: "Formulários",
    icon: LuFilePenLine,
    fallbackIcon: <LuFileText size={15} />,
  },
  evaluations: {
    title: "Avaliações",
    icon: LuClipboardList,
    fallbackIcon: <LuClipboardList size={15} />,
  },
  reports: {
    title: "Relatórios",
    icon: LuFileChartLine,
    fallbackIcon: <LuFileText size={15} />,
  },
};
