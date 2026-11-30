import { BaseHeaderProps } from "@/shared/types/components/header.types";

export interface MainPageHeaderProps extends BaseHeaderProps {
    scrollContainerRef?: React.RefObject<HTMLElement | null>;
    // Ações extras à esquerda da conta/auth (ex.: botão "Em andamento"). O header não conhece features.
    leadingActions?: React.ReactNode;
    // O que continua visível ao lado do logo quando o header compacta por inatividade (ex.: "Em andamento").
    compactActions?: React.ReactNode;
};