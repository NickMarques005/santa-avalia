export interface DeleteAccountModalProps {
  onCancel: () => void;
  onDelete: () => Promise<void>;
  isDeleting: boolean;
  values: {
    usernameOrEmail: string;
  };
  errors: {
    usernameOrEmail?: string;
  };
  handleChange: (field: "usernameOrEmail") => (e: React.ChangeEvent<HTMLInputElement>) => void;
}