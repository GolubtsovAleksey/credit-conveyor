import { useState } from 'react';
import { Button } from '@shared/ui';
import './HomeSupport.scss';

// Форма подписки на рассылку банковских новостей
export const HomeSupport = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);

    // Отменяю стандартную отправку формы и показываю сообщение об успешной подписке
    const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!email.trim()) return;
        setIsSubscribed(true);
        setEmail('');
    };

    return (
        <section className="home-support">
            <span className="home-support__label">Support</span>
            <h2 className="home-support__title">Subscribe Newsletter &amp; get</h2>
            <p className="home-support__subtitle">Bank News</p>

            {isSubscribed ? (
                <p className="home-support__success">You are subscribed to the newsletter! Thank you.</p>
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
                    <Button type="submit" variant="purple" radius="lg" className="home-support__button">
                        <span aria-hidden="true">➤</span>
                        <span>Subscribe</span>
                    </Button>
                </form>
            )}
        </section>
    );
};
