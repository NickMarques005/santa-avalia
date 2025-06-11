import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { formatHourFromISOString } from '@/shared/utils/date/formatDate';
import { BaseIcon } from '@/shared/components/icon/BaseIcon';
import { CalendarEventCard } from '../CalendarEventCard';
import { CalendarEventPreviewProps } from './types';
import * as Styled from './component.styled';

const CalendarEventPreview = ({ event }: CalendarEventPreviewProps) => {
    const [isHovered, setIsHovered] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    const modalWidth = 300;
    const modalHeight = 400;

    const { extendedProps } = event.event;

    const eventData = {
        _id: event.event.id,
        name: event.event.title,
        description: extendedProps.description,
        startDate: extendedProps.startDate,
        endDate: extendedProps.endDate,
        location: extendedProps.location,
        image: extendedProps.image,
        members: extendedProps.members,
        disciplines: extendedProps.disciplines || [],
        projectIds: [],
        isPublished: true,
    };

    const handleMouseEnter = () => {
        if (containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();

            let calculatedLeft =
                rect.left + rect.width + modalWidth > window.innerWidth
                    ? rect.left - modalWidth - 2
                    : rect.right + 2;

            if (calculatedLeft < 8) {
                calculatedLeft = 8;
            }
            if (calculatedLeft + modalWidth > window.innerWidth) {
                calculatedLeft = window.innerWidth - modalWidth - 8;
            }

            let calculatedTop = rect.top;
            if (calculatedTop < 8) {
                calculatedTop = 8;
            }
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
            <Styled.PreviewContainer
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                ref={containerRef}
            >
                <Styled.IconContainer>
                    <BaseIcon name="FaCalendar" size={16} color="#fff" />
                </Styled.IconContainer>
                {extendedProps.startDate && (
                    <Styled.TimeContainer>{formatHourFromISOString(extendedProps.startDate)}</Styled.TimeContainer>
                )}
            </Styled.PreviewContainer>

            {createPortal(
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            style={{
                                top: position.top,
                                left: position.left,
                                position: 'fixed',
                            }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                        >
                            <Styled.ModalCardContainer>
                                <CalendarEventCard event={eventData} />
                            </Styled.ModalCardContainer>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
};

export default CalendarEventPreview;
