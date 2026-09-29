export interface EventSectionProps {
  eventId?: string;
  eventName?: string;
  eventDate?: Date | string;
  eventLocation?: string;
  eventImage?: string;
  formatDate: (date: Date | string) => string;
}