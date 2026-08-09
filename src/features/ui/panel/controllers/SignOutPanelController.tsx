import { useSignOut } from "@/app/contexts/global/auth/SignOutContext/useSignOut";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";

const SignOutConfirmationPanelController = () => {
  const { confirmationProps } = useSignOut();
  return <ConfirmationFloatingPanel {...confirmationProps} />;
};

export default SignOutConfirmationPanelController;