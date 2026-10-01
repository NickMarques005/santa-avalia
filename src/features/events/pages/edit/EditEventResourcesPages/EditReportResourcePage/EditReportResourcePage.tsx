import React, { useCallback, useEffect, useMemo, useState } from "react";
import styles from "../EditResourcePage.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import BaseList from "@/shared/components/display/list/BaseList";
import CompactHorizontalReportCard from "@/features/reports/components/_cards/CompactHorizontalReportCard";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import Button from "@/shared/components/controls/toggle/button/Button";
import ResourceToolbar from "@/features/events/components/shared/ResourceToolbar";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import useListReports from "@/features/reports/services/useListReports.api";
import useReportActions, { canDownloadReport } from "@/features/reports/hooks/useReportActions";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import type { ReportItem, ReportType } from "@/features/reports/types/report.types";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import { FaChartSimple } from "react-icons/fa6";
import { LuInfo } from "react-icons/lu";

type ReportTypeFilter = "all" | ReportType;

const PAGE_SIZE = 10;

const typeOptions: SelectDropdownOption<ReportTypeFilter>[] = [
  { value: "all", label: "Todos os tipos" },
  ...(Object.keys(TYPE_CONFIG) as ReportType[]).map((type) => ({ value: type, label: TYPE_CONFIG[type].label })),
];

// Relatórios gerados para ESTE evento (`GET /reports?eventId=`): busca, tipo e paginação resolvidos no backend.
// Baixar e excluir reaproveitam as ações da biblioteca (useReportActions); compartilhar fica no detalhe do relatório.
// Gerar/agendar não mora aqui de propósito — a geração manual nasce na página de pós-evento (RDN Relatórios §5.2);
// aqui o organizador acompanha e gerencia o que já existe. O feed de atividades aponta para esta tela (`?reportId=`).
const EditReportResourcePage: React.FC = () => {
  const { isTabletSmallDown } = useResponsive();
  const { currentEvent } = useCurrentEditEvent();
  const eventId = currentEvent?.event?.id;
  const { navigateTo } = useNavigationHelper();

  const { search, onSearchChange, debouncedSearch } = useSearchInput();
  const [typeFilter, setTypeFilter] = useState<ReportTypeFilter>("all");
  const [page, setPage] = useState(1);
  const searchTerm = debouncedSearch.trim();

  // Qualquer mudança de filtro volta pra primeira página — senão sobra uma página que deixou de existir.
  useEffect(() => {
    setPage(1);
  }, [typeFilter, searchTerm]);

  const { data, isLoading, isError, isFetching, refetch } = useListReports({
    eventId,
    page,
    limit: PAGE_SIZE,
    type: typeFilter === "all" ? undefined : typeFilter,
    search: searchTerm || undefined,
    sort: "date_desc",
    enabled: !!eventId,
  });

  const { handleDownload, handleDelete, confirmationProps } = useReportActions();

  const openReport = useCallback(
    (report: ReportItem) => navigateTo(`${CompleteDesktopPaths.LIBRARY_REPORTS}/${report.id}`),
    [navigateTo],
  );

  const reports = useMemo(() => data?.data ?? [], [data?.data]);
  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.limit)) : 1;
  const hasFilters = searchTerm !== "" || typeFilter !== "all";
  const groupDescription =
    "Acompanhe os relatórios gerados para este evento: abra, baixe ou exclua. A geração fica na página do evento encerrado.";

  const typeDropdown = (
    <SelectDropdown<ReportTypeFilter>
      options={typeOptions}
      selected={typeFilter}
      onChange={setTypeFilter}
      placeholder="Tipo"
      toggleDropdownStyle={{ height: "40px", padding: "6px 10px" }}
    />
  );

  const emptyComponent = isError ? (
    <EmptyStateFallback
      icon="⚠️"
      title="Não foi possível carregar os relatórios."
      description="Verifique sua conexão e tente de novo."
      size="medium"
      variant="boxed"
      cta={
        <Button scheme="primary" variant="outline" loading={isFetching} onClick={() => refetch()}>
          Tentar novamente
        </Button>
      }
    />
  ) : (
    <EmptyStateFallback
      icon="📊"
      title={hasFilters ? "Nenhum relatório encontrado" : "Nenhum relatório gerado"}
      description={
        hasFilters ? "Tente ajustar seus filtros de busca." : "Este evento ainda não possui relatórios gerados."
      }
      size="medium"
      variant="boxed"
    />
  );

  return (
    <div className={styles.pageContainer}>
      <ContentGroup
        title="Relatórios"
        description={!isTabletSmallDown ? groupDescription : undefined}
        groupIcon={<FaChartSimple color="currentColor" />}
        groupIconSize={20}
        hasDivider={false}
        titleContent={
          isTabletSmallDown && (
            <InfoMessageBalloon
              message={groupDescription}
              icon={LuInfo}
              buttonSize={32}
              placement="bottom-start"
              maxWidth={380}
              variant="light"
              ariaLabel="Informações sobre relatórios"
            />
          )
        }
      >
        <div className={styles.contentWrapper}>
          <ResourceToolbar
            searchValue={search}
            onSearchChange={onSearchChange}
            searchPlaceholder="Buscar relatórios..."
            enableResponsiveControls
            leftControls={isTabletSmallDown && typeDropdown}
            bottomControls={!isTabletSmallDown && typeDropdown}
          />

          <BaseList
            items={reports}
            renderItem={(report) => (
              <CompactHorizontalReportCard
                report={report}
                onClick={() => openReport(report)}
                onView={() => openReport(report)}
                onDownload={canDownloadReport(report) ? () => handleDownload(report) : undefined}
                onDelete={() => handleDelete(report)}
              />
            )}
            isEmpty={!isLoading && reports.length === 0}
            initialLoading={isLoading}
            gap={8}
            usePagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
            cardClassName={styles.listCard}
            emptyWrapperClassName={styles.customEmptyWrapper}
            emptyComponent={emptyComponent}
          />
        </div>
      </ContentGroup>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </div>
  );
};

export default EditReportResourcePage;
