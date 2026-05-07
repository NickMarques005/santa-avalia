import React, { useMemo } from "react";
import styles from "./SelectEventForTasksCard.module.scss";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox";
import { SelectEventForTasksCardProps } from "./types";
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { LuCalendar } from "react-icons/lu";

const formatSelectedLabel = (selected: string[], events: AcademicEvent[]) => {
  if (!selected || selected.length === 0) return "Todos os eventos";
  const labels = selected.map(
    (id) => events.find((e) => e.id === id)?.name ?? id,
  );
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} e ${labels[1]}`;
  // more than 2
  const remaining = labels.length - 2;
  return `${labels[0]}, ${labels[1]} e +${remaining} eventos`;
};

const SelectEventForTasksCard: React.FC<SelectEventForTasksCardProps> = ({
  events,
  selectedEventIds,
  onChangeSelected,
  totalTasks,
  doneTasks,
}) => {
  const options = useMemo(
    () =>
      events.map((ev) => ({
        value: ev.id,
        label: ev.name,
        status: ev.isPublished ? "Publicado" : "Rascunho",
      })),
    [events],
  );
  const title = formatSelectedLabel(selectedEventIds, events);
  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <div className={styles.iconBox} aria-hidden>
          <LuCalendar size={24} color={"#938d8dff"} />
        </div>

        <div className={styles.content}>
          <div className={styles.titleRow}>
            <div className={styles.title}>{title}</div>
            <div className={styles.summary}>
              <span className={styles.total}>{totalTasks}</span>
              <span className={styles.sep}> tarefas · </span>
              <span className={styles.done}>{doneTasks} concluídas</span>
            </div>
          </div>

          <div className={styles.controlsRow}>
            <ComboBox
              options={options}
              placeholder="Selecionar eventos..."
              onChange={(vals: string[]) => onChangeSelected(vals)}
              initialSelected={selectedEventIds}
              allowMultiple={true}
              dropdownMaxHeight={280}
              style={{
                minWidth: 380,
                minHeight: "42px",
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.right}></div>
    </div>
  );
};

export default SelectEventForTasksCard;
