// src/features/form-builder/contexts/BuilderShortcutContext/BuilderShortcutProvider.tsx

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BuilderShortcutContext } from "./BuilderShortcutContext";
import {
    BuilderShortcutContextValue,
    BuilderShortcutProviderProps
} from "./types";
import { ShortcutKey } from "@/shared/types/bind-input/shortcut.types";
import {
    BuilderShortcutCategory,
    BuilderShortcutHandler
} from "../../types/builder-shortcut.types";
import { createShortcutKey, isGlobalShortcut, isTextInputActive, matchesShortcut } from "@/shared/utils/shortcut/shortcut";
import { createEditingShortcutsSet, createPreventDefaultSet } from "@/shared/constants/shortcuts/default-shortcuts.constants";

const BuilderShortcutProvider: React.FC<BuilderShortcutProviderProps> = ({
    children,
    enabled = true
}) => {
    const [isEnabled, setIsEnabled] = useState(enabled);
    const shortcutsRef = useRef<Map<string, BuilderShortcutHandler>>(new Map());

    // Registra um shortcut
    const registerShortcut = useCallback((shortcut: BuilderShortcutHandler) => {
        const key = createShortcutKey(shortcut.keys);
        shortcutsRef.current.set(key, shortcut);
    }, []);

    // Remove um shortcut
    const unregisterShortcut = useCallback((keys: ShortcutKey[]) => {
        const key = createShortcutKey(keys);
        shortcutsRef.current.delete(key);
    }, []);

    // Habilita shortcuts
    const enableShortcuts = useCallback(() => {
        setIsEnabled(true);
    }, []);

    // Desabilita shortcuts
    const disableShortcuts = useCallback(() => {
        setIsEnabled(false);
    }, []);

    // Busca shortcuts por categoria
    const getShortcutsByCategory = useCallback(
        (category: BuilderShortcutCategory): BuilderShortcutHandler[] => {
            return Array.from(shortcutsRef.current.values()).filter(
                (shortcut) => shortcut.category === category
            );
        },
        []
    );

    // Busca todos os shortcuts
    const getAllShortcuts = useCallback((): BuilderShortcutHandler[] => {
        return Array.from(shortcutsRef.current.values());
    }, []);

    // Handler global de keyboard events
    useEffect(() => {
        if (!isEnabled) return;

        // Cria Sets otimizados para lookup rápido
        const preventDefaultSet = createPreventDefaultSet(createShortcutKey);
        const editingShortcutsSet = createEditingShortcutsSet(createShortcutKey);

        const handleKeyDown = (event: KeyboardEvent) => {
            const target = event.target as HTMLElement;
            const tagName = target?.tagName?.toLowerCase() || "";

            // Se está em input/textarea/contentEditable
            if (
                tagName === "input" ||
                tagName === "textarea" ||
                target?.isContentEditable
            ) {
                // Permite apenas atalhos globais (Ctrl+S, Ctrl+Z, Ctrl+Y)
                if (!isGlobalShortcut(event)) {
                    return;
                }
            }

            // Busca por shortcut correspondente
            for (const shortcut of shortcutsRef.current.values()) {
                // Ignora shortcuts desabilitados
                if (shortcut.enabled === false) continue;

                // Verifica se o evento corresponde ao shortcut
                if (!matchesShortcut(event, shortcut.keys)) continue;

                const comboKey = createShortcutKey(shortcut.keys);

                // Atalhos de edição: permite comportamento nativo em inputs
                if (editingShortcutsSet.has(comboKey) && isTextInputActive(event.target)) {
                    return;
                }

                // Decide se deve prevenir comportamento nativo
                const shouldPrevent =
                    shortcut.preventDefault === true ||
                    (shortcut.preventDefault !== false && preventDefaultSet.has(comboKey));

                if (shouldPrevent) {
                    event.preventDefault();
                    event.stopPropagation();
                }

                // Executa o handler
                try {
                    shortcut.handler(event);
                } catch (error) {
                    console.error(
                        `Erro ao executar shortcut [${shortcut.keys.join("+")}]:`,
                        error
                    );
                }

                // Executa apenas o primeiro match
                break;
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isEnabled]);

    const value: BuilderShortcutContextValue = useMemo(
        () => ({
            registerShortcut,
            unregisterShortcut,
            isEnabled,
            enableShortcuts,
            disableShortcuts,
            getShortcutsByCategory,
            getAllShortcuts,
        }),
        [
            registerShortcut,
            unregisterShortcut,
            isEnabled,
            enableShortcuts,
            disableShortcuts,
            getShortcutsByCategory,
            getAllShortcuts,
        ]
    );

    return (
        <BuilderShortcutContext.Provider value={value}>
            {children}
        </BuilderShortcutContext.Provider>
    );
};

export default BuilderShortcutProvider;