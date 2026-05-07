import React, { useCallback, useMemo } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import type {
    BuilderHistoryContextValue,
    BuilderHistoryProviderProps,
} from "./types";
import { BuilderHistoryContext } from "./BuilderHistoryContext";

const BuilderHistoryProvider: React.FC<
    BuilderHistoryProviderProps
> = ({ children }) => {
    // Selectors
    const pastLength = useFormBuilderStore((s) => s.history.past.length);
    const futureLength = useFormBuilderStore((s) => s.history.future.length);
    const isRecording = useFormBuilderStore((s) => s.history.isRecording);
    const isPaused = useFormBuilderStore((s) => s.history.isPaused);

    // Actions do store
    const undoStore = useFormBuilderStore((s) => s.undo);
    const redoStore = useFormBuilderStore((s) => s.redo);
    const startRecordingStore = useFormBuilderStore((s) => s.startRecording);
    const stopRecordingStore = useFormBuilderStore((s) => s.stopRecording);
    const pauseRecordingStore = useFormBuilderStore((s) => s.pauseRecording);
    const resumeRecordingStore = useFormBuilderStore((s) => s.resumeRecording);
    const clearHistoryStore = useFormBuilderStore((s) => s.clearHistory);
    const clearFutureStore = useFormBuilderStore((s) => s.clearFuture);
    const createCheckpointStore = useFormBuilderStore((s) => s.createCheckpoint);
    const restoreCheckpointStore = useFormBuilderStore((s) => s.restoreCheckpoint);
    const handleCanUndo = useFormBuilderStore((s) => s.canUndo);
    const handleCanRedo = useFormBuilderStore((s) => s.canRedo);

    const canUndo = handleCanUndo();
    const canRedo = handleCanRedo();

    const historySize = useMemo(
        () => ({
            past: pastLength,
            future: futureLength,
        }),
        [pastLength, futureLength]
    );

    const handleUndo = useCallback(() => {
        if (!canUndo) {
            console.warn("Não é possível desfazer");
            return;
        }
        undoStore();
    }, [canUndo, undoStore]);

    const handleRedo = useCallback(() => {
        if (!canRedo) {
            console.warn("Não é possível refazer");
            return;
        }
        redoStore();
    }, [canRedo, redoStore]);

    const startRecording = useCallback(() => {
        startRecordingStore();
    }, [startRecordingStore]);

    const stopRecording = useCallback(() => {
        stopRecordingStore();
    }, [stopRecordingStore]);

    const pauseRecording = useCallback(() => {
        pauseRecordingStore();
    }, [pauseRecordingStore]);

    const resumeRecording = useCallback(() => {
        resumeRecordingStore();
    }, [resumeRecordingStore]);

    const clearHistory = useCallback(() => {
        const confirmed = confirm("Tem certeza que deseja limpar todo o histórico?");
        if (!confirmed) return;
        clearHistoryStore();
    }, [clearHistoryStore]);

    const clearFuture = useCallback(() => {
        clearFutureStore();
    }, [clearFutureStore]);

    const createCheckpoint = useCallback(() => {
        return createCheckpointStore();
    }, [createCheckpointStore]);

    const restoreCheckpoint = useCallback(
        (checkpointId: string) => {
            const confirmed = confirm(
                "Tem certeza que deseja restaurar este checkpoint? Isso irá desfazer todas as alterações posteriores."
            );
            if (!confirmed) return;
            restoreCheckpointStore(checkpointId);
        },
        [restoreCheckpointStore]
    );

    const contextValue: BuilderHistoryContextValue = useMemo(
        () => ({
            // Navegação
            handleUndo,
            handleRedo,

            // Estado
            canUndo,
            canRedo,
            historySize,

            // Recording control
            isRecording,
            isPaused,
            startRecording,
            stopRecording,
            pauseRecording,
            resumeRecording,

            // Gerenciamento
            clearHistory,
            clearFuture,

            // Checkpoints
            createCheckpoint,
            restoreCheckpoint,
        }),
        [
            handleUndo,
            handleRedo,
            canUndo,
            canRedo,
            historySize,
            isRecording,
            isPaused,
            startRecording,
            stopRecording,
            pauseRecording,
            resumeRecording,
            clearHistory,
            clearFuture,
            createCheckpoint,
            restoreCheckpoint,
        ]
    );

    return (
        <BuilderHistoryContext.Provider value={contextValue}>
            {children}
        </BuilderHistoryContext.Provider>
    );
};

export default BuilderHistoryProvider;