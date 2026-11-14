import React, { useMemo } from "react";
import { LuArrowLeft, LuChevronRight, LuGrid2X2, LuList } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import AdminSearchInput from "@/features/admin/components/AdminSearchInput";
import type {
  ViewToggleOption,
  RenderViewType,
} from "@/shared/types/controls/view.types";
import type {
  StorageFileKind,
  StorageFileSort,
} from "@/features/admin/types/adminOperations.types";
import {
  KIND_OPTIONS,
  SORT_OPTIONS,
  STORAGE_ROOT,
} from "@/features/admin/helpers/fileDisplay";
import styles from "./BrowserToolbar.module.scss";

const VIEW_OPTIONS: ViewToggleOption<RenderViewType>[] = [
  { value: "grid", icon: LuGrid2X2, ariaLabel: "Visualizar em grade" },
  { value: "list", icon: LuList, ariaLabel: "Visualizar em lista" },
];

interface BrowserToolbarProps {
  prefix: string;
  // Nome das pastas que são id de evento/projeto/avaliação, por prefixo.
  pathLabels?: Record<string, string>;
  onNavigate: (prefix: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
  kind: StorageFileKind | undefined;
  onKindChange: (kind: StorageFileKind | undefined) => void;
  sort: StorageFileSort;
  onSortChange: (sort: StorageFileSort) => void;
  view: RenderViewType;
  onViewChange: (view: RenderViewType) => void;
}

// Voltar + trilha de pastas, e os controles da pasta aberta (busca, tipo, ordenação, grade/lista).
const BrowserToolbar: React.FC<BrowserToolbarProps> = ({
  prefix,
  pathLabels,
  onNavigate,
  search,
  onSearchChange,
  kind,
  onKindChange,
  sort,
  onSortChange,
  view,
  onViewChange,
}) => {
  const crumbs = useMemo(() => {
    const parts = prefix.replace(STORAGE_ROOT, "").split("/").filter(Boolean);
    return parts.map((part, index) => {
      const crumbPrefix = `${STORAGE_ROOT}${parts.slice(0, index + 1).join("/")}/`;
      return { label: pathLabels?.[crumbPrefix] ?? part, prefix: crumbPrefix };
    });
  }, [prefix, pathLabels]);

  const parentPrefix =
    crumbs.length > 1 ? crumbs[crumbs.length - 2].prefix : STORAGE_ROOT;

  return (
    <div className={styles.toolbar}>
      <div className={styles.location}>
        <Button
          variant="outline"
          scheme="neutral"
          size="md"
          radius="rounded"
          leftIcon={LuArrowLeft}
          disabled={crumbs.length === 0}
          onClick={() => onNavigate(parentPrefix)}
        >
          Voltar
        </Button>
        <nav className={styles.crumbs} aria-label="Pasta atual">
          <button
            type="button"
            className={styles.crumb}
            disabled={crumbs.length === 0}
            onClick={() => onNavigate(STORAGE_ROOT)}
          >
            Início
          </button>
          {crumbs.map((crumb, index) => (
            <React.Fragment key={crumb.prefix}>
              <LuChevronRight size={14} aria-hidden />
              <button
                type="button"
                className={styles.crumb}
                disabled={index === crumbs.length - 1}
                aria-current={
                  index === crumbs.length - 1 ? "location" : undefined
                }
                onClick={() => onNavigate(crumb.prefix)}
                title={crumb.label}
              >
                {crumb.label}
              </button>
            </React.Fragment>
          ))}
        </nav>
      </div>

      <div className={styles.controls}>
        <div className={styles.search}>
          <AdminSearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Buscar nesta pasta..."
          />
        </div>
        <SelectDropdown<StorageFileKind>
          options={KIND_OPTIONS}
          selected={kind}
          onChange={onKindChange}
          placeholder="Tipo"
          showClearOption
          clearOptionLabel="Todos os tipos"
          variant="blue"
          dropdownMaxWidth={200}
          containerClassName={styles.select}
        />
        <SelectDropdown
          options={SORT_OPTIONS}
          selected={sort}
          onChange={onSortChange}
          variant="blue"
          dropdownMaxWidth={200}
          containerClassName={styles.select}
        />
        <ToggleGroup
          options={VIEW_OPTIONS}
          value={view}
          onChange={onViewChange}
          variant="square"
          scheme="admin"
        />
      </div>
    </div>
  );
};

export default BrowserToolbar;
