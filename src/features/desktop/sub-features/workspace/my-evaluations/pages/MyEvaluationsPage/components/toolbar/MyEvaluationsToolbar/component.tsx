import SearchButtonInputField from "@/shared/components/input/SearchButtonInputField";
import styles from "./MyEvaluationsToolbar.module.scss";
import { MyEvaluationsToolbarProps } from "./types";
import SimpleExportEvaluationButton from "./components/SimpleExportEvaluationButton";
import PeriodFilterDropdown from "./components/PeriodFilterDropdown";
import { PeriodFilterValue } from "@/shared/constants/options/filter/evaluation/EvaluationPeriodFilter.options";
import { useState } from "react";
import { useMyEvents } from "@/app/contexts/global/app/event/MyEventsContext";
import EventFilterComboBox from "./components/EventFilterComboBox";
import EvaluationSortDropdown from "./components/EvaluationSortDropdown/component";
import SimpleReportBuilderButton from "./components/SimpleReportBuilderButton";
import StatsViewerButton from "./components/StatsViewerButton";
import { useSimpleBuildReportForEvaluations } from "../../../hooks/useSimpleBuildReportForEvaluations";
import { useEvaluationStatsViewer } from "../../../hooks/useEvaluationStatsViewer";
import { useSimpleExportEvaluation } from "../../../hooks/useSimpleExportEvaluations";
import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import EvaluationStatusDropdown from "./components/EvaluationStatusDropdown";
import { EvaluationStatusDropdownOption } from "./components/EvaluationStatusDropdown/types";
import { GlobalSorterValue } from "@/shared/constants/controls/sorter/sorterMap";

const MyEvaluationsToolbar = ({
    search,
    onSearch,
    onSearchChange
}: MyEvaluationsToolbarProps) => {
    const { myEvents } = useMyEvents();
    const { handleToggleExport } = useSimpleExportEvaluation();
    const { handleOpenReportBuilder } = useSimpleBuildReportForEvaluations();
    const { handleOpenStatsViewer } = useEvaluationStatsViewer();
    const [selectedPeriod, setSelectedPeriod] = useState<PeriodFilterValue>("last_7_days");
    const [selectedEventIds, setSelectedEventIds] = useState<string[]>([]);
    const [selectedSort, setSelectedSort] = useState<GlobalSorterValue>("recent");
    const [selectedStatus, setSelectedStatus] = useState<EvaluationStatusDropdownOption>("all");

    return (
        <BaseToolbar>
            <ToolbarRow spacingContent>
                <div className={styles.searchWrapper}>
                    <SearchButtonInputField
                        placeholder={"Buscar avaliações..."}
                        onSearch={onSearch}
                        value={search}
                        onChange={onSearchChange}
                    />
                </div>
                <div className={styles.actionGroup}>
                    <SimpleReportBuilderButton handleOpenReportBuilder={handleOpenReportBuilder} />
                    <StatsViewerButton handleOpenStatsViewer={handleOpenStatsViewer} />
                    <SimpleExportEvaluationButton onClick={handleToggleExport} />
                </div>
            </ToolbarRow>
            <ToolbarRow>
                <EvaluationStatusDropdown
                    selected={selectedStatus}
                    onChange={setSelectedStatus}
                />
                <PeriodFilterDropdown
                    selectedPeriod={selectedPeriod}
                    onChange={setSelectedPeriod}
                />
                <EvaluationSortDropdown
                    selected={selectedSort}
                    onChange={setSelectedSort}
                />
                <EventFilterComboBox
                    events={myEvents}
                    selectedEventIds={selectedEventIds}
                    onChange={setSelectedEventIds}
                />
            </ToolbarRow>
        </BaseToolbar>
    );
};

export default MyEvaluationsToolbar;