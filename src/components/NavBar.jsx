import { NavLink } from "react-router-dom";
import { navItems } from "../data/siteData";
import { NavIcon } from "./Icons";

export default function NavBar({ menuOpen, setMenuOpen }) {
    return (
        <nav className="nav shell">
            <NavLink className="brand" to="/" aria-label="BTech CSE Orbit home" end>
                <span className="brand-mark"></span>
                <span className="brand-copy">
                    <strong>BTech CSE Orbit</strong>
                    <small>React prep portal for B.Tech students</small>
                </span>
            </NavLink>

            <button
                className="menu-toggle"
                id="menu-toggle"
                type="button"
                aria-expanded={menuOpen}
                aria-controls="nav-panel"
                aria-label="Open navigation"
                onClick={() => setMenuOpen((current) => !current)}
            >
                <span></span>
                <span></span>
            </button>

            <div className={`nav-panel${menuOpen ? " is-open" : ""}`} id="nav-panel">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        className={({ isActive }) => (isActive ? "is-current" : undefined)}
                        to={item.to}
                        end={item.to === "/"}
                        onClick={() => setMenuOpen(false)}
                    >
                        <span className="nav-link-icon" aria-hidden="true">
                            <NavIcon name={item.icon} />
                        </span>
                        <span className="nav-link-label">{item.label}</span>
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}
