import { CSSProperties } from "react";
import { LuCheck, LuFolder, LuLink } from "react-icons/lu";
import styles from "./GuestLinkScene.module.scss";
import { GUEST_LINK_MOCK } from "../../../../constants/eventDayIllustrationMocks";
import { QR_PATH, QR_SIZE } from "./qrPath";

const { tag, title, project, nameLabel, name, action, note, link } = GUEST_LINK_MOCK;

const letters = Array.from(name);

// Convite por link para a banca externa: o QR entra primeiro, o nome é
// digitado letra a letra e o botão pulsa uma vez no fim
const GuestLinkScene = () => (
  <>
    <span className={`${styles.sideButton} ${styles.mute}`} />
    <span className={`${styles.sideButton} ${styles.volumeUp}`} />
    <span className={`${styles.sideButton} ${styles.volumeDown}`} />
    <span className={`${styles.sideButton} ${styles.power}`} />

    <div className={styles.phone}>
      <div className={styles.bezel}>
        <div className={styles.screen}>
          <span className={styles.notch} />

          <span className={styles.tag}>{tag}</span>
          <span className={styles.title}>
            {title[0]}
            <br />
            {title[1]}
          </span>

          <div className={styles.project}>
            <LuFolder />
            <span>{project}</span>
          </div>

          <span className={styles.label}>{nameLabel}</span>
          <span className={styles.input}>
            {letters.map((letter, index) => (
              <span
                key={index}
                className={styles.letter}
                style={{ "--i": index } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>

          <span className={styles.action}>{action}</span>

          <span className={styles.note}>
            <span className={styles.check}>
              <LuCheck />
            </span>
            {note}
          </span>
        </div>
      </div>
    </div>

    <div className={styles.qrCard}>
      <svg className={styles.qr} viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} shapeRendering="crispEdges">
        <path d={QR_PATH} />
      </svg>
      <span className={styles.link}>
        <LuLink />
        {link}
      </span>
    </div>
  </>
);

export default GuestLinkScene;
