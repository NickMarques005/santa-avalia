export interface ProfilePictureSectionProps {
  imageUrl?: string;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>, reset?: () => void) => void;
  onRemove: () => void;
  className?: string;
  uploading: boolean;
  removing: boolean;
  isLoading: boolean;
}