import React from "react";
import {
  LuLink,
  LuUnlink,
  LuEllipsisVertical,
  LuTriangleAlert,
  LuLock,
  LuLockOpen,
} from "react-icons/lu";
import { TiDelete } from "react-icons/ti";
import Button from "@/shared/components/controls/toggle/button/Button";
import BasePillCard from "@/shared/components/display/card/_base/BasePillCard";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  ActionDropdownOption,
  SelectDropdownOption,
} from "@/shared/types/components/dropdown.types";
import {
  FilterControls,
  SearchInputControls,
  ViewToggleControls,
} from "@/shared/types/controls/control.types";
import FormLinksViewToggle from "../FormLinksViewToggle/FormLinksViewToggle";
import {
  FormLinksAccessModeFilterValue,
  FormLinksMissingEvaluatorsFilterValue,
  FormLinksViewType,
} from "../../hooks/useFormLinksControls";
import styles from "./FormLinksControls.module.scss";

type ToolbarActionValue = "unlink-all";

const ACCESS_MODE_FILTER_OPTIONS: SelectDropdownOption<FormLinksAccessModeFilterValue>[] = [
  { value: "restricted", label: "Acesso restrito", icon: LuLock },
  { value: "open", label: "Acesso aberto", icon: LuLockOpen },
];

const ACCESS_MODE_BULK_ACTIONS: ActionDropdownOption<FormLinksAccessModeFilterValue>[] = [
  { value: "open", label: "Tornar aberto", icon: LuLockOpen },
  { value: "restricted", label: "Tornar restrito", icon: LuLock },
];

interface FormLinksControlsProps {
  totalCount: number;
  searchControls: SearchInputControls;
  projectFilterSelected?: string;
  onProjectFilterChange: (selected: string[]) => void;
  projectOptions: { label: string; value: string }[];
  accessModeFilterControls: FilterControls<FormLinksAccessModeFilterValue>;
  viewToggleControls: ViewToggleControls<FormLinksViewType>;
  missingEvaluatorsFilterControls: FilterControls<FormLinksMissingEvaluatorsFilterValue>;
  selectedCount: number;
  onClearSelection: () => void;
  onUnlinkSelected?: () => void;
  onSetAccessModeSelected?: (mode: FormLinksAccessModeFilterValue) => void;
  onUnlinkAll: () => void;
  onAddLinks: () => void;
  canManageResources?: boolean;
}

const FormLinksControls: React.FC<FormLinksControlsProps> = ({
  totalCount,
  searchControls,
  projectFilterSelected,
  onProjectFilterChange,
  projectOptions,
  accessModeFilterControls,
  viewToggleControls,
  missingEvaluatorsFilterControls,
  selectedCount,
  onClearSelection,
  onUnlinkSelected,
  onSetAccessModeSelected,
  onUnlinkAll,
  onAddLinks,
  canManageResources = true,
}) => {
  const toolbarActions: ActionDropdownOption<ToolbarActionValue>[] = [
    {
      value: "unlink-all",
      label: "Desvincular todos",
      icon: LuUnlink,
      variant: "danger",
      disabled: totalCount === 0,
    },
  ];

  const handleSelectToolbarAction = (value: ToolbarActionValue) => {
    if (value === "unlink-all") onUnlinkAll();
  };

  return (
    <div className={styles.controls}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchDynamicInputField
            value={searchControls.search}
            onChange={searchControls.onSearchChange}
            placeholder="Buscar por projeto ou formulário..."
            inputSize="md"
            variant="filled"
            className={styles.searchField}
          />

          <ComboBox
            options={projectOptions}
            initialSelected={projectFilterSelected ? [projectFilterSelected] : []}
            allowMultiple={false}
            onChange={onProjectFilterChange}
            placeholder="Filtrar por projeto"
            size="md"
          />

          <SelectDropdown<FormLinksAccessModeFilterValue>
            options={ACCESS_MODE_FILTER_OPTIONS}
            selected={accessModeFilterControls.selected}
            onChange={accessModeFilterControls.onChange}
            placeholder="Filtrar por acesso"
            showClearOption
            clearOptionLabel="Todos os acessos"
            variant="black"
            size="md"
          />
        </div>

        <div className={styles.toolbarRight}>
          <span className={styles.totalCount}>{totalCount} vínculos</span>
          <FormLinksViewToggle
            selected={viewToggleControls.selected}
            onChange={viewToggleControls.onChange}
          />
          {canManageResources && (
            <>
              <Button
                variant="outline"
                scheme="primary"
                size="md"
                leftIcon={LuLink}
                onClick={onAddLinks}
              >
                Adicionar Vinculação
              </Button>
              <ActionDropdown<ToolbarActionValue>
                iconOnly
                buttonVariant="outline"
                buttonScheme="neutral"
                buttonSize="md"
                showChevron={false}
                icon={LuEllipsisVertical}
                actions={toolbarActions}
                onSelect={handleSelectToolbarAction}
                ariaLabel="Mais ações de vínculos"
              />
            </>
          )}
        </div>
      </div>

      {missingEvaluatorsFilterControls.selected === "missing-evaluators" && (
        <div className={styles.activeFiltersRow}>
          <BasePillCard
            label="Sem avaliadores designados"
            icon={<LuTriangleAlert size={14} />}
            background="#fef3c7"
            color="#b45309"
            onCancel={() => missingEvaluatorsFilterControls.onChange("all")}
          />
        </div>
      )}

      {selectedCount > 0 && (
        <div className={styles.selectRow}>
          <div className={styles.selectionSummary}>
            <span className={styles.selectionCount}>
              {selectedCount} selecionado{selectedCount === 1 ? "" : "s"}
            </span>
            {onSetAccessModeSelected && (
              <ActionDropdown<FormLinksAccessModeFilterValue>
                label="Modo de acesso"
                icon={LuLock}
                buttonVariant="outline"
                buttonScheme="neutral"
                buttonSize="sm"
                actions={ACCESS_MODE_BULK_ACTIONS}
                onSelect={onSetAccessModeSelected}
                ariaLabel="Alterar o modo de acesso dos selecionados"
              />
            )}
            {onUnlinkSelected && (
              <Button
                variant="outline"
                scheme="danger"
                size="sm"
                leftIcon={LuUnlink}
                onClick={onUnlinkSelected}
              >
                Desvincular
              </Button>
            )}
            <Button
              variant="glass"
              scheme="primary"
              size="sm"
              rightIcon={TiDelete}
              onClick={onClearSelection}
            >
              Cancelar
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FormLinksControls;
