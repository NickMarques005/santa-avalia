import React, { useState, useMemo } from "react";
import styles from "../EditResourcePage.module.scss";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import BaseList from "@/shared/components/display/list/BaseList";
import CompactHorizontalReportCard from "@/shared/components/display/card/report/CompactHorizontalReportCard";
import { mockReports } from "@/shared/mocks/reportMockData";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import {
  reportFormatDropdownOptions,
  ReportFormatDropdownOption,
} from "@/shared/constants/options/dropdown/report/reportFormatDropdown.options";
import {
  reportResourceActionDropdownOptions,
  ReportResourceActionType,
} from "@/shared/constants/options/dropdown/report/reportResourceActionDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import ResourceToolbar from "@/features/events/components/shared/ResourceToolbar";
import { FaChartSimple } from "react-icons/fa6";
import { LuInfo } from "react-icons/lu";

const EditReportResourcePage: React.FC = () => {
  const { isTabletSmallDown } = useResponsive();

  const [searchQuery, setSearchQuery] = useState("");
  const [formatFilter, setFormatFilter] =
    useState<ReportFormatDropdownOption>("all");

  const filteredReports = useMemo(() => {
    let filtered = mockReports;
    if (formatFilter !== "all") {
      filtered = filtered.filter((report) => report.format === formatFilter);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (report) =>
          report.title.toLowerCase().includes(query) ||
          report.description?.toLowerCase().includes(query),
      );
    }
    return filtered;
  }, [searchQuery, formatFilter]);

  const handleView = (id: string) => {
    console.log("Visualizar relatório:", id);
  };

  const handleDownload = (id: string) => {
    console.log("Baixar relatório:", id);
  };

  const handleEdit = (id: string) => {
    console.log("Editar relatório:", id);
  };

  const handleDelete = (id: string) => {
    console.log("Excluir relatório:", id);
  };

  const handleAction = (action: ReportResourceActionType) => {
    console.log("Ação do recurso:", action);
  };
  const hasFilters = searchQuery || formatFilter !== "all";
  const groupDescription =
    "Gerencie os relatórios gerados para este evento. Visualize métricas, versões e execute relatórios quando necessário.";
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
              icon={<LuInfo color="currentColor" />}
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
            searchValue={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Buscar relatórios..."
            enableResponsiveControls
            rightControls={
              <ActionDropdown<ReportResourceActionType>
                actions={reportResourceActionDropdownOptions}
                onSelect={handleAction}
                variant="toggle-icon-light"
                ariaLabel="Mais ações"
                iconSize={20}
              />
            }
            leftControls={
              isTabletSmallDown && (
                <SelectDropdown<ReportFormatDropdownOption>
                  options={reportFormatDropdownOptions}
                  selected={formatFilter}
                  onChange={setFormatFilter}
                  placeholder="Formato"
                  toggleDropdownStyle={{
                    height: "40px",
                    padding: "6px 10px",
                  }}
                />
              )
            }
            bottomControls={
              !isTabletSmallDown && (
                <SelectDropdown<ReportFormatDropdownOption>
                  options={reportFormatDropdownOptions}
                  selected={formatFilter}
                  onChange={setFormatFilter}
                  placeholder="Formato"
                  toggleDropdownStyle={{
                    height: "40px",
                    padding: "6px 10px",
                  }}
                />
              )
            }
          />

          <BaseList
            items={filteredReports}
            renderItem={(report) => (
              <CompactHorizontalReportCard
                report={report}
                onClick={() => handleView(report.id)}
                onView={() => handleView(report.id)}
                onDownload={() => handleDownload(report.id)}
                onEdit={() => handleEdit(report.id)}
                onDelete={() => handleDelete(report.id)}
              />
            )}
            gap={8}
            cardClassName={styles.listCard}
            emptyWrapperClassName={styles.customEmptyWrapper}
            emptyComponent={
              <EmptyStateFallback
                icon={"📊"}
                title={
                  hasFilters
                    ? "Nenhum relatório encontrado"
                    : "Nenhum relatório cadastrado"
                }
                description={
                  hasFilters
                    ? "Tente ajustar seus filtros de busca."
                    : "Este evento ainda não possui relatórios configurados."
                }
                size="medium"
                variant={"boxed"}
              />
            }
          />
        </div>
      </ContentGroup>
    </div>
  );
};

export default EditReportResourcePage;
