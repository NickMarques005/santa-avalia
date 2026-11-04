import React from "react";
import clsx from "clsx";
import { LuArrowLeft, LuFileSearch, LuSearchX, LuX } from "react-icons/lu";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import Button from "@/shared/components/controls/toggle/button/Button";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import TablePagination from "@/shared/components/navigation/pagination/TablePagination";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { formatBytes } from "@/features/admin/helpers/formatOps";
import type { StorageFileItem, StorageListItem } from "@/features/admin/types/adminOperations.types";
import { useStorageBrowser } from "../hooks/useStorageBrowser";
import { BROWSE_PAGE_SIZE, STORAGE_ROOT } from "../helpers/fileDisplay";
import BrowserToolbar from "./browser/BrowserToolbar";
import FileDetails from "./browser/FileDetails";
import FolderCards from "./browser/FolderCards";
import FileActionsMenu from "./overview/FileActionsMenu";
import FileCollection from "./overview/FileCollection";
import FileSelectionBar from "./overview/FileSelectionBar";
import styles from "./FilesBrowserTab.module.scss";

interface FilesBrowserTabProps {
  prefix: string;
  onPrefixChange: (prefix: string) => void;
  onOpenFile: (file: StorageFileItem) => void;
  onDownloadFiles: (files: StorageFileItem[]) => void;
  onDeleteFiles: (files: StorageFileItem[], opts?: { onDone?: () => void }) => void;
}

// Navegar pelas pastas do bucket: subpastas, arquivos da pasta aberta (grade/lista) e painel de detalhes do arquivo escolhido.
const FilesBrowserTab: React.FC<FilesBrowserTabProps> = ({ prefix, onPrefixChange, onOpenFile, onDownloadFiles, onDeleteFiles }) => {
  const { isLaptopDown } = useResponsive();
  const browser = useStorageBrowser(prefix);
  const { data, isLoading, isError, isFetching } = browser.query;
  const { activeFile, setActiveKey } = browser;

  const goTo = (next: string) => {
    browser.resetFolder();
    onPrefixChange(next);
  };

  const handleDelete = (files: StorageFileItem[]) =>
    onDeleteFiles(files, {
      onDone: () => {
        browser.clearSelection();
        setActiveKey(undefined);
      },
    });

  const renderActions = (file: StorageListItem) => <FileActionsMenu file={file} onOpen={onOpenFile} onDownload={onDownloadFiles} onDelete={handleDelete} />;

  const hasFolders = (data?.folders.length ?? 0) > 0;
  const hasFiles = browser.items.length > 0;
  const details = activeFile && <FileDetails file={activeFile} onOpen={onOpenFile} onDelete={handleDelete} />;

  return (
    <div className={clsx(styles.layout, !isLaptopDown && styles.withPanel)}>
      <div className={styles.main}>
        <BrowserToolbar
          prefix={prefix}
          onNavigate={goTo}
          search={browser.search}
          onSearchChange={browser.setSearch}
          kind={browser.kind}
          onKindChange={browser.setKind}
          sort={browser.sort}
          onSortChange={browser.setSort}
          view={browser.view}
          onViewChange={browser.setView}
        />

        {isError && <div className={styles.notice}>Não foi possível listar esta pasta.</div>}
        {isLoading && <span className={styles.muted}>Carregando…</span>}

        {data && hasFolders && <FolderCards folders={data.folders} onOpen={goTo} />}

        {data && hasFiles && (
          <section className={styles.card}>
            <span className={styles.muted}>
              {data.total} arquivo(s) · {formatBytes(data.totalBytes)}
            </span>
            <FileSelectionBar files={browser.selectedFiles} onDownload={onDownloadFiles} onDelete={handleDelete} />
            <FileCollection
              files={browser.items}
              view={browser.view}
              selected={browser.selected}
              allSelected={browser.allSelected}
              onToggle={browser.toggle}
              onTogglePage={browser.togglePage}
              renderActions={renderActions}
              isBusy={isFetching}
              activeKey={activeFile?.key}
              onActivate={(file) => setActiveKey(file.key)}
            />
            {data.totalPages > 1 && (
              <TablePagination currentPage={data.page} totalPages={data.totalPages} totalItems={data.total} pageSize={BROWSE_PAGE_SIZE} onPageChange={browser.setPage} disabled={isFetching} />
            )}
          </section>
        )}

        {data && !hasFiles && hasFolders && !browser.hasFilters && <span className={styles.muted}>Não há arquivos diretamente nesta pasta.</span>}

        {data && !hasFiles && !hasFolders && browser.hasFilters && (
          <div className={styles.card}>
            <EmptyStateFallback icon={<LuSearchX />} size="small" title="Nada encontrado" description="Nenhum arquivo ou pasta corresponde à busca ou ao filtro." />
            <Button variant="outline" scheme="neutral" size="md" radius="rounded" leftIcon={LuX} onClick={browser.clearFilters}>
              Limpar filtros
            </Button>
          </div>
        )}

        {data && !hasFiles && !hasFolders && !browser.hasFilters && (
          <div className={clsx(styles.card, styles.empty)}>
            <img src={images.admin_images.files_browse_empty_illustration} alt="" aria-hidden className={styles.emptyArt} />
            <h3 className={styles.emptyTitle}>Esta pasta está vazia</h3>
            <p className={styles.emptyText}>Não há arquivos nesta pasta no momento.</p>
            {prefix !== STORAGE_ROOT && (
              <Button variant="ghost" scheme="admin" size="md" radius="rounded" leftIcon={LuArrowLeft} onClick={() => goTo(STORAGE_ROOT)}>
                Voltar para Início
              </Button>
            )}
          </div>
        )}
      </div>

      {isLaptopDown ? (
        <DefaultBottomSheet open={Boolean(activeFile)} onClose={() => setActiveKey(undefined)} title="Detalhes do arquivo" ariaLabel="Detalhes do arquivo">
          {details}
        </DefaultBottomSheet>
      ) : (
        <aside className={styles.side} aria-label="Detalhes do arquivo">
          <div className={styles.card}>
            <div className={styles.sideHeader}>
              <h2 className={styles.sideTitle}>Detalhes do arquivo</h2>
              {activeFile && (
                <button type="button" className={styles.close} onClick={() => setActiveKey(undefined)} aria-label="Fechar detalhes">
                  <LuX size={18} />
                </button>
              )}
            </div>
            {details ?? (
              <div className={styles.hint}>
                <LuFileSearch size={28} aria-hidden />
                <span>Escolha um arquivo para ver tamanho, data de envio e onde ele é usado.</span>
              </div>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};

export default FilesBrowserTab;
