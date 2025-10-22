import { MdEmail } from "react-icons/md";
import { AccessProvider } from "../components/AccessProviderSection/types"
import { FaGoogle, FaMicrosoft } from "react-icons/fa6";

export const PROVIDERS: AccessProvider[] = [
  {
    id: "password",
    label: "Email/Senha",
    icon: <MdEmail size={20} color="#666" />,
  },
  {
    id: "google.com",
    label: "Google",
    icon: <FaGoogle size={20} color={"#666"}/>
  },
  {
    id: "microsoft.com",
    label: "Microsoft",
    icon: <FaMicrosoft size={20} color="#666" />,
  },
];
