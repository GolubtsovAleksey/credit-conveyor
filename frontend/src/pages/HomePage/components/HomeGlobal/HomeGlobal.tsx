import worldMapImg from '@shared/assets/world-map.png';
import './HomeGlobal.scss';

// Секция с картой мира и географией работы сервисов банка
export const HomeGlobal = () => {
    return (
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
    );
};
