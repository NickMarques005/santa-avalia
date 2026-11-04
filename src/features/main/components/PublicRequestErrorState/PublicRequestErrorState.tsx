import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import images from "@/shared/utils/ui/images/images";
import { getPublicErrorKind } from "@/shared/utils/server/publicRequestError";
import type { PublicRequestErrorStateProps } from "./types";

// Erro de rede/5xx/429 das telas públicas, sempre com "Tentar novamente". Não confundir com "não encontrado"
// (404): nos detalhes, evento/projeto inexistente tem estado próprio.
const PublicRequestErrorState: React.FC<PublicRequestErrorStateProps> = ({
  error,
  subject,
  onRetry,
  isRetrying = false,
  size = "medium",
  className,
}) => {
  const isRateLimited = getPublicErrorKind(error) === "rate_limited";

  return (
    <EmptyStateFallback
      title={
        isRateLimited
          ? "Muitas requisições em pouco tempo."
          : `Não foi possível carregar ${subject}.`
      }
      description={
        isRateLimited
          ? "Aguarde alguns instantes e tente novamente."
          : "Verifique sua conexão e tente novamente."
      }
      illustrationSrc={images.state_images.illustrations.large_no_connection}
      illustrationAlt="Ilustração de falha de conexão"
      size={size}
      showCircularBackground
      centered
      className={className}
      role="alert"
      cta={
        <Button scheme="primary" variant="outline" loading={isRetrying} onClick={onRetry}>
          Tentar novamente
        </Button>
      }
    />
  );
};

export default PublicRequestErrorState;
