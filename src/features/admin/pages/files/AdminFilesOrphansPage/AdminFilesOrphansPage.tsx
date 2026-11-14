import React, { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { LuCircleCheck, LuFileX, LuRefreshCw } from "react-icons/lu";
import LoadingState from "@/shared/components/feedback/loader/LoadingState";
import Button from "@/shared/components/controls/toggle/button/Button";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { ADMIN_STORAGE_QUERY_KEY, rescanStorageOrphans, useScanStorageOrphans } from "@/features/admin/services/operations/adminStorage.api";
import { formatBytes, formatDateTime } from "@/features/admin/helpers/formatOps";
import type { StorageFileItem } from "@/features/admin/types/adminOperations.types";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useStorageFileActions } from "@/features/admin/hooks/useStorageFileActions";
import FileRow from "./components/FileRow/FileRow";
import styles from "./AdminFilesOrphansPage.module.scss";


// "Órfão" = arquivo que nenhum documento do banco cita e que tem mais de 24 h. A varredura roda ao abrir a página (o servidor guarda 10 min).
const AdminFilesOrphansPage: React.FC = () => {
  const { openFile: onOpenFile, deleteFiles: onDeleteFiles, isDeleting, confirmationProps } = useStorageFileActions();
  const queryClient = useQueryClient();
  const [isRescanning, setIsRescanning] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const { data, isFetching, isError } = useScanStorageOrphans();
  const items = useMemo(() => data?.items ?? [], [data]);
  const selectedFiles = items.filter((file) => selected.has(file.key));
  const allSelected = items.length > 0 && selectedFiles.length === items.length;

  const toggle = (file: StorageFileItem) =>
    setSelected((current) => {
      const next = new Set(current);
      if (!next.delete(file.key)) next.add(file.key);
      return next;
    });

  const rescan = async () => {
    setIsRescanning(true);
    try {
      queryClient.setQueryData([...ADMIN_STORAGE_QUERY_KEY, "orphans"], await rescanStorageOrphans());
      setSelected(new Set());
    } finally {
      setIsRescanning(false);
    }
  };

  const busy = isFetching || isRescanning;

  return (
    <>
    <DashboardCardSection
      header={{
        title: "Arquivos sem uso",
        subtitle: "Arquivos guardados que nenhum registro do sistema usa mais (imagens trocadas, itens excluídos...). Eles só ocupam espaço.",
        actionSlot: (
          <Button variant="outline" scheme="neutral" size="md" radius="rounded" leftIcon={LuRefreshCw} onClick={rescan} disabled={busy}>
            {busy ? "Analisando…" : "Analisar de novo"}
          </Button>
        ),
      }}
    >

      {isError && <div className={styles.notice}>Não foi possível concluir a análise.</div>}

      {!data && isFetching && (
        <LoadingState
          icon={<LuFileX />}
          title="Procurando arquivos sem uso"
          description="Conferindo cada arquivo guardado com os registros do sistema. Pode levar alguns segundos."
        />
      )}

      {data && items.length === 0 && (
        <EmptyStateFallback icon={<LuCircleCheck />} size="small" title="Nenhum arquivo sem uso" description={`Tudo o que está guardado ainda é usado. Analisado em ${formatDateTime(data.generatedAt)}.`} />
      )}

      {data && items.length > 0 && (
        <>
          <div className={styles.filtersRow}>
            <label className={styles.checkLabel}>
              <input type="checkbox" checked={allSelected} onChange={() => setSelected(allSelected ? new Set() : new Set(items.map((file) => file.key)))} />
              Selecionar todos
            </label>
            <span className={styles.muted}>
              {data.totalObjects} arquivo(s) · {formatBytes(data.totalBytes)} · {data.scannedDocuments} registros conferidos
              {data.totalObjects > items.length ? ` · mostrando os ${items.length} maiores` : ""}
            </span>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonDanger}`}
              disabled={selectedFiles.length === 0 || isDeleting}
              onClick={() => onDeleteFiles(selectedFiles, { onDone: rescan })}
            >
              Apagar selecionados ({selectedFiles.length})
            </button>
          </div>
          <div className={styles.fileList}>
            {items.map((file) => (
              <FileRow key={file.key} file={file} showPath selected={selected.has(file.key)} onToggleSelect={toggle} onOpen={onOpenFile} onDelete={(target) => onDeleteFiles([target], { onDone: rescan })} />
            ))}
          </div>
        </>
      )}
    </DashboardCardSection>
    <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default AdminFilesOrphansPage;
