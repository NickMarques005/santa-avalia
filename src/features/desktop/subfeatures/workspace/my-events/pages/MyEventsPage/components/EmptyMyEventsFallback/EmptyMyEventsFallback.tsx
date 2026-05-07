import { useUser } from "@/app/contexts/global/user/UserContext";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { userHasManagementPermission } from "@/shared/utils/permissions/userPermissions";
import images from "@/shared/utils/ui/images/images";

interface Props {
  isFilterActive?: boolean;
}

const EmptyMyEventsFallback: React.FC<Props> = ({ isFilterActive = false }) => {
  const { user } = useUser();
  const isManagementUser = userHasManagementPermission(user);

  const managementDescription =
    "Você ainda não possui eventos. Crie um evento para organizar encontros, adicionar projetos acadêmicos e convidar membros para iniciar o desenvolvimento.";

  const regularDescriptionNoEvents =
    "Nenhum evento encontrado no seu painel. Explore eventos públicos ou peça para sua equipe criar um evento.";
  const filterDescription =
    "Nenhum evento corresponde aos filtros aplicados. Ajuste os filtros para ampliar os resultados ou selecione 'Todos'.";

  const description = isFilterActive
    ? filterDescription
    : isManagementUser
      ? managementDescription
      : regularDescriptionNoEvents;

  return (
    <EmptyStateFallback
      title="Nenhum evento encontrado"
      description={description}
      illustrationSrc={images.state_images.illustrations.small_inbox_empty}
      size="small"
      centered
    />
  );
};

export default EmptyMyEventsFallback;