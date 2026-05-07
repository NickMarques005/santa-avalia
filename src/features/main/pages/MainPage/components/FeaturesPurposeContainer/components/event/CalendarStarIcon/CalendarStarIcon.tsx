import { useRef } from 'react';
import styles from './CalendarStarIcon.module.scss';
import images from '@/shared/utils/ui/images/images';

const CalendarStarIcon = () => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <div ref={ref} className={styles.iconWrapper}>
            <img src={images.main_images.icons.main_page_event_icon} alt="Calendar Icon" className={styles.calendarIcon} />
        </div>
    );
};

export default CalendarStarIcon;