import clsx from "clsx";
import styles from "./MyActivityControls.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import ToolbarGroup from "@/shared/components/composition/toolbar/ToolbarGroup";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaCheck } from "react-icons/fa6";
import { PiFileCsv } from "react-icons/pi";
import {
  LuRefreshCw,
  LuMailOpen,
} from "react-icons/lu";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import SearchWrap from "@/shared/components/composition/control/SearchWrap";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { MyActivityControlsProps } from "./types";
import ActivityViewToggle from "@/features/activities/components/ActivityViewToggle";
import ActivityDateJumpNavigation from "@/features/activities/components/ActivityDateJumpNavigation";
import { MdSort } from "react-icons/md";

const sortOptions: SelectDropdownOption<"recent" | "oldest">[] = [
  { value: "recent", label: "Mais recentes primeiro" },
  { value: "oldest", label: "Mais antigas primeiro" },
];

const MyActivityControls: React.FC<MyActivityControlsProps> = ({
  search,
  onSearchChange,
  showUnreadOnly,
  onShowUnreadOnlyChange,
  unreadCount,
  sortOrder,
  onSortOrderChange,
  onExport,
  onMarkAllRead,
  onRefresh,
  isRefreshing,
  view,
  onViewChange,
  periodUnit,
  onPeriodUnitChange,
  isRangeActive,
  onRangeActiveChange,
  anchorDate,
  onAnchorDateChange,
}) => {
  const { isMobileLargeDown } = useResponsive();

  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent wrap>
        <ToolbarGroup grow wrap={isMobileLargeDown}>
          <SearchWrap
            maxWidth={isMobileLargeDown ? "100%" : "320px"}
            minWidth="320px"
          >
            <SearchDynamicInputField
              value={search}
              onChange={onSearchChange}
              placeholder="Pesquisar atividades..."
              inputSize="sm"
              className={styles.search}
            />
          </SearchWrap>

          <SelectDropdown<"recent" | "oldest">
            options={sortOptions}
            selected={sortOrder}
            onChange={(value) => onSortOrderChange(value ?? "recent")}
            placeholder="Ordenar"
            icon={MdSort}
          />
        </ToolbarGroup>

        <ToolbarGroup>
          <ActivityViewToggle selected={view} onChange={onViewChange} />

          <Button
            scheme="neutral"
            variant="outline"
            leftIcon={LuRefreshCw}
            onClick={onRefresh}
            disabled={isRefreshing}
            loading={isRefreshing}
          >
            Atualizar
          </Button>

          <ActionDropdown
            iconOnly
            ariaLabel="Mais ações"
            showChevron={false}
            actions={[
              {
                label: "Marcar tudo como lido",
                value: "mark_all",
                icon: FaCheck,
              },
              { label: "Exportar CSV", value: "export_csv", icon: PiFileCsv },
            ]}
            onSelect={(v) => {
              if (v === "mark_all") onMarkAllRead?.();
              if (v === "export_csv") onExport?.();
            }}
          />
        </ToolbarGroup>
      </ToolbarRow>

      <ToolbarRow wrap>
        <ActivityDateJumpNavigation
          periodUnit={periodUnit}
          onPeriodUnitChange={onPeriodUnitChange}
          isRangeActive={isRangeActive}
          onRangeActiveChange={onRangeActiveChange}
          anchorDate={anchorDate}
          onAnchorDateChange={onAnchorDateChange}
          size="sm"
        />

        <Button
          type="button"
          scheme={showUnreadOnly ? "primary" : "neutral"}
          variant={showUnreadOnly ? "filled" : "outline"}
          size="sm"
          radius="pill"
          leftIcon={LuMailOpen}
          onClick={() => onShowUnreadOnlyChange(!showUnreadOnly)}
          aria-pressed={showUnreadOnly}
        >
          Não lidas
          {unreadCount > 0 && (
            <span
              className={clsx(
                styles.unreadBadge,
                showUnreadOnly && styles.unreadBadgeActive,
              )}
            >
              {unreadCount}
            </span>
          )}
        </Button>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default MyActivityControls;
