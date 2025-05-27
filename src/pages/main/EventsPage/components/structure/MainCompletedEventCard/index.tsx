import { AcademicStructure } from '@/types/features/event/EventTypes';
import styles from './mainCompletedEventCard.module.css';
import {
    formatHourFromISOString,
    formatMonthShort,
    formatDay,
    formatYear,
    formatDateRange
} from '@/utils/date/formatDate';
import DefaultDivider from '@/shared-components/divider/DefaultDivider';
import { BaseIcon } from '@/shared-components/icon/BaseIcon';


interface MainCompletedEventCardProps {
    event: AcademicStructure;
}

const MainCompletedEventCard = ({ event }: MainCompletedEventCardProps) => {
    
    
    
    return (
        <div className={styles.card}>
            <div className={styles.dateContainer}>
                <div className={styles.dateYearBox}>
                    <span>{formatYear(event.startDate)}</span>
                </div>
                <p>{formatMonthShort(event.startDate)}</p>
                <DefaultDivider />
                <span>{formatDay(event.startDate)}</span>
            </div>

            <div className={styles.eventWrapper}>
                <div className={styles.imageWrapper}>
                    {event.image ? (
                        <img src={event.image} alt={event.name} />
                    ) : 
                    <div className={styles.eventIconContainer}>
                        <BaseIcon name={"FaCalendar"} size={60} color={"#bebcbc"} />
                    </div>}
                </div>

                <div className={styles.content}>
                    <div className={styles.eventInfoContainer}>
                        <h3 className={styles.title}>{event.name}</h3>
                        <p>{event.description}</p>
                    </div>

                    <div className={styles.metaInfoContainer}>
                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaClock" size={15} color={"#9d9b9b"}/>
                            <p className={styles.metaInfoText}>
                                {`${formatDateRange(event.startDate, event.endDate)}`}
                            </p>
                        </div>

                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaLocationDot" size={15} color={"#9d9b9b"} />
                            <p className={styles.metaInfoText}>
                                {`Ocorreu em: ${event.location}`}
                            </p>
                        </div>

                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaUsers" size={15} color={"#9d9b9b"} />
                            <p className={styles.metaInfoText}>
                                {`Participaram 5 avaliadores`}
                            </p>
                        </div>

                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaClipboardList" size={15} color={"#9d9b9b"} />
                            <p className={styles.metaInfoText}>
                                {`Houve o total de 9 projetos avaliados`}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainCompletedEventCard;
