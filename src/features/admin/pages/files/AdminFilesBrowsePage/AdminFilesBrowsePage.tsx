import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { useStorageFileActions } from "@/features/admin/hooks/useStorageFileActions";
import clsx from "clsx";
import { LuArrowLeft, LuFolderOpen, LuSearchX, LuX } from "react-icons/lu";
import LoadingState from "@/shared/components/feedback/loader/LoadingState";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import Button from "@/shared/components/controls/toggle/button/Button";
import DashboardCardSection from "@/shared/components/layout/dashboard/DashboardCardSection";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import CloseButton from "@/shared/components/controls/toggle/button/CloseButton";
import DefaultBottomSheet from "@/shared/components/overlay/bottom-sheet/DefaultBottomSheet";
import TablePagination from "@/shared/components/navigation/pagination/TablePagination";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { formatBytes } from "@/features/admin/helpers/formatOps";
import type {
  StorageFileItem,
  StorageListItem,
} from "@/features/admin/types/adminOperations.types";
import { useStorageBrowser } from "./hooks/useStorageBrowser";
import { BROWSE_PAGE_SIZE, STORAGE_ROOT, filesBrowsePath } from "@/features/admin/helpers/fileDisplay";
import BrowserToolbar from "./components/BrowserToolbar/BrowserToolbar";
import FileDetails, { FileDetailsActions } from "./components/FileDetails/FileDetails";
import FolderCards from "./components/FolderCards/FolderCards";
import FileActionsMenu from "@/features/admin/components/_storage/FileActionsMenu/FileActionsMenu";
import FileCollection from "@/features/admin/components/_storage/FileCollection/FileCollection";
import FileSelectionBar from "@/features/admin/components/_storage/FileSelectionBar/FileSelectionBar";
import styles from "./AdminFilesBrowsePage.module.scss";


// Navegar pelas pastas do bucket: subpastas, arquivos da pasta aberta (grade/lista) e painel de detalhes do arquivo escolhido.
const AdminFilesBrowsePage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const prefix = searchParams.get("pasta") ?? STORAGE_ROOT;
  const onPrefixChange = (folder: string) => navigate(filesBrowsePath(folder));
  const {
    openFile: onOpenFile,
    downloadFiles: onDownloadFiles,
    deleteFiles: onDeleteFiles,
    confirmationProps,
  } = useStorageFileActions();

  const { isLaptopDown, isMobileLargeDown } = useResponsive();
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

  const renderActions = (file: StorageListItem) => (
    <FileActionsMenu
      file={file}
      onOpen={onOpenFile}
      onDownload={onDownloadFiles}
      onDelete={handleDelete}
    />
  );

  const hasFolders = (data?.folders.length ?? 0) > 0;
  const hasFiles = browser.items.length > 0;
  const closeDetails = () => setActiveKey(undefined);

  // Mesma estrutura no painel flutuante e no bottom sheet: só o conteúdo rola, as ações ficam fixas no rodapé.
  const overlayDetails = activeFile && (
    <>
      <FloatingPanelHeader
        title="Detalhes do arquivo"
        titleId="file-details-title"
        onClose={closeDetails}
      />
      <FloatingPanelContent>
        <FileDetails file={activeFile} />
      </FloatingPanelContent>
      <FloatingPanelFooter>
        <FileDetailsActions
          file={activeFile}
          onOpen={onOpenFile}
          onDelete={handleDelete}
        />
      </FloatingPanelFooter>
    </>
  );

  return (
    <>
    <div className={clsx(styles.layout, !isLaptopDown && styles.withPanel)}>
      <div className={styles.main}>
        <BrowserToolbar
          prefix={prefix}
          pathLabels={data?.pathLabels}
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

        {isError && (
          <div className={styles.notice}>
            Não foi possível listar esta pasta.
          </div>
        )}
        {isLoading && (
          <div className={styles.card}>
            <LoadingState
              icon={<LuFolderOpen />}
              title="Abrindo a pasta"
              description="Listando as subpastas e os arquivos guardados aqui."
            />
          </div>
        )}

        {data && hasFolders && (
          <FolderCards folders={data.folders} onOpen={goTo} />
        )}

        {data && hasFiles && (
          <section className={styles.card}>
            <span className={styles.muted}>
              {data.total} arquivo(s) · {formatBytes(data.totalBytes)}
            </span>
            <FileSelectionBar
              files={browser.selectedFiles}
              onDownload={onDownloadFiles}
              onDelete={handleDelete}
            />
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
              <TablePagination
                currentPage={data.page}
                totalPages={data.totalPages}
                totalItems={data.total}
                pageSize={BROWSE_PAGE_SIZE}
                onPageChange={browser.setPage}
                disabled={isFetching}
              />
            )}
          </section>
        )}

        {data && !hasFiles && hasFolders && !browser.hasFilters && (
          <span className={styles.muted}>
            Não há arquivos diretamente nesta pasta.
          </span>
        )}

        {data && !hasFiles && !hasFolders && browser.hasFilters && (
          <div className={styles.card}>
            <EmptyStateFallback
              icon={<LuSearchX />}
              size="small"
              title="Nada encontrado"
              description="Nenhum arquivo ou pasta corresponde à busca ou ao filtro."
              cta={
                <Button
                  variant="outline"
                  scheme="neutral"
                  size="md"
                  radius="rounded"
                  leftIcon={LuX}
                  onClick={browser.clearFilters}
                >
                  Limpar filtros
                </Button>
              }
            />
          </div>
        )}

        {data && !hasFiles && !hasFolders && !browser.hasFilters && (
          <div className={styles.card}>
            <EmptyStateFallback
              illustrationSrc={
                images.admin_images.files_browse_empty_illustration
              }
              illustrationAlt=""
              showCircularBackground={false}
              size="medium"
              title="Esta pasta está vazia"
              description="Não há arquivos nesta pasta no momento."
              cta={
                prefix !== STORAGE_ROOT ? (
                  <Button
                    variant="ghost"
                    scheme="admin"
                    size="md"
                    radius="rounded"
                    leftIcon={LuArrowLeft}
                    onClick={() => goTo(STORAGE_ROOT)}
                  >
                    Voltar para Início
                  </Button>
                ) : undefined
              }
            />
          </div>
        )}
      </div>

      {/* Detalhes: coluna fixa no desktop, painel flutuante até o tablet e bottom sheet no celular. */}
      {isMobileLargeDown ? (
        <DefaultBottomSheet
          open={Boolean(activeFile)}
          onClose={closeDetails}
          ariaLabel="Detalhes do arquivo"
          contentClassName={styles.sheetContent}
        >
          {overlayDetails}
        </DefaultBottomSheet>
      ) : isLaptopDown ? (
        <BaseFloatingPanel
          isOpen={Boolean(activeFile)}
          onClose={closeDetails}
          size="xs"
          ariaLabelledBy="file-details-title"
        >
          {overlayDetails}
        </BaseFloatingPanel>
      ) : (
        <aside className={styles.side} aria-label="Detalhes do arquivo">
          <DashboardCardSection
            header={{
              title: "Detalhes do arquivo",
              actionSlot: activeFile && (
                <CloseButton
                  variant="ghost"
                  size="sm"
                  onClick={closeDetails}
                  ariaLabel="Fechar detalhes"
                />
              ),
            }}
          >
            {activeFile ? (
              <>
                <FileDetails file={activeFile} />
                <FileDetailsActions
                  file={activeFile}
                  onOpen={onOpenFile}
                  onDelete={handleDelete}
                />
              </>
            ) : (
              <div className={styles.hint}>
                <EmptyStateFallback
                  illustrationSrc={
                    images.state_images.illustrations.large_no_archive
                  }
                  illustrationAlt=""
                  showCircularBackground={false}
                  size="medium"
                  title="Nenhum arquivo selecionado"
                  description="Escolha um arquivo para ver tamanho, formato, data de envio e em quantos lugares ele é usado."
                />
              </div>
            )}
          </DashboardCardSection>
        </aside>
      )}
    </div>
    <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

export default AdminFilesBrowsePage;
