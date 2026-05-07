import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import { ComboBoxOption } from "@/shared/types/components/dropdown.types";
import { EventFilterComboBoxProps } from "./types";
import styles from "./EventFilterComboBox.module.scss";

const EventFilterComboBox: React.FC<EventFilterComboBoxProps> = ({
  events,
  selectedEventIds,
  onChange,
  style,
}) => {
  const options: ComboBoxOption[] = events.map((event) => ({
    label: event.name,
    value: event.id,
  }));

  return (
    <div className={styles.eventFilterWrapper}>
      <ComboBox
        options={options}
        placeholder="Filtrar por evento"
        initialSelected={selectedEventIds}
        allowMultiple
        onSearch={() => {}}
        onChange={onChange}
        style={style}
      />
    </div>
  );
};

export default EventFilterComboBox;
