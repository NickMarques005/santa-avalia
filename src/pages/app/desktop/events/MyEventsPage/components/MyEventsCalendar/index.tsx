import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventContentArg } from '@fullcalendar/core';
import { EventStructure } from "@/types/features/event/EventTypes";
import styles from './styles.module.css';
import "./calendar.css";
import ptBrLocale from '@fullcalendar/core/locales/pt-br';
import { useState } from 'react';
import { DatesSetArg } from '@fullcalendar/core';
import CalendarEventCard from './components/CalendarEventCard/index';

interface MyEventsCalendarProps {
    events: EventStructure[];
}

const MyEventsCalendar = ({ events }: MyEventsCalendarProps) => {

    const [currentTitle, setCurrentTitle] = useState('');

    const handleDatesSet = (arg: DatesSetArg) => {
        const locale = ptBrLocale.code === 'pt-br' ? 'pt-BR' : undefined;
        const formatter = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' });
        setCurrentTitle(formatter.format(arg.view.currentStart));
    };

    const calendarEvents = events.map(event => ({
        id: event.id,
        title: event.name,
        start: event.date,
        extendedProps: {
            description: event.description || "Sem descrição",
            date: event.date || "Data não informada",
            location: event.location || "Local não informado",
            members: event.members,
        }
    }));

    const renderEventContent = (arg: EventContentArg) => {
        return <CalendarEventCard event={arg} />;
    };

    return (
        <div className={styles.calendarContainer}>
            <div className={styles.calendarTitle}>
                <h2>{currentTitle}</h2>
            </div>

            <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView={"dayGridMonth"}
                events={calendarEvents}
                eventContent={renderEventContent}
                height="auto"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: ''
                }}
                locale={ptBrLocale}
                dayMaxEventRows={3}
                fixedWeekCount={false}
                datesSet={handleDatesSet}
            />
        </div>
    );
};

export default MyEventsCalendar;
