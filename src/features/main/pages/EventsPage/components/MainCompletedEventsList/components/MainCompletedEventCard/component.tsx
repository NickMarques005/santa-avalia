import {
    formatDay,
    formatDateRange,
    formatMonthShort,
    formatYear,
} from '@/shared/utils/date/formatDate';

import { BaseIcon } from '@/shared/components/icon/BaseIcon';
import { BaseDivider } from '@/shared/components/divider/BaseDivider';

import { MainCompletedEventCardProps } from './types';
import { useBreakpoint } from '@/shared/hooks/ui/useBreakpoint';

import styles from './MainCompletedEventCard.module.scss';

const MainCompletedEventCard = ({ event }: MainCompletedEventCardProps) => {
    const breakpoint = useBreakpoint();

    const getIconSize = () => {
        if (breakpoint === 'mobile' || breakpoint === 'mobileLarge') return 40;
        if (breakpoint === 'tablet') return 50;
        return 60;
    };

    const smallIconSize = breakpoint === 'mobile' || breakpoint === 'mobileLarge' ? 14 : 15;

    return (
        <div className={styles.card}>
            <div className={styles.dateContainer}>
                <div className={styles.dateYearBox}>
                    <span>{formatYear(event.startDate)}</span>
                </div>
                <p>{formatMonthShort(event.startDate)}</p>
                <BaseDivider />
                <span>{formatDay(event.startDate)}</span>
            </div>

            <div className={styles.eventWrapper}>
                <div className={styles.imageWrapper}>
                    {event.image ? (
                        <img src={event.image} alt={event.name} />
                    ) : (
                        <div className={styles.eventIconContainer}>
                            <BaseIcon name="FaCalendar" size={getIconSize()} color="#bebcbc" />
                        </div>
                    )}
                </div>

                <div className={styles.content}>
                    <div className={styles.eventInfoContainer}>
                        <h3 className={styles.title}>{event.name}</h3>
                        <p>{event.description}</p>
                    </div>

                    <div className={styles.metaInfoContainer}>
                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaClock" size={smallIconSize} color="#9d9b9b" />
                            <p className={styles.metaInfoText}>
                                {formatDateRange(event.startDate, event.endDate)}
                            </p>
                        </div>

                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaLocationDot" size={smallIconSize} color="#9d9b9b" />
                            <p className={styles.metaInfoText}>
                                Ocorreu em: {event.location}
                            </p>
                        </div>

                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaUsers" size={smallIconSize} color="#9d9b9b" />
                            <p className={styles.metaInfoText}>
                                Participaram 5 avaliadores
                            </p>
                        </div>

                        <div className={styles.metaInfoRow}>
                            <BaseIcon name="FaClipboardList" size={smallIconSize} color="#9d9b9b" />
                            <p className={styles.metaInfoText}>
                                Houve o total de 9 projetos avaliados
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainCompletedEventCard;
