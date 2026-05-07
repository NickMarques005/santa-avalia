import React, { useCallback, useEffect, useRef } from "react";
import { UnsavedDataContextValue, UnsavedDataProviderProps, UnsavedDataSource } from "./types";
import { UnsavedDataContext } from "./UnsavedDataContext";

export const UnsavedDataProvider: React.FC<UnsavedDataProviderProps> = ({
    children,
    enableBrowserWarning = true,
    debug = false,
}) => {
    // Map de fontes: { id: { description, hasUnsavedData } }
    const sourcesRef = useRef<Map<string, UnsavedDataSource>>(new Map());

    const log = useCallback(
        (...args: unknown[]) => {
            if (debug) {
                console.log("[UnsavedDataProvider]", ...args);
            }
        },
        [debug]
    );

    // Registra uma nova fonte de dados não salvos
    const registerSource = useCallback(
        (id: string, description?: string) => {
            if (sourcesRef.current.has(id)) {
                log(`Fonte "${id}" já está registrada`);
                return;
            }

            sourcesRef.current.set(id, {
                id,
                description,
                hasUnsavedData: false,
            });

            log(`Fonte registrada: "${id}"${description ? ` (${description})` : ""}`);
        },
        [log]
    );

    // Remove registro de uma fonte
    const unregisterSource = useCallback(
        (id: string) => {
            if (!sourcesRef.current.has(id)) {
                log(`Tentando remover fonte inexistente: "${id}"`);
                return;
            }

            sourcesRef.current.delete(id);
            log(`Fonte removida: "${id}"`);
        },
        [log]
    );

    // Atualiza estado de dados não salvos
    const setUnsavedData = useCallback(
        (id: string, hasUnsavedData: boolean) => {
            const source = sourcesRef.current.get(id);

            if (!source) {
                log(`Tentando atualizar fonte inexistente: "${id}"`);
                return;
            }

            const previousState = source.hasUnsavedData;
            source.hasUnsavedData = hasUnsavedData;
            sourcesRef.current.set(id, source);

            if (previousState !== hasUnsavedData) {
                log(
                    `Fonte "${id}": dados não salvos = ${hasUnsavedData}`
                );
            }
        },
        [log]
    );

    // Verifica se há alguma fonte com dados não salvos
    const hasAnyUnsavedData = useCallback((): boolean => {
        return Array.from(sourcesRef.current.values()).some((source) => source.hasUnsavedData);
    }, []);

    // Retorna lista de fontes com dados não salvos
    const getUnsavedSources = useCallback((): UnsavedDataSource[] => {
        return Array.from(sourcesRef.current.values()).filter((source) => source.hasUnsavedData);
    }, []);

    // Handler para evento beforeunload
    const handleBeforeUnload = useCallback(
        (event: BeforeUnloadEvent) => {
            if (!hasAnyUnsavedData()) {
                return;
            }

            const unsavedSources = getUnsavedSources();
            log("Tentativa de sair com dados não salvos:", unsavedSources);

            // Previne saída e mostra aviso do navegador
            event.preventDefault();
            event.returnValue = ""; // String vazia obrigatória (Chrome)

            return ""; // Para navegadores mais antigos
        },
        [hasAnyUnsavedData, getUnsavedSources, log]
    );

    // Registra listener do beforeunload
    useEffect(() => {
        if (!enableBrowserWarning) {
            log("Aviso do navegador desabilitado");
            return;
        }

        window.addEventListener("beforeunload", handleBeforeUnload);
        log("Listener beforeunload registrado");

        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
            log("Listener beforeunload removido");
        };
    }, [enableBrowserWarning, handleBeforeUnload, log]);

    const contextValue: UnsavedDataContextValue = {
        registerSource,
        unregisterSource,
        setUnsavedData,
        hasAnyUnsavedData,
        getUnsavedSources,
    };

    return (
        <UnsavedDataContext.Provider value={contextValue}>
            {children}
        </UnsavedDataContext.Provider>
    );
};