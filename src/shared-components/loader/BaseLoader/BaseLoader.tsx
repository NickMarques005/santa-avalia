import { CircularProgress } from "@mui/material";
import Styled from "./BaseLoader.styled";
import { BaseLoaderProps } from "./types";

const BaseLoader = ({
    size = 15,
    loading = true,
    className = "",
    style = {}
}: BaseLoaderProps) => {
    if (!loading) return null;

    return (
        <Styled.LoaderContainer className={className} style={style}>
            <CircularProgress
                size={size}
                color="inherit"
                aria-label="Ícone de carregamento"
                data-testid="base-loader"
            />
        </Styled.LoaderContainer>
    );
};

export default BaseLoader;
