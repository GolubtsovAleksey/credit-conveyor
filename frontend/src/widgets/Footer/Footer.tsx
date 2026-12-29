import { Link } from 'react-router-dom';
import { FOOTER_NAV_LINKS, ROUTES } from '@app/routes';
import neoflexLogo from '@shared/assets/neoflex-logo.png';
import { Navbar } from '@widgets/Navbar';
import './Footer.scss';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__top">
                    <Link to={ROUTES.HOME} className="footer__logo">
                        <img src={neoflexLogo} alt="Neoflex" className="footer__logo-img" />
                    </Link>

                    <div className="footer__contacts">
                        <a href="tel:+74959842513" className="footer__phone">
                            +7 (495) 984 25 13
                        </a>
                        <a href="mailto:info@neoflex.ru" className="footer__email">
                            info@neoflex.ru
                        </a>
                    </div>
                </div>

                <div className="footer__nav">
                    <Navbar links={FOOTER_NAV_LINKS} variant="footer" />
                </div>

                <div className="footer__divider" />

                <p className="footer__cookies">
                    We use cookies to personalize our services and improve the user experience of our website.
                    Cookies are small files containing information about previous visits to a website. If you
                    do not want to use cookies, please change your browser settings
                </p>
            </div>
        </footer>
    );
};
