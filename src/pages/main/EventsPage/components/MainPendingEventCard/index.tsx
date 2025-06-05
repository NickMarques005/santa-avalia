import { formatHourFromISOString, formatMonthDayFromISOString, formatWeekDayFromISOString } from '@/utils/date/formatDate';
import styles from './mainPendingEventCard.module.css';
import { BaseIcon } from '@/shared-components/icon/BaseIcon';

type MainPendingEventCardProps = {
    title: string;
    date?: string;
    description?: string;
    location?: string;
};

const MainPendingEventCard = ({
    title,
    date,
    description,
    location
}: MainPendingEventCardProps) => {
    return (
        <div className={styles.card}>
            <div className={styles.dateContainer}>
                {
                    date &&
                    <>
                        <h2 className={styles.date}>{formatMonthDayFromISOString(date)}</h2>
                        <span className={styles.weekday}>{formatWeekDayFromISOString(date)}</span>
                    </>
                }
            </div>
            <div className={styles.content}>
                <div className={styles.infoEvent}>
                    <h3 className={styles.title}>{title}</h3>
                    <div className={styles.subInfo}>
                        <p className={styles.description}>{description}</p>
                        {(location || date) && (
                            <div className={styles.metaInfo}>
                                {
                                    date &&
                                    <div className={styles.infoRow}>
                                        <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
                                        <span className={styles.infoText}>
                                            {formatHourFromISOString(date)}
                                        </span>
                                    </div>}

                                <div className={styles.infoRow}>
                                    <BaseIcon name="FaLocationDot" size={16} color="#939393" />
                                    <span className={styles.infoText}>{location || "Escolha um local"}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className={styles.actions}>
                    <button className={styles.viewButton}>Visualizar Evento</button>
                </div>
            </div>
        </div>
    );
};

export default MainPendingEventCard;
