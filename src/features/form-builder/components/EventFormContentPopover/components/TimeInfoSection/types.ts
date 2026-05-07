export interface TimeInfoSectionProps {
  createdAt: Date | string;
  updatedAt: Date | string;
  formatDate: (date: Date | string) => string;
}