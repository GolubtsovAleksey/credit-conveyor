import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@app/routes';
import bankIcon from '@shared/assets/bank-icon.png';
import featuresImg from '@shared/assets/features-illustration.png';
import heroCardsImg from '@shared/assets/hero-cards.png';
import worldMapImg from '@shared/assets/world-map.png';
import { CURRENCY_RATES, HOME_FEATURES, HOME_NEWS } from './HomePage.const';
import './HomePage.scss';

const HomePage = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    // Ссылка на контейнер ленты новостей для плавной прокрутки по кнопкам
    const newsTrackRef = useRef<HTMLDivElement>(null);

    // Прокручиваю ленту новостей по клику на стрелки
    const handleScrollNews = (direction: 'left' | 'right') => {
        if (!newsTrackRef.current) return;
        const offset = direction === 'left' ? -352 : 352;
        newsTrackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    };

    // Отменяю стандартную перезагрузку страницы и показываю сообщение об успешной подписке
    const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email.trim()) return;
        setIsSubscribed(true);
        setEmail('');
    };

    return (
        <div className="home-page">
            <div className="container">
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

                <section className="home-features">
                    <div className="home-features__image-wrap">
                        <img
                            src={featuresImg}
                            alt="NeoBank features illustration"
                            className="home-features__image"
                        />
                    </div>

                    <div className="home-features__content">
                        <h2 className="home-features__title">We Provide Many Features You Can Use</h2>
                        <p className="home-features__subtitle">
                            You can explore the features that we provide with fun and have their own functions
                            each feature
                        </p>
                        <ul className="home-features__list">
                            {HOME_FEATURES.map((feature) => (
                                <li key={feature} className="home-features__item">
                  <span className="home-features__check" aria-hidden="true">
                    ✓
                  </span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="home-rates">
                    <div className="home-rates__header">
                        <h2 className="home-rates__title">Exchange rate in internet bank</h2>
                        <span className="home-rates__updated">Update every 15 minutes, MSC 09.08.2022</span>
                    </div>

                    <div className="home-rates__body">
                        <div>
                            <h3 className="home-rates__subtitle">Currency</h3>
                            <ul className="home-rates__grid">
                                {CURRENCY_RATES.map((item) => (
                                    <li key={item.code} className="home-rates__item">
                                        <span className="home-rates__code">{item.code}</span>
                                        <span className="home-rates__value">{item.rate}</span>
                                    </li>
                                ))}
                            </ul>
                            <a href="#all-courses" className="home-rates__link">
                                All courses
                            </a>
                        </div>

                        <img src={bankIcon} alt="Bank building" className="home-rates__icon" />
                    </div>
                </section>

                <section className="home-global">
                    <h2 className="home-global__title">You can use our services anywhere in the world</h2>
                    <p className="home-global__subtitle">
                        Withdraw and transfer money online through our application
                    </p>
                    <img
                        src={worldMapImg}
                        alt="World map with service locations"
                        className="home-global__map"
                    />
                </section>

                <section className="home-news">
                    <h2 className="home-news__title">Current news from the world of finance</h2>
                    <p className="home-news__subtitle">
                        We update the news feed every 15 minutes. You can learn more by clicking on the news
                        you are interested in.
                    </p>

                    <div className="home-news__track" ref={newsTrackRef}>
                        {HOME_NEWS.map((news) => (
                            <article key={news.id} className="home-news__card">
                                <img src={news.image} alt={news.title} className="home-news__image"/>
                                <h3 className="home-news__card-title">
                                    <a href={news.link}>{news.title}</a>
                                </h3>
                                <p className="home-news__card-desc">{news.description}</p>
                            </article>
                        ))}
                    </div>

                    <div className="home-news__controls">
                        <button
                            type="button"
                            className="home-news__arrow"
                            aria-label="Previous news"
                            onClick={() => handleScrollNews('left')}
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            className="home-news__arrow home-news__arrow--primary"
                            aria-label="Next news"
                            onClick={() => handleScrollNews('right')}
                        >
                            →
                        </button>
                    </div>
                </section>

                <section className="home-support">
                    <span className="home-support__label">Support</span>
                    <h2 className="home-support__title">Subscribe Newsletter &amp; get</h2>
                    <p className="home-support__subtitle">Bank News</p>

                    {isSubscribed ? (
                        <p className="home-support__success">
                            You are subscribed to the newsletter! Thank you.
                        </p>
                    ) : (
                        <form className="home-support__form" onSubmit={handleSubscribe}>
                            <div className="home-support__input-wrap">
                <span className="home-support__mail-icon" aria-hidden="true">
                  ✉
                </span>
                                <input
                                    type="email"
                                    className="home-support__input"
                                    placeholder="Your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="home-support__button">
                                Subscribe
                            </button>
                        </form>
                    )}
                </section>
            </div>
        </div>
    );
};

export default HomePage;
