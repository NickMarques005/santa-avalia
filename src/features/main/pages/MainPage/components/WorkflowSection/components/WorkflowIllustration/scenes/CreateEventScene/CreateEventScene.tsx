import { CSSProperties } from "react";
import {
  LuCalendar,
  LuChevronLeft,
  LuChevronRight,
  LuFolder,
  LuImage,
  LuInfo,
  LuSparkles,
  LuUsers,
  LuX,
} from "react-icons/lu";
import styles from "./CreateEventScene.module.scss";
import WorkflowPanel from "../../components/WorkflowPanel";
import WorkflowOverlay from "../../components/WorkflowOverlay";
import { CREATE_EVENT_MOCK } from "../../../../constants/workflowIllustrationMocks";

const { title, tabs, activeTab, name, date, calendar } = CREATE_EVENT_MOCK;

const TAB_ICONS = [LuInfo, LuFolder, LuUsers];
const DAYS = Array.from({ length: calendar.daysInMonth }, (_, index) => index + 1);

// Ondas da capa, do fundo (mais escuro, em cima à esquerda) para a frente
const COVER_WAVES = [
  { d: "M150 0 C130 70 60 120 0 150 V286 H457 V0 Z", fill: "#b8183a" },
  { d: "M270 0 C250 110 120 170 0 236 V286 H457 V0 Z", fill: "#cc2443" },
  { d: "M365 0 C335 120 225 190 130 286 H457 V0 Z", fill: "#df3954" },
  { d: "M457 70 C400 135 335 210 305 286 H457 Z", fill: "#f05467" },
  { d: "M457 175 C425 210 400 250 388 286 H457 Z", fill: "#fb6d77" },
];

// 01 · Criar evento: formulário do evento com o nome sendo digitado e o
// calendário da data aberto por cima do painel
const CreateEventScene = () => (
  <>
    <WorkflowPanel className={styles.panel}>
      <div className={styles.header}>
        <LuSparkles className={styles.headerIcon} />
        <span className={styles.title}>{title}</span>
      </div>
      <span className={styles.close}>
        <LuX />
      </span>

      <div className={styles.tabs}>
        {tabs.map((tab, index) => {
          const Icon = TAB_ICONS[index];
          return (
            <span key={tab} className={`${styles.tab} ${tab === activeTab ? styles.tabActive : ""}`}>
              <Icon />
              {tab}
            </span>
          );
        })}
      </div>

      <div className={styles.cover}>
        <svg className={styles.coverWaves} viewBox="0 0 457 286" preserveAspectRatio="none">
          {COVER_WAVES.map((wave) => (
            <path key={wave.fill} d={wave.d} fill={wave.fill} />
          ))}
        </svg>
        <span className={styles.coverChip}>
          <LuImage />
          Capa
        </span>
      </div>

      <span className={`${styles.label} ${styles.nameLabel}`}>Nome</span>
      <span className={`${styles.input} ${styles.nameInput}`}>
        {name}
        <i className={styles.caret} />
      </span>

      <span className={`${styles.label} ${styles.dateLabel}`}>Data</span>
      <span className={`${styles.input} ${styles.dateInput}`}>
        {date}
        <LuCalendar className={styles.inputIcon} />
      </span>
    </WorkflowPanel>

    <WorkflowOverlay className={styles.datePicker}>
      <div className={styles.pickerHeader}>
        <LuChevronLeft />
        <span className={styles.month}>{calendar.month}</span>
        <LuChevronRight />
      </div>
      <div className={styles.days}>
        {calendar.weekDays.map((weekDay, index) => (
          <span key={index} className={styles.weekDay}>
            {weekDay}
          </span>
        ))}
        {DAYS.map((day) => (
          <span
            key={day}
            className={`${styles.day} ${day === calendar.selectedDay ? styles.daySelected : ""}`}
            // O dia 1 começa na coluna do dia da semana; os outros seguem
            style={day === 1 ? ({ gridColumnStart: calendar.firstWeekDay + 1 } as CSSProperties) : undefined}
          >
            {day}
          </span>
        ))}
      </div>
    </WorkflowOverlay>
  </>
);

export default CreateEventScene;
