import { useEffect, useRef, useState } from 'react';
import news1Img from '@shared/assets/news-1.png';
import { Loader } from '@shared/ui';
import './NewsSlider.scss';
import { FALLBACK_NEWS, type NewsArticle } from './NewsSlider.const';



// Слайдер финансовых новостей: загружает свежие статьи из внешнего API и листает их по стрелкам
export const NewsSlider = () => {
    const [articles, setArticles] = useState<NewsArticle[]>(FALLBACK_NEWS);
    const [isLoading, setIsLoading] = useState(true);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await fetch('https://ok.surf');
                if (!response.ok) throw new Error('Failed to load news');

                const data = await response.json();
                const businessNews = data?.Business;
                if (Array.isArray(businessNews) && businessNews.length > 0) {
                    const parsed: NewsArticle[] = businessNews.slice(0, 8).map((item, idx) => ({
                        id: `api-news-${idx}`,
                        image: item.og || FALLBACK_NEWS[idx % FALLBACK_NEWS.length].image,
                        title: item.title || 'Financial market update',
                        description: item.source
                            ? `Source: ${item.source}. Click to read the full financial report.`
                            : 'Read the latest financial market insights and updates.',
                        link: item.link || '#news',
                    }));
                    setArticles(parsed);
                }
            } catch {
                // При недоступности внешнего API показываем резервный список новостей
            } finally {
                setIsLoading(false);
            }
        };

        fetchNews();
    }, []);

    // Вычисляю ширину первой карточки + отступ, чтобы корректно листать и на десктопе, и на мобильном
    const handleScroll = (direction: 'left' | 'right') => {
        const track = trackRef.current;
        if (!track) return;

        const firstCard = track.querySelector<HTMLElement>('.home-news__card');
        const step = firstCard ? firstCard.offsetWidth + 32 : 352;
        track.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
    };

    return (
        <section className="home-news">
            <h2 className="home-news__title">Current news from the world of finance</h2>
            <p className="home-news__subtitle">
                We update the news feed every 15 minutes. You can learn more by clicking on the news you
                are interested in.
            </p>

            {isLoading ? (
                <Loader size="md" />
            ) : (
                <div className="home-news__track" ref={trackRef}>
                    {articles.map((news) => (
                        <article key={news.id} className="home-news__card">
                            <img
                                src={news.image}
                                alt={news.title}
                                className="home-news__image"
                                onError={(e) => {
                                    e.currentTarget.src = news1Img;
                                }}
                            />
                            <h3 className="home-news__card-title">
                                <a href={news.link} target="_blank" rel="noreferrer">
                                    {news.title}
                                </a>
                            </h3>
                            <p className="home-news__card-desc">{news.description}</p>
                        </article>
                    ))}
                </div>
            )}

            <div className="home-news__controls">
                <button
                    type="button"
                    className="home-news__arrow"
                    aria-label="Previous news"
                    onClick={() => handleScroll('left')}
                >
                    ←
                </button>
                <button
                    type="button"
                    className="home-news__arrow home-news__arrow--primary"
                    aria-label="Next news"
                    onClick={() => handleScroll('right')}
                >
                    →
                </button>
            </div>
        </section>
    );
};
