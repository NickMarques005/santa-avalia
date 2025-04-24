import { Link } from 'react-router-dom';
import "./styles.css";

interface AuthLinkProps {
    to: string;
    label: string;
    variant?: string;
}

const AuthLink = ({ 
    to, 
    label, 
    variant
}: AuthLinkProps) => {
    return (
        <Link to={to} className={`auth-link ${variant}`}>
            {label}
        </Link>
    );
};

export default AuthLink;