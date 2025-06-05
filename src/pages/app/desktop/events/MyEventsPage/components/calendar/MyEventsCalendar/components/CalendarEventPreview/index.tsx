import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { EventContentArg } from '@fullcalendar/core';
import { motion, AnimatePresence } from 'framer-motion';
import CalendarEventCard from '../CalendarEventCard';
import { AcademicEventStructure } from '@/types/features/event/event';
import { formatHourFromISOString } from '@/utils/date/formatDate';
import styles from './styles.module.css';
import { BaseIcon } from '@/shared-components/icon/BaseIcon';

interface CalendarEventPreviewProps {
    event: EventContentArg;
}

const CalendarEventPreview = ({ event }: CalendarEventPreviewProps) => {
    const [isHovered, setIsHovered] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    const modalWidth = 300;
    const modalHeight = 400;

    const { extendedProps } = event.event;
    const eventData: AcademicEventStructure = {
        id: event.event.id,
        name: event.event.title,
        description: extendedProps.description,
        startDate: extendedProps.startDate,
        endDate: extendedProps.endDate,
        location: extendedProps.location,
        members: extendedProps.members,
        image: extendedProps.image,
        disciplines: extendedProps.disciplines || [],
        isPublished: true,
    };

    const handleMouseEnter = () => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();

            // Definir posição horizontal (left)
            let calculatedLeft =
                rect.left + rect.width + modalWidth > window.innerWidth
                    ? rect.left - modalWidth - 2 // tenta à esquerda
                    : rect.right + 2; // tenta à direita

            // Ajustar left para não sair da tela à esquerda (por segurança)
            if (calculatedLeft < 8) {
                calculatedLeft = 8;
            }
            if (calculatedLeft + modalWidth > window.innerWidth) {
                calculatedLeft = window.innerWidth - modalWidth - 8;
            }

            // Definir posição vertical (top)
            let calculatedTop = rect.top;

            // Ajustar top para não sair do topo da janela
            if (calculatedTop < 8) {
                calculatedTop = 8;
            }

            // Ajustar top para não sair da parte inferior da janela
            if (calculatedTop + modalHeight > window.innerHeight) {
                calculatedTop = window.innerHeight - modalHeight - 8;
            }

            setPosition({ top: calculatedTop, left: calculatedLeft });
        }
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    return (
        <>
            <div
                className={styles.previewContainer}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                ref={containerRef}
            >
                <div className={styles.iconContainer}>
                    <BaseIcon name="FaCalendar" size={16} color="#fff" />
                </div>
                {
                    extendedProps.startDate &&
                    <div className={styles.timeContainer}>
                        {formatHourFromISOString(extendedProps.startDate)}
                    </div>
                    }
            </div>

            {createPortal(
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            className={styles.modalCardContainer}
                            style={{
                                top: position.top,
                                left: position.left,
                                position: 'fixed',
                            }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                        >
                            <CalendarEventCard event={eventData} />
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
};

export default CalendarEventPreview;
