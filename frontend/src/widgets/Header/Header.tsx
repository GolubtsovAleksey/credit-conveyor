import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HEADER_NAV_LINKS, ROUTES } from '@app/routes';
import { Button } from '@shared/ui';
import { Navbar } from '@widgets/Navbar';
import './Header.scss';

// Шапка сайта: логотип, навигация, кнопка Online Bank и бургер-меню для мобильных
export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="header">
            <div className="container header__container">
                <Link to={ROUTES.HOME} className="header__logo" onClick={() => setIsMenuOpen(false)}>
                    NeoBank
                </Link>

                {/* Выпадающее меню для мобильных; закрываю его при клике на любую ссылку */}
                <div
                    className={`header__nav ${isMenuOpen ? 'header__nav--open' : ''}`.trim()}
                    onClick={() => setIsMenuOpen(false)}
                >
                    <Navbar links={HEADER_NAV_LINKS} variant="header" />
                    <Button type="button" className="header__button header__button--mobile">
                        Online Bank
                    </Button>
                </div>

                <Button type="button" className="header__button header__button--desktop">
                    Online Bank
                </Button>

                <button
                    type="button"
                    className="header__burger"
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                >
                    <span className="header__burger-line" />
                    <span className="header__burger-line" />
                    <span className="header__burger-line" />
                </button>
            </div>
        </header>
    );
};
