import { Link } from 'react-router-dom';
import { ROUTES } from '@app/routes';
import heroCardsImg from '@shared/assets/hero-cards.png';
import './HomeHero.scss';

// Первый экран главной страницы с заголовком, кнопкой перехода к карте и 4 дизайнами карт
export const HomeHero = () => {
    return (
        <section className="home-hero">
            <div className="home-hero__content">
                <h1 className="home-hero__title">
                    Choose the design you like and apply for card right now
                </h1>
                <Link to={ROUTES.LOAN} className="home-hero__button">
                    Choose the card
                </Link>
            </div>

            <div className="home-hero__image-wrap">
                <img src={heroCardsImg} alt="Bank cards designs" className="home-hero__image" />
            </div>
        </section>
    );
};
