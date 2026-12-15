import { ReactNode } from "react";
import { LuBan, LuClock, LuEllipsis, LuRefreshCw } from "react-icons/lu";
import styles from "./IncidentsScene.module.scss";
import { INCIDENTS_MOCK } from "../../../../constants/eventDayIllustrationMocks";
import InitialsAvatar from "../../../../../InitialsAvatar";

const { live, session, overdue, absent, menu } = INCIDENTS_MOCK;

const MenuItem = ({ icon, label }: { icon: ReactNode; label: string }) => (
  <>
    {icon}
    <span>{label}</span>
  </>
);

// Imprevistos no live: a avaliação estoura o tempo, o menu da linha abre,
// "Prorrogar +10 min" recebe hover e o status vira "Prorrogado". Em loop
const IncidentsScene = () => (
  <div className={styles.panel}>
    <span className={styles.liveDot} />
    <span className={styles.livePill}>{live}</span>
    <span className={styles.session}>{session}</span>

    <div className={`${styles.row} ${styles.first}`}>
      <span className={`${styles.tint} ${styles.overdueTint}`} />
      <span className={`${styles.tint} ${styles.extendedTint}`} />
      <InitialsAvatar
        name={overdue.evaluator}
        color={overdue.avatarColor}
        size={48}
        className={styles.avatar}
      />
      <span className={styles.project}>{overdue.project}</span>
      <span className={`${styles.status} ${styles.overdue}`}>{overdue.status.before}</span>
      <span className={`${styles.status} ${styles.extended}`}>{overdue.status.after}</span>
      <span className={styles.more}>
        <LuEllipsis />
      </span>
    </div>

    <div className={`${styles.row} ${styles.second}`}>
      <InitialsAvatar
        name={absent.evaluator}
        color={absent.avatarColor}
        size={48}
        className={styles.avatar}
      />
      <span className={styles.project}>{absent.project}</span>
      <span className={`${styles.status} ${styles.absent}`}>{absent.status}</span>
    </div>

    <div className={styles.menu}>
      {/* O item com hover é uma camada por cima do item comum */}
      <span className={`${styles.item} ${styles.extend}`}>
        <MenuItem icon={<LuClock />} label={menu.extend} />
        <span className={`${styles.item} ${styles.hovered}`}>
          <MenuItem icon={<LuClock />} label={menu.extend} />
        </span>
      </span>
      <span className={`${styles.item} ${styles.reopen}`}>
        <MenuItem icon={<LuRefreshCw />} label={menu.reopen} />
      </span>
      <span className={`${styles.item} ${styles.noShow}`}>
        <MenuItem icon={<LuBan />} label={menu.noShow} />
      </span>
    </div>
  </div>
);

export default IncidentsScene;
