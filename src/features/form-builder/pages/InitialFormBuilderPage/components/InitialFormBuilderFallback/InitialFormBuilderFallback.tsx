import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { InitialFormBuilderFallbackProps } from "./types";
import { LuFileWarning, LuFileX2, LuPlus } from "react-icons/lu";

const InitialFormBuilderFallback: React.FC<InitialFormBuilderFallbackProps> = ({
  filterType,
}) => {
  return filterType === "event" ? (
    <EmptyStateFallback
      title="Nenhum formulário de evento encontrado"
      description="Não foram encontrados formulários associados a eventos."
      icon={<LuFileWarning size={40} color="#999" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  ) : (
    <EmptyStateFallback
      title="Nenhum formulário encontrado"
      description="Ainda não há formulários. Crie seu primeiro formulário para começar a coletar respostas, organizar atividades e facilitar o trabalho do time."
      icon={<LuFileX2 size={40} color="#999" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
      cta={
        <Button
          scheme="neutral"
          leftIcon={LuPlus}
          onClick={() => {
            console.log("Criar Primeiro Formulário clicado");
          }}
          width="220px"
        >
          Criar Primeiro Formulário
        </Button>
      }
    />
  );
};

export default InitialFormBuilderFallback;
