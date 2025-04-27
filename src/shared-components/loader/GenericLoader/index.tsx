import CircularProgress from '@mui/material/CircularProgress';
import "./styles.css";

interface GenericLoaderProps {
    size?: number;
    color?: string;
    loading?: boolean;
    className?: string;
    style?: React.CSSProperties;
}

const GenericLoader = ({
    size = 15,
    color = "#ffffff",
    loading = true,
    className = "",
    style = {},
}: GenericLoaderProps) => {
    if (!loading) return null;

    return (
        <div className={`generic-loader-container ${className}`} style={style}>
            <CircularProgress
                size={size}
                color={"inherit"}
                aria-label="Ícone de carregamento"
                data-testid="generic-loader"
            />
        </div>
    );
};

export default GenericLoader;