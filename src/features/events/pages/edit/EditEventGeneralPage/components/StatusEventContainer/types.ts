export interface StatusEventContainerProps {
  isReady: boolean;
  status?: string;
  onPublish?: () => void;
}