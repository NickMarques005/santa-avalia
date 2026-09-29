import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useFormBuilderStore } from "@/app/stores/form-builder/hooks/useFormBuilderStore";
import { useFormBuilderYjs } from "@/features/form-builder/contexts/FormBuilderYjsContext";
import { getFormYjsConnection } from "@/app/stores/form-builder/yjs/formYjsConnection";
import type {
    BuilderHistoryContextValue,
    BuilderHistoryProviderProps,
} from "./types";
import { BuilderHistoryContext } from "./BuilderHistoryContext";

const BuilderHistoryProvider: React.FC<
    BuilderHistoryProviderProps
> = ({ children }) => {
    // Selectors
    // pastLength/futureLength só servem de gatilho de re-render aqui (ficam
    // parados em 0 pra forms `event`, que usam Y.UndoManager) — o valor
    // exibido de fato vem de `getHistorySize()` logo abaixo, que já sabe ler
    // a pilha certa por tipo de form (mesmo padrão de canUndo/canRedo).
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
    const handleGetHistorySize = useFormBuilderStore((s) => s.getHistorySize);

    // Forms `event`: o undo/redo real vive no `Y.UndoManager` (fora do
    // Zustand) — `pastLength`/`futureLength` acima ficam travados em 0 pra
    // esse tipo (`recordState` nem grava nele, ver `history.slice.ts`), então
    // nada disparava re-render quando o undoStack/redoStack do Yjs mudava:
    // os botões acendiam só por coincidência, quando alguma OUTRA mudança de
    // estado forçava um re-render deste provider. Assina os eventos do
    // próprio `Y.UndoManager` pra forçar o re-render que faltava.
    const { provider: yjsProvider } = useFormBuilderYjs();
    const [undoManagerTick, setUndoManagerTick] = useState(0);
    const bumpUndoManagerTick = useCallback(() => setUndoManagerTick((t) => t + 1), []);

    useEffect(() => {
        if (!yjsProvider) return;

        const undoManager = getFormYjsConnection()?.undoManager;
        if (!undoManager) return;

        undoManager.on("stack-item-added", bumpUndoManagerTick);
        undoManager.on("stack-item-popped", bumpUndoManagerTick);
        undoManager.on("stack-cleared", bumpUndoManagerTick);

        return () => {
            undoManager.off("stack-item-added", bumpUndoManagerTick);
            undoManager.off("stack-item-popped", bumpUndoManagerTick);
            undoManager.off("stack-cleared", bumpUndoManagerTick);
        };
    }, [yjsProvider]);

    const canUndo = handleCanUndo();
    const canRedo = handleCanRedo();

    const historySize = useMemo(
        () => handleGetHistorySize(),
        // pastLength/futureLength são o gatilho pra forms `single`;
        // undoManagerTick é o gatilho equivalente pra forms `event` (ver
        // efeito acima) — handleGetHistorySize já lê a fonte certa em cada caso.
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [handleGetHistorySize, pastLength, futureLength, undoManagerTick]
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