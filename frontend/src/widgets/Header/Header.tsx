import { Link } from 'react-router-dom';
import { HEADER_NAV_LINKS, ROUTES } from '@app/routes';
import { Navbar } from '@widgets/Navbar';
import './Header.scss';

export const Header = () => {
    return (
        <header className="header">
            <div className="container header__container">
                <Link to={ROUTES.HOME} className="header__logo">
                    NeoBank
                </Link>

                <div className="header__nav">
                    <Navbar links={HEADER_NAV_LINKS} variant="header" />
                </div>

                <button type="button" className="header__button">
                    Online Bank
                </button>
            </div>
        </header>
    );
};
