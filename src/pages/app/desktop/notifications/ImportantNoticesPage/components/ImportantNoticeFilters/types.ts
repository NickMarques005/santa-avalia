import { ImportantNoticeFilterValue } from '../../layout';

export interface ImportantNoticeFiltersProps {
  selected: ImportantNoticeFilterValue;
  onChange: (value: ImportantNoticeFilterValue) => void;
}
