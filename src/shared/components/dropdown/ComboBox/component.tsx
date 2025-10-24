import React, { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useComboBoxHandler } from "./hooks/useComboBoxHandler";
import styles from "./ComboBox.module.scss";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { ComboBoxProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";

const ComboBox: React.FC<ComboBoxProps> = ({
    options,
    placeholder = "Buscar...",
    onSearch,
    onChange,
    initialSelected = [],
    allowMultiple = true,
    dropdownMaxHeight = 250,
    style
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

    const { position, maxHeight } = useDropdownPosition(containerRef, dropdownRef, isOpen, 8, {
        preferredPlacement: "bottom",
        maxWidth: 420,
        matchTriggerWidth: false,
        maxHeight: dropdownMaxHeight,
    });

    useClickOutsideComponent({
        componentRef: dropdownRef,
        triggerRef: containerRef,
        onClickOutside: () => setIsOpen(false),
    });

    return (
        <div className={styles.container} ref={containerRef} style={style}>
            <div
                className={styles.inputWrapper}
                onClick={() => setIsOpen(!isOpen)}
            >
                <BaseIcon name="FaFilter" size={16} color="#6b7280" />
                <input
                    className={styles.input}
                    type="text"
                    value={searchTerm}
                    placeholder={placeholder}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                />
                {selected.length > 0 && (
                    <button className={styles.clearButton} onClick={(e) => {
                        e.stopPropagation();
                        reset();
                    }}>
                        <BaseIcon name="FaTimesCircle" size={14} color="#9ca3af" />
                    </button>
                )}
                <BaseIcon
                    name="FaChevronDown"
                    size={14}
                    color="#6b7280"
                    style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                    }}
                />
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.dropdown}
                        ref={dropdownRef}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        style={{
                            top: position.top,
                            left: position.left,
                            minWidth: position.width,
                            maxWidth: 420,
                            maxHeight: maxHeight ?? dropdownMaxHeight,
                            position: "fixed",
                            overflow: "auto",
                        }}
                    >
                        {allowMultiple && (
                            <button className={styles.selectAllButton} onClick={toggleSelectAll}>
                                {isAllSelected ? "Remover seleção" : "Selecionar todos"}
                            </button>
                        )}

                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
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
                            ))
                        ) : (
                            <div className={styles.empty}>Nenhuma opção encontrada</div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ComboBox;