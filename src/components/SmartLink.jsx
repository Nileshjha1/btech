import { Link } from "react-router-dom";

function isExternalLink(url) {
    return /^(?:[a-z]+:)?\/\//i.test(url) || url.startsWith("mailto:") || url.startsWith("tel:");
}

export default function SmartLink({ to, children, className, ...rest }) {
    if (isExternalLink(to)) {
        return (
            <a className={className} href={to} target="_blank" rel="noreferrer" {...rest}>
                {children}
            </a>
        );
    }

    return (
        <Link className={className} to={to} {...rest}>
            {children}
        </Link>
    );
}
