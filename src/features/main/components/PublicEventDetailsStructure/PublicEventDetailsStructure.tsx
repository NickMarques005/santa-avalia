import { PublicEventDetailsProvider } from "../../contexts/PublicEventDetailsContext";
import PublicEventDetailsLayout from "./layout/PublicEventDetailsLayout";

const PublicEventDetailsPageStructure = () => {
  return (
    <PublicEventDetailsProvider>
      <PublicEventDetailsLayout />
    </PublicEventDetailsProvider>
  );
};

export default PublicEventDetailsPageStructure;