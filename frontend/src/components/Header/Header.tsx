import { Link } from 'react-router-dom';
import './Header.scss';

/**
 * это шапка сайта - <header>.
 * она содержит логотип NeoBank, навигационное меню <nav> и кнопку входа.
 */
export const Header = () => {
  return (
    <header className="header">
      <div className="container header__container">
        <Link to="/loan" className="header__logo">
          NeoBank
        </Link>

        <nav className="header__nav">
          <ul className="header__menu">
            <li>
              <Link to="/loan" className="header__link header__link--active">
                Credit card
              </Link>
            </li>
            <li>
              <a href="#product" className="header__link">
                Product
              </a>
            </li>
            <li>
              <a href="#account" className="header__link">
                Account
              </a>
            </li>
            <li>
              <a href="#resources" className="header__link">
                Resources
              </a>
            </li>
          </ul>
        </nav>

        <button type="button" className="header__button">
          Online Bank
        </button>
      </div>
    </header>
  );
};
