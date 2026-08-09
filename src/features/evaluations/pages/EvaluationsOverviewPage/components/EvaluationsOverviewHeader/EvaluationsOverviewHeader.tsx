import BaseAppHeader from "@/features/app/components/BaseAppHeader";
import { LuClipboardList } from "react-icons/lu";

const EvaluationsOverviewHeader: React.FC = () => (
  <BaseAppHeader
    icon={LuClipboardList}
    title="Avaliações"
    subtitle="Gerencie e acompanhe as avaliações disponíveis"
  />
);

export default EvaluationsOverviewHeader;
