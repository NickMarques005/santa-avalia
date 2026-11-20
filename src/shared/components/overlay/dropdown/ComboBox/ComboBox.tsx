import React, { useMemo, useRef } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import ReactDOM from "react-dom";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import { useComboBoxHandler } from "./hooks/useComboBoxHandler";
import { useTruncatedLabelList } from "@/shared/hooks/ui/useTruncatedLabelList";
import styles from "./ComboBox.module.scss";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { ComboBoxProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import { useOverlayLayer } from "@/app/contexts/local/ui/OverlayLayerContext";
import { useDefaultInfiniteScroll } from "@/shared/hooks/ui/scroll/useDefaultInfiniteScroll";
import {
  LuChevronDown,
  LuCircleX,
  LuFilter,
  LuLoaderCircle,
} from "react-icons/lu";
import { CONTROL_ICON_SIZE } from "@/shared/constants/controls/control-size.constants";

const ComboBox: React.FC<ComboBoxProps> = ({
  options,
  placeholder = "Buscar...",
  icon: Icon = LuFilter,
  onSearch,
  onChange,
  initialSelected = [],
  allowMultiple = true,
  dropdownMaxHeight = 250,
  size = "md",
  radius = "pill",
  disabled = false,
  showHeader = false,
  title,
  labelText,
  dropdownMaxWidth = 420,
  containerClassName,
  toggleDropdownStyle,
  style,
  isLoading = false,
  isFetchingNextPage = false,
  hasNextPage = false,
  onLoadMore,
  loadingLabel = "Carregando...",
  loadingMoreLabel = "Carregando mais...",
  selectedLabels,
  selectedDisplay = "labels",
  resourceNameSingular = "selecionado",
  resourceNamePlural = "selecionados",
  totalOptionsCount,
}) => {
  const {
    isOpen,
    setIsOpen,
    searchTerm,
    setSearchTerm,
    selected,
    toggleOption,
    toggleSelectAll,
    reset,
    filteredOptions,
    isAllSelected,
  } = useComboBoxHandler({
    options,
    onSearch,
    initialSelected,
    allowMultiple,
    onChange,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerLabelRowRef = useRef<HTMLDivElement>(null);
  const { zIndex: dropdownZIndex } = useOverlayLayer();
  const iconSize = CONTROL_ICON_SIZE[size];

  const { position, maxHeight } = useDropdownPosition(
    containerRef,
    dropdownRef,
    isOpen,
    8,
    {
      preferredPlacement: "bottom",
      maxWidth: dropdownMaxWidth,
      matchTriggerWidth: false,
      maxHeight: dropdownMaxHeight,
    },
  );

  useClickOutsideComponent({
    componentRef: dropdownRef,
    triggerRef: containerRef,
    onClickOutside: () => setIsOpen(false),
  });

  useDefaultInfiniteScroll({
    listRef: dropdownRef,
    onLoadMore: hasNextPage ? async () => onLoadMore?.() : undefined,
    isLoadingMore: isFetchingNextPage,
  });

  const radiusClass = styles[radius];

  const resolvedSelectedLabels = useMemo(() => {
    if (selectedLabels) return selectedLabels;
    const map = new Map(options.map((o) => [o.value, o.label]));
    return selected.map((v) => map.get(v)).filter((l): l is string => !!l);
  }, [selectedLabels, options, selected]);

  // Measures real available width and drops whole labels (right to left)
  // into the "+N" count — never truncates a name mid-word.
  const { visibleLabels, overflowCount, measureRef } = useTruncatedLabelList({
    labels: !isOpen && selectedDisplay === "labels" ? resolvedSelectedLabels : [],
    containerRef: triggerLabelRowRef,
    reservedWidth: 8, // small buffer; the "+N" badge width is handled separately below
  });

  const hasUnresolvedLabels = resolvedSelectedLabels.length < selected.length;

  const resourceLabel =
    selected.length === 1 ? resourceNameSingular : resourceNamePlural;

  const showTotalHint =
    typeof totalOptionsCount === "number" && totalOptionsCount > options.length;

  return (
    <div className={clsx(styles.comboBoxContainer, containerClassName)}>
      {labelText && <div className={styles.labelContainer}>{labelText}</div>}

      <div
        className={clsx(
          styles.inputWrapper,
          styles[size],
          radiusClass,
          disabled && styles.disabled,
        )}
        style={{ ...toggleDropdownStyle, ...style }}
        ref={containerRef}
        role={"combobox"}
        onClick={(e) => {
          if (disabled) return;
          e.stopPropagation();
          if (!isOpen) setIsOpen(true);
        }}
      >
        <Icon size={iconSize} />

        {/* Hidden measuring span: same text styles as .triggerLabel, used only to get real pixel width */}
        <span ref={measureRef} className={styles.measurer} aria-hidden="true" />

        {!isOpen && selected.length > 0 && selectedDisplay === "count" ? (
          <div className={styles.triggerLabelRow}>
            <span className={styles.triggerLabel} title={resolvedSelectedLabels.join(", ")}>
              {selected.length} {resourceLabel}
            </span>
          </div>
        ) : !isOpen && selected.length > 0 ? (
          <div className={styles.triggerLabelRow} ref={triggerLabelRowRef}>
            {visibleLabels.length > 0 && !hasUnresolvedLabels ? (
              <span
                className={styles.triggerLabel}
                title={resolvedSelectedLabels.join(", ")}
              >
                {visibleLabels.join(", ")}
              </span>
            ) : null}
            {(overflowCount > 0 ||
              visibleLabels.length === 0 ||
              hasUnresolvedLabels) && (
              <span className={styles.overflowBadge}>
                {visibleLabels.length === 0 || hasUnresolvedLabels
                  ? `${selected.length} ${resourceLabel}`
                  : `+${overflowCount}`}
              </span>
            )}
          </div>
        ) : (
          <input
            className={styles.input}
            type="text"
            value={searchTerm}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsOpen(true)}
          />
        )}

        {selected.length > 0 && (
          <button
            className={styles.clearButton}
            onClick={(e) => {
              e.stopPropagation();
              reset();
            }}
          >
            <LuCircleX size={iconSize} />
          </button>
        )}
        <LuChevronDown
          size={iconSize - 2}
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
            flexShrink: 0,
          }}
        />
      </div>

      {!disabled &&
        ReactDOM.createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className={styles.dropdown}
                ref={dropdownRef}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.14 }}
                style={{
                  top: position.top,
                  left: position.left,
                  minWidth: position.width,
                  maxWidth: dropdownMaxWidth,
                  maxHeight: maxHeight ?? dropdownMaxHeight,
                  position: "fixed",
                  overflow: "auto",
                  zIndex: dropdownZIndex,
                }}
              >
                {showHeader && (
                  <div className={styles.dropdownHeader}>
                    <span className={styles.dropdownTitle}>{title}</span>
                    {showTotalHint && (
                      <span className={styles.dropdownCount}>
                        {options.length}/{totalOptionsCount}
                      </span>
                    )}
                  </div>
                )}

                {allowMultiple && !isLoading && filteredOptions.length > 0 && (
                  <React.Fragment>
                    <div
                      className={styles.selectAllOption}
                      onClick={toggleSelectAll}
                    >
                      {isAllSelected ? "Remover seleção" : "Selecionar todos"}
                      {showTotalHint && (
                        <span className={styles.selectAllHint}>
                          (apenas os carregados)
                        </span>
                      )}
                    </div>
                    <BaseDivider
                      margin="0.25rem 0"
                      color="#e5e5e5"
                      thickness="1px"
                    />
                  </React.Fragment>
                )}

                {isLoading ? (
                  <div className={styles.stateRow}>
                    <LuLoaderCircle size={16} className={styles.spinner} />
                    <span>{loadingLabel}</span>
                  </div>
                ) : filteredOptions.length > 0 ? (
                  <>
                    {filteredOptions.map((option) => (
                      <label key={option.value} className={styles.option}>
                        <input
                          type="checkbox"
                          checked={selected.includes(option.value)}
                          onChange={() => toggleOption(option.value)}
                        />
                        <span>{option.label}</span>
                        {option.status && (
                          <span className={styles.status}>{option.status}</span>
                        )}
                      </label>
                    ))}

                    {isFetchingNextPage && (
                      <div className={styles.stateRow}>
                        <LuLoaderCircle size={14} className={styles.spinner} />
                        <span>{loadingMoreLabel}</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className={styles.empty}>Nenhuma opção encontrada</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};

export default ComboBox;
