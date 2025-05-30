import { UnderlineFilterGroup } from "@/shared-components/filter/UnderlineFilterGroup";
import { FilterOption } from "@/types/components/FilterTypes";
import { importantNoticeFilterOptions } from "@/constants/options/filter/desktop/ImportantNoticeFilterOptions";
import { ImportantNoticeFilterValue } from "../../layout";

interface ImportantNoticeFiltersProps {
    selected: ImportantNoticeFilterValue;
    onChange: (value: ImportantNoticeFilterValue) => void;
}

const ImportantNoticeFilters = ({ selected, onChange }: ImportantNoticeFiltersProps) => {
    return (
        <UnderlineFilterGroup
            options={importantNoticeFilterOptions}
            onChange={onChange}
            selected={selected}
        />
    );
};

export default ImportantNoticeFilters;
