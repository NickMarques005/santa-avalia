import { UnderlineFilterGroup } from '@/shared/components/filter/UnderlineFilterGroup';
import { importantNoticeFilterOptions } from '@/shared/constants/options/filter/desktop/ImportantNoticeFilter.options';
import { ImportantNoticeFiltersProps } from './types';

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
