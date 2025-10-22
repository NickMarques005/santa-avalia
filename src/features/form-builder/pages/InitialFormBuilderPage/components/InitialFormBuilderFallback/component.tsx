import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { InitialFormBuilderFallbackProps } from "./types";

const InitialFormBuilderFallback: React.FC<InitialFormBuilderFallbackProps> = ({ filterType }) => {
  return filterType === "event" ? (
    <EmptyStateFallback
      title="Nenhum formulário de evento encontrado"
      description="Não foram encontrados formulários associados a eventos."
      icon={<BaseIcon name="LuFileWarning" size={40} color="#999" ariaLabel="Ícone formulários" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  ) : (
    <EmptyStateFallback
      title="Nenhum formulário encontrado"
      description="Ainda não há formulários. Crie seu primeiro formulário para começar a coletar respostas, organizar atividades e facilitar o trabalho do time."
      icon={<BaseIcon name="LuFileX2" size={40} color="#999" ariaLabel="Ícone formulários" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
      cta={
        <SecondaryButton
          text="Criar Primeiro Formulário"
          onClick={() => {
            console.log("Criar Primeiro Formulário clicado");
          }}
          variant="filledBlack"
          iconLeftName="FaPlus"
          autoIconPadding={true}
          width="220px"
        />
      }
    />
  );
};

export default InitialFormBuilderFallback;