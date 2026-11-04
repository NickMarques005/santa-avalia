import { useCallback, useRef } from "react";
import ReactDOM from "react-dom";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { format, startOfWeek, endOfWeek } from "date-fns";
import { ptBR } from "date-fns/locale";
import { LuChevronLeft, LuChevronRight, LuCalendarDays } from "react-icons/lu";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useSelectDropdown } from "@/shared/components/overlay/dropdown/SelectDropdown/hooks/useSelectDropdown";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import { useOverlayLayer } from "@/app/contexts/local/ui/OverlayLayerContext";
import {
  activityPeriodUnitOptions,
  type ActivityPeriodUnit,
} from "@/features/activities/constants/activity-period-unit.options";
import styles from "./ActivityDateJumpNavigation.module.scss";
import type { ActivityDateJumpNavigationProps } from "./types";
import {
  isAnchorOnCurrentPeriod,
  stepAnchorDate,
} from "../../helpers/activityPeriod.helpers";
import { CONTROL_CIRCLE_SIZE_VAR, CONTROL_HEIGHT, CONTROL_ICON_SIZE } from "@/shared/constants/controls/control-size.constants";

function formatAnchorLabel(date: Date, periodUnit: ActivityPeriodUnit): string {
  switch (periodUnit) {
    case "day":
      return format(date, "d 'de' MMMM 'de' yyyy", { locale: ptBR });
    case "week": {
      const start = startOfWeek(date, { weekStartsOn: 0 });
      const end = endOfWeek(date, { weekStartsOn: 0 });
      // se a semana cruza virada de ano (ex: 29 dez – 4 jan), cada ponta
      // leva o próprio ano pra não ficar ambíguo qual é qual.
      const sameYear = start.getFullYear() === end.getFullYear();
      const startLabel = sameYear
        ? format(start, "d MMM", { locale: ptBR })
        : format(start, "d MMM yyyy", { locale: ptBR });
      const endLabel = format(end, "d MMM yyyy", { locale: ptBR });
      return `${startLabel} – ${endLabel}`;
    }
    case "month":
      return format(date, "MMMM 'de' yyyy", { locale: ptBR });
    case "semester": {
      const half = date.getMonth() < 6 ? "1º" : "2º";
      return `${half} semestre de ${format(date, "yyyy")}`;
    }
    case "year":
      return format(date, "yyyy");
  }
}

const ActivityDateJumpNavigation = ({
  periodUnit,
  onPeriodUnitChange,
  anchorDate,
  onAnchorDateChange,
  isRangeActive,
  onRangeActiveChange,
  size = "md",
  scheme = "primary",
  className,
}: ActivityDateJumpNavigationProps) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const panelRef = useRef<HTMLDivElement>(null);
  const { zIndex } = useOverlayLayer();

  const setTriggerRef = useCallback(
    (node: HTMLButtonElement | null) => {
      containerRef.current = node;
    },
    [containerRef],
  );

  useClickOutsideComponent({
    componentRef: panelRef,
    triggerRef: containerRef,
    onClickOutside: close,
  });

  const { position, maxHeight } = useDropdownPosition(
    containerRef,
    panelRef,
    open,
    {
      margin: 8,
      maxWidth: 320,
      matchTriggerWidth: false,
    },
  );

  const iconSize = CONTROL_ICON_SIZE[size];
  const showTodayButton =
    isRangeActive && !isAnchorOnCurrentPeriod(anchorDate, periodUnit);

  // --component-size é a mesma var que @mixin radius-circle já lê — só o
  // stepButton (círculo icon-only) precisa dela; o label usa a classe
  // .label-{size} (mixin do Button), sem CSS var nenhuma.
  const circleStyle = {
    [CONTROL_CIRCLE_SIZE_VAR]: CONTROL_HEIGHT[size],
  };

  return (
    <div className={clsx(styles.nav, className)}>
      <SelectDropdown<ActivityPeriodUnit>
        options={activityPeriodUnitOptions}
        selected={periodUnit}
        onChange={(value) => onPeriodUnitChange(value ?? "day")}
        placeholder="Agrupar"
        icon={LuCalendarDays}
        disabled={!isRangeActive}
        size={size}
        variant={scheme === "admin" ? "blue" : "red"}
      />

      <div className={styles.stepGroup}>
        <button
          type="button"
          className={styles.stepButton}
          style={circleStyle}
          onClick={() =>
            onAnchorDateChange(stepAnchorDate(anchorDate, periodUnit, -1))
          }
          disabled={!isRangeActive}
          aria-label="Período anterior"
        >
          <LuChevronLeft size={iconSize} />
        </button>

        <button
          type="button"
          ref={setTriggerRef}
          className={clsx(styles.label, styles[`label-${size}`])}
          onClick={toggleOpen}
          disabled={!isRangeActive}
        >
          <LuCalendarDays size={iconSize} />
          {isRangeActive
            ? formatAnchorLabel(anchorDate, periodUnit)
            : "Todo o período"}
        </button>

        <button
          type="button"
          className={styles.stepButton}
          style={circleStyle}
          onClick={() =>
            onAnchorDateChange(stepAnchorDate(anchorDate, periodUnit, 1))
          }
          disabled={!isRangeActive}
          aria-label="Próximo período"
        >
          <LuChevronRight size={iconSize} />
        </button>
      </div>

      {showTodayButton && (
        <Button
          type="button"
          scheme={scheme === "admin" ? "admin" : "danger"}
          variant="ghost"
          size={size}
          radius="pill"
          onClick={() => onAnchorDateChange(new Date())}
        >
          Hoje
        </Button>
      )}

      <Button
        type="button"
        scheme={isRangeActive ? "neutral" : scheme}
        variant={isRangeActive ? "outline" : "filled"}
        size={size}
        radius="pill"
        onClick={() => onRangeActiveChange(!isRangeActive)}
        aria-pressed={!isRangeActive}
      >
        Todas
      </Button>

      {ReactDOM.createPortal(
        <AnimatePresence>
          {open && isRangeActive && (
            <motion.div
              ref={panelRef}
              className={styles.calendarPanel}
              style={{
                top: position.top,
                left: position.left,
                maxHeight,
                position: "fixed",
                zIndex,
              }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14 }}
            >
              <DateCalendar
                value={anchorDate}
                onChange={(value) => {
                  if (value) onAnchorDateChange(value);
                  close();
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
};

export default ActivityDateJumpNavigation;
