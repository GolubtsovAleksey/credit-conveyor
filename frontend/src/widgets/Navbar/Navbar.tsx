import { NavLink } from 'react-router-dom';
import type { NavLinkItem } from '@app/routes';
import './Navbar.scss';

interface NavbarProps {
    links: NavLinkItem[];
    variant?: 'header' | 'footer';
}

export const Navbar = ({ links, variant = 'header' }: NavbarProps) => {
    return (
        <nav className={`navbar navbar--${variant}`}>
            <ul className="navbar__list">
                {links.map((item) => (
                    <li key={item.label} className="navbar__item">
                        {item.isExternal ? (
                            <a href={item.to} className="navbar__link">
                                {item.label}
                            </a>
                        ) : (
                            <NavLink
                                to={item.to}
                                className={({ isActive }) =>
                                    isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
                                }
                            >
                                {item.label}
                            </NavLink>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
};
