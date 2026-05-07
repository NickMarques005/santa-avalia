export interface EventSectionProps {
  eventName?: string;
  eventDate?: Date | string;
  eventLocation?: string;
  eventImage?: string;
  formatDate: (date: Date | string) => string;
}