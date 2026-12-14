import neoflexLogo from '../../assets/neoflex-logo.png';
import './Footer.scss';

const FOOTER_LINKS = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
];

/**
 * Подвал сайта - <footer>.
 * Содержит логотип Neoflex, контакты, навигационные ссылки и информацию о cookies.
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="#top" className="footer__logo">
            <img src={neoflexLogo} alt="Neoflex" className="footer__logo-img" />
          </a>

          <div className="footer__contacts">
            <a href="tel:+74959842513" className="footer__phone">
              +7 (495) 984 25 13
            </a>
            <a href="mailto:info@neoflex.ru" className="footer__email">
              info@neoflex.ru
            </a>
          </div>
        </div>

        <nav className="footer__nav">
          <ul className="footer__links">
            {FOOTER_LINKS.map((label) => (
              <li key={label}>
                <a href={`#${label.toLowerCase().replace(/\s+/g, '-')}`} className="footer__link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__divider" />

        <p className="footer__cookies">
          We use cookies to personalize our services and improve the user experience of our website.
          Cookies are small files containing information about previous visits to a website. If you
          do not want to use cookies, please change your browser settings
        </p>
      </div>
    </footer>
  );
}
