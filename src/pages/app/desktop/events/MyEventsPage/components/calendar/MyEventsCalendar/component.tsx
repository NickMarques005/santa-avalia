import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventContentArg, DatesSetArg } from '@fullcalendar/core';
import ptBrLocale from '@fullcalendar/core/locales/pt-br';
import { useEffect, useRef, useState } from 'react';

import { AcademicEventStructure } from "@/types/features/event/event";
import MySketchEventList from '../../shared/MyEventSketchList/component';

import * as Styled from './component.styled';
import { CalendarEventPreview } from './components/CalendarEventPreview';

interface MyEventsCalendarProps {
  events: AcademicEventStructure[];
}

const MyEventsCalendar = ({ events }: MyEventsCalendarProps) => {
  const calendarRef = useRef<FullCalendar>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentTitle, setCurrentTitle] = useState('');

  const handleDatesSet = (arg: DatesSetArg) => {
    const locale = ptBrLocale.code === 'pt-br' ? 'pt-BR' : undefined;
    const formatter = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' });
    setCurrentTitle(formatter.format(arg.view.currentStart));

    calendarRef.current?.getApi().updateSize();
  };

  const publishedEvents = events.filter(event => event.isPublished);
  const sketchEvents = events.filter(event => !event.isPublished);

  const calendarEvents = publishedEvents.map(event => ({
    id: event._id,
    title: event.name,
    start: event.startDate,
    extendedProps: {
      description: event.description || "Sem descrição",
      startDate: event.startDate || "Data de início não informada",
      endDate: event.endDate || "Data de encerramento não informada",
      disciplines: event.disciplines,
      location: event.location || "Local não informado",
      members: event.members,
    }
  }));

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      calendarRef.current?.getApi().updateSize();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const renderEventContent = (arg: EventContentArg) => {
    return <CalendarEventPreview event={arg} />;
  };

  return (
    <>
      <Styled.CalendarContainer ref={containerRef}>
        <Styled.CalendarTitle>
          <h2>{currentTitle}</h2>
        </Styled.CalendarTitle>

        <FullCalendar
          ref={calendarRef}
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
      </Styled.CalendarContainer>

      <Styled.SketchContainer>
        <Styled.SketchTitle>
          <h2>Rascunhos</h2>
        </Styled.SketchTitle>
        <MySketchEventList events={sketchEvents} />
      </Styled.SketchContainer>
    </>
  );
};

export default MyEventsCalendar;
